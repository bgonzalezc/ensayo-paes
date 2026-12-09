-- ============================================================================
-- Jitaku · Esquema de base de datos para Supabase
-- Cómo usarlo: en Supabase, abre SQL Editor, pega este archivo completo y
-- presiona Run. Se puede ejecutar más de una vez sin duplicar nada.
--
-- Seguridad: todas las tablas tienen Row Level Security (RLS). Cada estudiante
-- solo puede leer y escribir lo suyo. Los pases (lo que da acceso pagado) solo
-- los puede crear el servidor de pagos, nunca la app.
-- ============================================================================

-- ---------------------------------------------------------------------------
-- 1. Perfiles: uno por cada cuenta creada en Supabase Auth
-- ---------------------------------------------------------------------------
create table if not exists public.profiles (
  id           uuid primary key references auth.users (id) on delete cascade,
  display_name text,
  role         text not null default 'student' check (role in ('student', 'teacher')),
  course_code  text,               -- código de curso ingresado (da el descuento)
  created_at   timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- 2. Códigos de curso: los crea un profesor; dan descuento a sus estudiantes
-- ---------------------------------------------------------------------------
create table if not exists public.course_codes (
  code         text primary key check (code = upper(code) and length(code) between 4 and 32),
  teacher_id   uuid not null references public.profiles (id) on delete cascade,
  discount_pct int  not null default 30 check (discount_pct between 0 and 100),
  active       boolean not null default true,
  created_at   timestamptz not null default now()
);

alter table public.profiles
  drop constraint if exists profiles_course_code_fkey;
alter table public.profiles
  add constraint profiles_course_code_fkey
  foreign key (course_code) references public.course_codes (code) on delete set null;

-- ---------------------------------------------------------------------------
-- 3. Pases: acceso pagado por un periodo (2 semanas, 1 mes, 6 meses)
--    Solo los inserta el servidor de pagos (service_role), nunca el navegador.
-- ---------------------------------------------------------------------------
create table if not exists public.passes (
  id           bigint generated always as identity primary key,
  user_id      uuid not null references public.profiles (id) on delete cascade,
  plan         text not null check (plan in ('2w', '1m', '6m')),
  starts_at    timestamptz not null default now(),
  ends_at      timestamptz not null,
  price_clp    int  not null check (price_clp >= 0),
  discount_pct int  not null default 0,
  payment_ref  text unique,         -- id del pago en Mercado Pago / Flow
  created_at   timestamptz not null default now(),
  check (ends_at > starts_at)
);
create index if not exists course_codes_teacher_idx on public.course_codes (teacher_id);
create index if not exists profiles_course_code_idx on public.profiles (course_code);
create index if not exists passes_user_idx on public.passes (user_id, ends_at desc);

-- ---------------------------------------------------------------------------
-- 4. Progreso: el historial de cada prueba (M1, M2, ...) por estudiante
-- ---------------------------------------------------------------------------
create table if not exists public.progress (
  user_id    uuid not null references public.profiles (id) on delete cascade,
  exam_key   text not null check (exam_key ~ '^[a-z0-9]{1,20}$'),
  data       jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, exam_key),
  check (pg_column_size(data) < 2000000)  -- tope de 2 MB por prueba
);

-- ---------------------------------------------------------------------------
-- 5. Crear el perfil automáticamente al registrarse
-- ---------------------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', split_part(new.email, '@', 1)))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------------
-- 6. Funciones de ayuda
-- ---------------------------------------------------------------------------
-- ¿Tiene el usuario actual un pase vigente?
create or replace function public.has_active_pass()
returns boolean
language sql stable
security definer set search_path = public
as $$
  select exists (
    select 1 from public.passes
    where user_id = auth.uid() and now() between starts_at and ends_at
  );
$$;

-- Impide que un estudiante cambie su propio rol o su código por fuera de
-- redeem_course_code (por ejemplo, para hacerse profesor).
create or replace function public.protect_profile_fields()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if coalesce(nullif(current_setting('request.jwt.claims', true), '')::jsonb ->> 'role', '') = 'authenticated'
     and coalesce(current_setting('jitaku.redeeming', true), '') <> 'on' then
    new.role := old.role;
    new.course_code := old.course_code;
  end if;
  return new;
end;
$$;

drop trigger if exists protect_profile_fields on public.profiles;
create trigger protect_profile_fields
  before update on public.profiles
  for each row execute function public.protect_profile_fields();

-- Canjear un código de curso. Devuelve el descuento o un error claro.
-- Marca la sesión para que protect_profile_fields permita cambiar course_code.
create or replace function public.redeem_course_code(p_code text)
returns int
language plpgsql
security definer set search_path = public
as $$
declare
  v_discount int;
begin
  if auth.uid() is null then
    raise exception 'Debes iniciar sesión para usar un código.';
  end if;
  select discount_pct into v_discount
  from public.course_codes
  where code = upper(trim(p_code)) and active;
  if v_discount is null then
    raise exception 'El código no existe o ya no está activo.';
  end if;
  perform set_config('jitaku.redeeming', 'on', true);
  update public.profiles set course_code = upper(trim(p_code)) where id = auth.uid();
  perform set_config('jitaku.redeeming', 'off', true);
  return v_discount;
end;
$$;

-- ¿Es el usuario actual profesor del estudiante indicado? (security definer para
-- poder mirar el perfil del estudiante sin abrir la tabla de perfiles a todos)
create schema if not exists private;
grant usage on schema private to authenticated;

create or replace function private.is_teacher_of(p_student uuid)
returns boolean
language sql stable
security definer set search_path = public
as $$
  select exists (
    select 1
    from public.profiles s
    join public.course_codes c on c.code = s.course_code
    where s.id = p_student and c.teacher_id = auth.uid()
  );
$$;

-- ---------------------------------------------------------------------------
-- 7. Row Level Security
-- ---------------------------------------------------------------------------
alter table public.profiles     enable row level security;
alter table public.course_codes enable row level security;
alter table public.passes       enable row level security;
alter table public.progress     enable row level security;

-- Perfiles: cada uno ve y edita el suyo
drop policy if exists "perfil propio: ver" on public.profiles;
create policy "perfil propio: ver" on public.profiles
  for select to authenticated using (id = (select auth.uid()));
drop policy if exists "perfil propio: editar" on public.profiles;
create policy "perfil propio: editar" on public.profiles
  for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));

-- Códigos: solo el profesor dueño los ve. Los estudiantes los canjean
-- con redeem_course_code, sin poder listarlos.
drop policy if exists "codigos: profesor dueño" on public.course_codes;
create policy "codigos: profesor dueño" on public.course_codes
  for select to authenticated using (teacher_id = (select auth.uid()));

-- Pases: cada uno ve los suyos; nadie los crea desde la app
drop policy if exists "pases propios: ver" on public.passes;
create policy "pases propios: ver" on public.passes
  for select to authenticated using (user_id = (select auth.uid()));

-- Progreso: cada uno lee y escribe el suyo
drop policy if exists "progreso propio: ver" on public.progress;
create policy "progreso propio: ver" on public.progress
  for select to authenticated using (user_id = (select auth.uid()));
drop policy if exists "progreso propio: crear" on public.progress;
create policy "progreso propio: crear" on public.progress
  for insert to authenticated with check (user_id = (select auth.uid()));
drop policy if exists "progreso propio: actualizar" on public.progress;
create policy "progreso propio: actualizar" on public.progress
  for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

-- Profesores: ven el progreso de los estudiantes que usan su código
drop policy if exists "progreso: profesor del curso" on public.progress;
create policy "progreso: profesor del curso" on public.progress
  for select to authenticated using (private.is_teacher_of(user_id));

-- Las funciones solo las puede llamar quien inició sesión (no visitantes anónimos)
revoke execute on function public.has_active_pass() from public, anon;
revoke execute on function public.redeem_course_code(text) from public, anon;
revoke execute on function private.is_teacher_of(uuid) from public, anon;
revoke execute on function public.handle_new_user() from public, anon, authenticated;
grant execute on function public.has_active_pass() to authenticated;
grant execute on function public.redeem_course_code(text) to authenticated;
grant execute on function private.is_teacher_of(uuid) to authenticated;

-- ---------------------------------------------------------------------------
-- 8. Libros descargables (PDF) en un espacio privado de Storage
--    Solo quien tiene un pase vigente, o es profesor, puede obtener el enlace
--    temporal de descarga. El archivo se sube en Supabase → Storage → libros.
-- ---------------------------------------------------------------------------
create or replace function public.can_download_books()
returns boolean
language sql stable
security definer set search_path = public
as $$
  select public.has_active_pass()
      or exists (select 1 from public.profiles where id = auth.uid() and role = 'teacher');
$$;
revoke execute on function public.can_download_books() from public, anon;
grant execute on function public.can_download_books() to authenticated;

insert into storage.buckets (id, name, public)
values ('libros', 'libros', false)
on conflict (id) do update set public = false;

drop policy if exists "libros: descarga con pase" on storage.objects;
create policy "libros: descarga con pase" on storage.objects
  for select to authenticated
  using (bucket_id = 'libros' and (select public.can_download_books()));
