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
-- 2b. Colegios: cada colegio tiene una licencia (cupos de alumnos y vigencia),
--     cursos propios y personas invitadas por correo (administración,
--     profesores y alumnos). Un curso de colegio no tiene dueño (teacher_id
--     vacío): lo administra el colegio y puede tener varios profesores, uno
--     por asignatura. Las funciones están en la sección 13.
-- ---------------------------------------------------------------------------
create table if not exists public.schools (
  id            uuid primary key default gen_random_uuid(),
  name          text not null check (length(name) between 3 and 120),
  seats         int  not null default 0 check (seats between 0 and 20000),
  license_until date,
  active        boolean not null default true,
  created_at    timestamptz not null default now()
);

alter table public.course_codes add column if not exists school_id uuid references public.schools (id) on delete cascade;
alter table public.course_codes alter column teacher_id drop not null;
alter table public.course_codes drop constraint if exists course_codes_owner_check;
alter table public.course_codes add constraint course_codes_owner_check check (teacher_id is not null or school_id is not null);
create index if not exists course_codes_school_idx on public.course_codes (school_id);

create table if not exists public.school_members (
  school_id   uuid not null references public.schools (id) on delete cascade,
  email       text not null check (email = lower(email) and length(email) <= 254 and email ~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'),
  role        text not null check (role in ('admin', 'teacher', 'student')),
  full_name   text not null check (length(full_name) between 2 and 80),
  course_code text references public.course_codes (code) on delete set null,
  user_id     uuid references public.profiles (id) on delete set null,
  invited_at  timestamptz not null default now(),
  joined_at   timestamptz,
  primary key (school_id, email, role),
  constraint school_members_course_check check (role = 'student' or course_code is null)
);
create index if not exists school_members_email_idx on public.school_members (email);
create index if not exists school_members_user_idx on public.school_members (user_id);
create index if not exists school_members_course_idx on public.school_members (course_code);

create table if not exists public.course_teachers (
  course_code text not null references public.course_codes (code) on delete cascade,
  email       text not null check (email = lower(email) and length(email) <= 254),
  subject     text not null default 'General' check (length(subject) between 1 and 60),
  teacher_id  uuid references public.profiles (id) on delete set null,
  created_at  timestamptz not null default now(),
  primary key (course_code, email)
);
create index if not exists course_teachers_teacher_idx on public.course_teachers (teacher_id);
create index if not exists course_teachers_email_idx on public.course_teachers (email);

alter table public.schools         enable row level security;
alter table public.school_members  enable row level security;
alter table public.course_teachers enable row level security;
revoke all on public.schools, public.school_members, public.course_teachers from anon, authenticated;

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
  ) or exists (
    -- licencia vigente del colegio del estudiante
    select 1 from public.profiles me
    join public.course_codes c on c.code = me.course_code
    join public.schools s on s.id = c.school_id
    where me.id = auth.uid() and s.active
      and s.license_until >= (now() at time zone 'America/Santiago')::date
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

-- ¿Hace clases quien llama en este curso? Es el dueño (profesor independiente)
-- o un profesor asignado por el colegio (si el colegio está activo).
create or replace function private.teaches(p_code text)
returns boolean
language sql stable
security definer set search_path = public
as $$
  select exists (select 1 from public.course_codes c where c.code = p_code and c.teacher_id = auth.uid())
      or exists (
        select 1 from public.course_teachers t
        join public.course_codes c on c.code = t.course_code
        join public.schools s on s.id = c.school_id
        where t.course_code = p_code and t.teacher_id = auth.uid() and s.active
      );
$$;

-- ¿Administra quien llama este colegio (dirección, UTP)?
create or replace function private.is_school_admin(p_school uuid)
returns boolean
language sql stable
security definer set search_path = public
as $$
  select exists (
    select 1 from public.school_members m
    join public.schools s on s.id = m.school_id
    where m.school_id = p_school and m.user_id = auth.uid() and m.role = 'admin' and s.active
  );
$$;

-- ¿Puede ver el avance de este curso? (sus profesores y la administración del colegio)
create or replace function private.can_see_course(p_code text)
returns boolean
language sql stable
security definer set search_path = public
as $$
  select private.teaches(p_code)
      or exists (
        select 1 from public.course_codes c
        where c.code = p_code and c.school_id is not null and private.is_school_admin(c.school_id)
      );
$$;

create or replace function private.is_teacher_of(p_student uuid)
returns boolean
language sql stable
security definer set search_path = public
as $$
  select exists (
    select 1
    from public.profiles s
    where s.id = p_student and s.course_code is not null and private.can_see_course(s.course_code)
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
revoke execute on function private.teaches(text) from public, anon;
revoke execute on function private.is_school_admin(uuid) from public, anon;
revoke execute on function private.can_see_course(text) from public, anon;
grant execute on function private.teaches(text) to authenticated;
grant execute on function private.is_school_admin(uuid) to authenticated;
grant execute on function private.can_see_course(text) to authenticated;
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

-- ---------------------------------------------------------------------------
-- 9. Panel del profesor
--    Cada código es un curso (con nombre). El estudiante se une con su nombre
--    y puede salir cuando quiera; el profesor ve el progreso de su curso
--    (por la política de la sección 7), nunca el correo, y puede quitar a un
--    alumno de su curso. Todo pasa por funciones que revisan quién llama.
-- ---------------------------------------------------------------------------
alter table public.course_codes add column if not exists label text;
alter table public.course_codes drop constraint if exists course_codes_label_check;
alter table public.course_codes add constraint course_codes_label_check
  check (label is null or length(label) between 1 and 60);
alter table public.profiles add column if not exists course_joined_at timestamptz;

-- ¿Está la persona en un curso de colegio?
create or replace function private.in_school_course(p_user uuid)
returns boolean
language sql stable
security definer set search_path = public
as $$
  select exists (
    select 1 from public.profiles s join public.course_codes c on c.code = s.course_code
    where s.id = p_user and c.school_id is not null
  );
$$;
revoke execute on function private.in_school_course(uuid) from public, anon;
grant execute on function private.in_school_course(uuid) to authenticated;

create or replace function private.require_teacher()
returns void
language plpgsql stable
security definer set search_path = public
as $$
begin
  if auth.uid() is null or not exists (select 1 from public.profiles where id = auth.uid() and role = 'teacher') then
    raise exception 'Esta acción es solo para profesores.' using errcode = '42501';
  end if;
end;
$$;

-- El estudiante se une a un curso con su nombre. Devuelve el descuento y el nombre del curso.
create or replace function public.join_course(p_code text, p_name text)
returns table (discount_pct int, label text)
language plpgsql
security definer set search_path = public
as $$
declare
  v_code public.course_codes%rowtype;
  v_name text := btrim(regexp_replace(coalesce(p_name, ''), '\s+', ' ', 'g'));
begin
  if auth.uid() is null then
    raise exception 'Debes iniciar sesión para unirte a un curso.';
  end if;
  if length(v_name) < 2 or length(v_name) > 60 then
    raise exception 'Escribe tu nombre y apellido (entre 2 y 60 letras).';
  end if;
  select * into v_code from public.course_codes c where c.code = upper(btrim(p_code)) and c.active;
  if v_code.code is null then
    raise exception 'El código no existe o ya no está activo.';
  end if;
  if v_code.school_id is not null then
    raise exception 'Ese curso es de un colegio: tu colegio te agrega con tu correo.';
  end if;
  if private.in_school_course(auth.uid()) then
    raise exception 'Tu curso lo administra tu colegio. Si te cambiaron de curso, avísale al colegio.';
  end if;
  perform set_config('jitaku.redeeming', 'on', true);
  update public.profiles
     set course_code = v_code.code, display_name = v_name,
         course_joined_at = case when course_code is distinct from v_code.code then now() else course_joined_at end
   where id = auth.uid();
  perform set_config('jitaku.redeeming', 'off', true);
  return query select v_code.discount_pct, v_code.label;
end;
$$;

-- El canje antiguo (solo código) también marca la fecha de ingreso.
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
  where code = upper(trim(p_code)) and active and school_id is null;
  if v_discount is null then
    raise exception 'El código no existe o ya no está activo.';
  end if;
  if private.in_school_course(auth.uid()) then
    raise exception 'Tu curso lo administra tu colegio.';
  end if;
  perform set_config('jitaku.redeeming', 'on', true);
  update public.profiles
     set course_code = upper(trim(p_code)),
         course_joined_at = case when course_code is distinct from upper(trim(p_code)) then now() else course_joined_at end
   where id = auth.uid();
  perform set_config('jitaku.redeeming', 'off', true);
  return v_discount;
end;
$$;

-- my_course() (el curso del estudiante) está en la sección 10.

create or replace function public.leave_course()
returns void
language plpgsql
security definer set search_path = public
as $$
begin
  if auth.uid() is null then
    raise exception 'Debes iniciar sesión.';
  end if;
  if private.in_school_course(auth.uid()) then
    raise exception 'Tu curso lo administra tu colegio: pídele al colegio cualquier cambio.';
  end if;
  perform set_config('jitaku.redeeming', 'on', true);
  update public.profiles set course_code = null, course_joined_at = null where id = auth.uid();
  perform set_config('jitaku.redeeming', 'off', true);
end;
$$;

-- Cursos del profesor con su cantidad de alumnos: los suyos y los que le
-- asignó su colegio (con el nombre del colegio y su asignatura).
drop function if exists public.teacher_courses();
create function public.teacher_courses()
returns table (code text, label text, active boolean, discount_pct int, created_at timestamptz, students bigint,
               school_id uuid, school_name text, subject text, owner boolean)
language plpgsql stable
security definer set search_path = public
as $$
begin
  perform private.require_teacher();
  return query
    select c.code, c.label, c.active, c.discount_pct, c.created_at,
           (select count(*) from public.profiles s where s.course_code = c.code),
           c.school_id, sc.name,
           (select t.subject from public.course_teachers t where t.course_code = c.code and t.teacher_id = auth.uid()),
           c.teacher_id is not distinct from auth.uid()
    from public.course_codes c
    left join public.schools sc on sc.id = c.school_id
    where private.teaches(c.code)
    order by c.school_id nulls first, c.label, c.created_at;
end;
$$;

-- Alumnos del profesor (de un curso o de todos): nombre y fecha de ingreso, sin correo.
create or replace function public.teacher_students(p_code text default null)
returns table (student_id uuid, display_name text, course_code text, joined_at timestamptz)
language plpgsql stable
security definer set search_path = public
as $$
begin
  perform private.require_teacher();
  return query
    select s.id, s.display_name, s.course_code, s.course_joined_at
    from public.profiles s
    join public.course_codes c on c.code = s.course_code
    where private.teaches(c.code)
      and (p_code is null or c.code = upper(btrim(p_code)))
    order by lower(s.display_name);
end;
$$;

-- Crea un curso con un código difícil de adivinar (sin letras que se confunden).
create or replace function public.teacher_create_course(p_label text)
returns text
language plpgsql
security definer set search_path = public
as $$
declare
  v_label text := btrim(regexp_replace(coalesce(p_label, ''), '\s+', ' ', 'g'));
  v_alpha constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  v_code text;
  i int;
begin
  perform private.require_teacher();
  if length(v_label) < 1 or length(v_label) > 60 then
    raise exception 'El nombre del curso debe tener entre 1 y 60 caracteres.';
  end if;
  if (select count(*) from public.course_codes where teacher_id = auth.uid()) >= 50 then
    raise exception 'Llegaste al máximo de 50 cursos.';
  end if;
  loop
    v_code := 'JTK-';
    for i in 1..6 loop
      v_code := v_code || substr(v_alpha, 1 + floor(random() * length(v_alpha))::int, 1);
    end loop;
    exit when not exists (select 1 from public.course_codes where code = v_code);
  end loop;
  insert into public.course_codes (code, teacher_id, label) values (v_code, auth.uid(), v_label);
  return v_code;
end;
$$;

create or replace function public.teacher_update_course(p_code text, p_label text, p_active boolean)
returns void
language plpgsql
security definer set search_path = public
as $$
declare
  v_label text := btrim(regexp_replace(coalesce(p_label, ''), '\s+', ' ', 'g'));
begin
  perform private.require_teacher();
  if length(v_label) < 1 or length(v_label) > 60 then
    raise exception 'El nombre del curso debe tener entre 1 y 60 caracteres.';
  end if;
  if exists (select 1 from public.course_codes where code = upper(btrim(p_code)) and school_id is not null) then
    raise exception 'Este curso lo administra tu colegio.';
  end if;
  update public.course_codes set label = v_label, active = coalesce(p_active, active)
   where code = upper(btrim(p_code)) and teacher_id = auth.uid();
  if not found then
    raise exception 'Ese curso no es tuyo.';
  end if;
end;
$$;

-- Quitar a un alumno del curso (deja de compartir su progreso con el profesor).
create or replace function public.teacher_remove_student(p_student uuid)
returns void
language plpgsql
security definer set search_path = public
as $$
begin
  perform private.require_teacher();
  if not private.is_teacher_of(p_student) then
    raise exception 'Ese alumno no está en tus cursos.';
  end if;
  if private.in_school_course(p_student) then
    raise exception 'Los alumnos de un colegio los administra el colegio.';
  end if;
  perform set_config('jitaku.redeeming', 'on', true);
  update public.profiles set course_code = null, course_joined_at = null where id = p_student;
  perform set_config('jitaku.redeeming', 'off', true);
end;
$$;

revoke execute on function private.require_teacher() from public, anon;
revoke execute on function public.join_course(text, text) from public, anon;
revoke execute on function public.leave_course() from public, anon;
revoke execute on function public.teacher_courses() from public, anon;
revoke execute on function public.teacher_students(text) from public, anon;
revoke execute on function public.teacher_create_course(text) from public, anon;
revoke execute on function public.teacher_update_course(text, text, boolean) from public, anon;
revoke execute on function public.teacher_remove_student(uuid) from public, anon;
grant execute on function private.require_teacher() to authenticated;
grant execute on function public.join_course(text, text) to authenticated;
grant execute on function public.leave_course() to authenticated;
grant execute on function public.teacher_courses() to authenticated;
grant execute on function public.teacher_students(text) to authenticated;
grant execute on function public.teacher_create_course(text) to authenticated;
grant execute on function public.teacher_update_course(text, text, boolean) to authenticated;
grant execute on function public.teacher_remove_student(uuid) to authenticated;

-- ---------------------------------------------------------------------------
-- 10. Planes y precios
--     Precios oficiales de los pases (los lee la página de planes y, más
--     adelante, el servidor de pagos para validar cada cobro). El código de
--     curso da 20 % de descuento. my_pass() dice hasta cuándo dura tu pase.
-- ---------------------------------------------------------------------------
create table if not exists public.plans (
  code      text primary key check (code in ('2w', '1m', '6m')),
  name      text not null,
  days      int  not null check (days > 0),
  price_clp int  not null check (price_clp > 0),
  active    boolean not null default true,
  sort      int  not null default 0
);
insert into public.plans (code, name, days, price_clp, sort) values
  ('2w', '2 semanas', 14, 3990, 1),
  ('1m', '1 mes', 30, 6990, 2),
  ('6m', '6 meses', 180, 29990, 3)
on conflict (code) do update set name = excluded.name, days = excluded.days, price_clp = excluded.price_clp, sort = excluded.sort;

alter table public.plans enable row level security;
drop policy if exists "planes: lectura pública" on public.plans;
create policy "planes: lectura pública" on public.plans
  for select to anon, authenticated using (active);

alter table public.course_codes alter column discount_pct set default 20;
update public.course_codes set discount_pct = 20 where discount_pct = 30;

-- Pase vigente del usuario (o nada). Usa las reglas de «pases propios: ver».
-- La licencia vigente del colegio cuenta como pase (plan 'school').
create or replace function public.my_pass()
returns table (plan text, ends_at timestamptz)
language sql stable
security definer set search_path = public
as $$
  select x.plan, x.ends_at from (
    select p.plan, p.ends_at from public.passes p
    where p.user_id = auth.uid() and now() between p.starts_at and p.ends_at
    union all
    select 'school', ((s.license_until + 1)::timestamp at time zone 'America/Santiago')
    from public.profiles me
    join public.course_codes c on c.code = me.course_code
    join public.schools s on s.id = c.school_id
    where me.id = auth.uid() and s.active
      and s.license_until >= (now() at time zone 'America/Santiago')::date
  ) x
  order by x.ends_at desc
  limit 1;
$$;

-- El curso del estudiante ahora también dice su descuento.
drop function if exists public.my_course();
create function public.my_course()
returns table (code text, label text, teacher_name text, joined_at timestamptz, discount_pct int, school_name text)
language sql stable
security definer set search_path = public
as $$
  select c.code, c.label, t.display_name, s.course_joined_at, c.discount_pct, sc.name
  from public.profiles s
  join public.course_codes c on c.code = s.course_code
  left join public.profiles t on t.id = c.teacher_id
  left join public.schools sc on sc.id = c.school_id
  where s.id = auth.uid();
$$;

revoke execute on function public.my_pass() from public, anon;
revoke execute on function public.my_course() from public, anon;
grant execute on function public.my_pass() to authenticated;
grant execute on function public.my_course() to authenticated;

-- ---------------------------------------------------------------------------
-- 11. Tareas del profesor
--     El profesor asigna a un curso una práctica de un eje, un repaso de
--     errores o un ensayo completo, con fecha límite. Los alumnos del curso
--     las ven con my_assignments(). Quién la hizo se calcula con el progreso
--     que el profesor ya puede leer (sección 7), sin guardar nada aparte.
--     La tabla no se lee directo: todo pasa por funciones que revisan quién llama.
-- ---------------------------------------------------------------------------
create table if not exists public.assignments (
  id          uuid primary key default gen_random_uuid(),
  course_code text not null references public.course_codes (code) on delete cascade,
  exam_key    text not null check (exam_key ~ '^[a-z0-9]{1,20}$'),
  kind        text not null check (kind in ('practice', 'review', 'sim')),
  topic_key   text check (topic_key is null or topic_key ~ '^[a-z0-9_]{1,30}$'),
  note        text check (note is null or length(note) <= 200),
  due_at      timestamptz not null,
  created_at  timestamptz not null default now(),
  constraint assignments_topic_check check ((kind = 'sim') = (topic_key is null))
);
create index if not exists assignments_course_due_idx on public.assignments (course_code, due_at);
alter table public.assignments enable row level security;
revoke all on public.assignments from anon, authenticated;

-- Tareas de un curso del profesor (las vencidas hace más de 60 días no se muestran).
create or replace function public.teacher_assignments(p_code text)
returns table (id uuid, course_code text, exam_key text, kind text, topic_key text, note text, due_at timestamptz, created_at timestamptz)
language plpgsql stable
security definer set search_path = public
as $$
begin
  perform private.require_teacher();
  return query
    select a.id, a.course_code, a.exam_key, a.kind, a.topic_key, a.note, a.due_at, a.created_at
    from public.assignments a
    where private.teaches(a.course_code)
      and a.course_code = upper(btrim(p_code))
      and a.due_at > now() - interval '60 days'
    order by a.due_at desc, a.created_at desc;
end;
$$;

create or replace function public.teacher_create_assignment(
  p_code text, p_exam text, p_kind text, p_topic text, p_note text, p_due timestamptz)
returns uuid
language plpgsql
security definer set search_path = public
as $$
declare
  v_code text := upper(btrim(coalesce(p_code, '')));
  v_note text := nullif(btrim(regexp_replace(coalesce(p_note, ''), '\s+', ' ', 'g')), '');
  v_topic text := case when p_kind = 'sim' then null else nullif(btrim(coalesce(p_topic, '')), '') end;
  v_id uuid;
begin
  perform private.require_teacher();
  if not private.teaches(v_code) then
    raise exception 'Ese curso no es tuyo.';
  end if;
  if p_kind not in ('practice', 'review', 'sim') then
    raise exception 'Tipo de tarea no válido.';
  end if;
  if p_kind <> 'sim' and v_topic is null then
    raise exception 'Elige el eje de la tarea.';
  end if;
  if p_due is null or p_due < now() or p_due > now() + interval '366 days' then
    raise exception 'La fecha límite debe ser entre hoy y un año más.';
  end if;
  if v_note is not null and length(v_note) > 200 then
    raise exception 'La indicación puede tener hasta 200 caracteres.';
  end if;
  if (select count(*) from public.assignments where course_code = v_code and due_at > now()) >= 30 then
    raise exception 'El curso ya tiene 30 tareas pendientes.';
  end if;
  insert into public.assignments (course_code, exam_key, kind, topic_key, note, due_at)
  values (v_code, lower(btrim(p_exam)), p_kind, v_topic, v_note, p_due)
  returning id into v_id;
  return v_id;
end;
$$;

create or replace function public.teacher_delete_assignment(p_id uuid)
returns void
language plpgsql
security definer set search_path = public
as $$
begin
  perform private.require_teacher();
  delete from public.assignments a
   where a.id = p_id and private.teaches(a.course_code);
  if not found then
    raise exception 'Esa tarea no es tuya.';
  end if;
end;
$$;

-- Tareas del curso del estudiante: las que vencen desde hace 14 días en adelante.
create or replace function public.my_assignments()
returns table (id uuid, exam_key text, kind text, topic_key text, note text, due_at timestamptz, created_at timestamptz)
language sql stable
security definer set search_path = public
as $$
  select a.id, a.exam_key, a.kind, a.topic_key, a.note, a.due_at, a.created_at
  from public.profiles s
  join public.assignments a on a.course_code = s.course_code
  where s.id = auth.uid()
    and a.due_at > now() - interval '14 days'
    and a.created_at >= coalesce(s.course_joined_at, a.created_at) - interval '30 days'
  order by a.due_at;
$$;

revoke execute on function public.teacher_assignments(text) from public, anon;
revoke execute on function public.teacher_create_assignment(text, text, text, text, text, timestamptz) from public, anon;
revoke execute on function public.teacher_delete_assignment(uuid) from public, anon;
revoke execute on function public.my_assignments() from public, anon;
grant execute on function public.teacher_assignments(text) to authenticated;
grant execute on function public.teacher_create_assignment(text, text, text, text, text, timestamptz) to authenticated;
grant execute on function public.teacher_delete_assignment(uuid) to authenticated;
grant execute on function public.my_assignments() to authenticated;

-- ---------------------------------------------------------------------------
-- 12. Aula virtual
--     12.1 Profesores aprobados: quien quiere ser profesor envía una solicitud
--          y un administrador la aprueba. Solo entonces su rol pasa a 'teacher'.
--     12.2 Anuncios, material (archivos y enlaces) y libro de notas por curso.
--     Todas las tablas se usan a través de funciones que revisan quién llama;
--     ninguna se lee ni se escribe directo desde el navegador.
-- ---------------------------------------------------------------------------
alter table public.profiles add column if not exists is_admin boolean not null default false;

-- El rol y el administrador solo cambian desde funciones del servidor.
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
  if coalesce(nullif(current_setting('request.jwt.claims', true), '')::jsonb ->> 'role', '') = 'authenticated'
     and coalesce(current_setting('jitaku.admin', true), '') <> 'on' then
    new.is_admin := old.is_admin;
  end if;
  return new;
end;
$$;

create or replace function private.require_admin()
returns void
language plpgsql stable
security definer set search_path = public
as $$
begin
  if auth.uid() is null or not exists (select 1 from public.profiles where id = auth.uid() and is_admin) then
    raise exception 'Solo un administrador puede hacer esto.';
  end if;
end;
$$;
revoke execute on function private.require_admin() from public, anon;
grant execute on function private.require_admin() to authenticated;

-- 12.1 Solicitudes de profesor ------------------------------------------------
create table if not exists public.teacher_requests (
  user_id     uuid primary key references public.profiles (id) on delete cascade,
  full_name   text not null check (length(full_name) between 3 and 80),
  school      text not null check (length(school) between 3 and 120),
  subject     text check (subject is null or length(subject) <= 80),
  note        text check (note is null or length(note) <= 300),
  status      text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at  timestamptz not null default now(),
  decided_at  timestamptz
);
alter table public.teacher_requests enable row level security;
revoke all on public.teacher_requests from anon, authenticated;

create or replace function public.request_teacher(p_name text, p_school text, p_subject text, p_note text)
returns text
language plpgsql
security definer set search_path = public
as $$
declare
  v_name text := btrim(regexp_replace(coalesce(p_name, ''), '\s+', ' ', 'g'));
  v_school text := btrim(regexp_replace(coalesce(p_school, ''), '\s+', ' ', 'g'));
begin
  if auth.uid() is null then raise exception 'Inicia sesión primero.'; end if;
  if exists (select 1 from public.profiles where id = auth.uid() and role = 'teacher') then
    return 'approved';
  end if;
  if length(v_name) < 3 then raise exception 'Escribe tu nombre completo.'; end if;
  if length(v_school) < 3 then raise exception 'Escribe el colegio o institución donde haces clases.'; end if;
  insert into public.teacher_requests (user_id, full_name, school, subject, note)
  values (auth.uid(), left(v_name, 80), left(v_school, 120),
          nullif(left(btrim(coalesce(p_subject, '')), 80), ''), nullif(left(btrim(coalesce(p_note, '')), 300), ''))
  on conflict (user_id) do update
    set full_name = excluded.full_name, school = excluded.school, subject = excluded.subject,
        note = excluded.note, status = 'pending', created_at = now(), decided_at = null;
  return 'pending';
end;
$$;

create or replace function public.my_teacher_request()
returns table (status text, full_name text, school text, created_at timestamptz)
language sql stable
security definer set search_path = public
as $$
  select r.status, r.full_name, r.school, r.created_at
  from public.teacher_requests r where r.user_id = auth.uid();
$$;

create or replace function public.admin_teacher_requests()
returns table (user_id uuid, email text, full_name text, school text, subject text, note text, status text, created_at timestamptz)
language plpgsql stable
security definer set search_path = public
as $$
begin
  perform private.require_admin();
  return query
    select r.user_id, u.email::text, r.full_name, r.school, r.subject, r.note, r.status, r.created_at
    from public.teacher_requests r join auth.users u on u.id = r.user_id
    order by (r.status = 'pending') desc, r.created_at desc;
end;
$$;

create or replace function public.admin_decide_teacher(p_user uuid, p_approve boolean)
returns void
language plpgsql
security definer set search_path = public
as $$
begin
  perform private.require_admin();
  update public.teacher_requests
     set status = case when p_approve then 'approved' else 'rejected' end, decided_at = now()
   where user_id = p_user;
  if not found then raise exception 'No hay una solicitud de esa persona.'; end if;
  perform set_config('jitaku.redeeming', 'on', true);
  update public.profiles
     set role = case when p_approve then 'teacher' else role end,
         display_name = case when p_approve then (select full_name from public.teacher_requests where user_id = p_user) else display_name end
   where id = p_user;
  perform set_config('jitaku.redeeming', '', true);
end;
$$;

-- 12.2 Contenido de cada curso ---------------------------------------------------
create table if not exists public.course_posts (
  id          uuid primary key default gen_random_uuid(),
  course_code text not null references public.course_codes (code) on delete cascade,
  title       text not null check (length(title) between 1 and 120),
  body        text not null check (length(body) between 1 and 4000),
  pinned      boolean not null default false,
  created_at  timestamptz not null default now()
);
create index if not exists course_posts_course_idx on public.course_posts (course_code, created_at desc);

create table if not exists public.course_materials (
  id           uuid primary key default gen_random_uuid(),
  course_code  text not null references public.course_codes (code) on delete cascade,
  unit         text check (unit is null or length(unit) <= 80),
  title        text not null check (length(title) between 1 and 120),
  kind         text not null check (kind in ('file', 'link')),
  url          text check (url is null or (url ~ '^https://' and length(url) <= 500)),
  storage_path text check (storage_path is null or length(storage_path) <= 300),
  mime         text check (mime is null or length(mime) <= 120),
  size_bytes   bigint check (size_bytes is null or size_bytes between 0 and 10485760),
  created_at   timestamptz not null default now(),
  constraint course_materials_payload_check check ((kind = 'link') = (url is not null) and (kind = 'file') = (storage_path is not null))
);
create index if not exists course_materials_course_idx on public.course_materials (course_code, created_at);

create table if not exists public.grade_items (
  id          uuid primary key default gen_random_uuid(),
  course_code text not null references public.course_codes (code) on delete cascade,
  title       text not null check (length(title) between 1 and 60),
  taken_on    date,
  created_at  timestamptz not null default now()
);
create index if not exists grade_items_course_idx on public.grade_items (course_code, created_at);

create table if not exists public.grades (
  item_id     uuid not null references public.grade_items (id) on delete cascade,
  student_id  uuid not null references public.profiles (id) on delete cascade,
  value       numeric(2,1) not null check (value between 1.0 and 7.0),
  updated_at  timestamptz not null default now(),
  primary key (item_id, student_id)
);

alter table public.course_posts     enable row level security;
alter table public.course_materials enable row level security;
alter table public.grade_items      enable row level security;
alter table public.grades           enable row level security;
revoke all on public.course_posts, public.course_materials, public.grade_items, public.grades from anon, authenticated;

-- Quién publicó cada cosa: en un curso de colegio hay varios profesores y cada
-- uno edita y borra lo suyo (y lleva sus propias notas). Lo antiguo queda vacío.
alter table public.course_posts     add column if not exists created_by uuid references public.profiles (id) on delete set null;
alter table public.course_materials add column if not exists created_by uuid references public.profiles (id) on delete set null;
alter table public.grade_items      add column if not exists created_by uuid references public.profiles (id) on delete set null;

-- ¿El curso es de quien llama?
create or replace function private.own_course(p_code text)
returns text
language plpgsql stable
security definer set search_path = public
as $$
declare v_code text := upper(btrim(coalesce(p_code, '')));
begin
  perform private.require_teacher();
  if not private.teaches(v_code) then
    raise exception 'Ese curso no es tuyo.';
  end if;
  return v_code;
end;
$$;
revoke execute on function private.own_course(text) from public, anon;
grant execute on function private.own_course(text) to authenticated;

-- Anuncios
create or replace function public.teacher_posts(p_code text)
returns table (id uuid, title text, body text, pinned boolean, created_at timestamptz)
language plpgsql stable security definer set search_path = public
as $$
declare v_code text := private.own_course(p_code);
begin
  return query select p.id, p.title, p.body, p.pinned, p.created_at from public.course_posts p
    where p.course_code = v_code order by p.pinned desc, p.created_at desc limit 100;
end;
$$;

create or replace function public.teacher_create_post(p_code text, p_title text, p_body text, p_pinned boolean)
returns uuid
language plpgsql security definer set search_path = public
as $$
declare v_code text := private.own_course(p_code); v_id uuid;
begin
  if length(btrim(coalesce(p_title, ''))) = 0 then raise exception 'Escribe un título.'; end if;
  if length(btrim(coalesce(p_body, ''))) = 0 then raise exception 'Escribe el anuncio.'; end if;
  if length(p_body) > 4000 then raise exception 'El anuncio puede tener hasta 4.000 caracteres.'; end if;
  insert into public.course_posts (course_code, title, body, pinned, created_by)
  values (v_code, left(btrim(p_title), 120), btrim(p_body), coalesce(p_pinned, false), auth.uid()) returning id into v_id;
  return v_id;
end;
$$;

create or replace function public.teacher_delete_post(p_id uuid)
returns void
language plpgsql security definer set search_path = public
as $$
begin
  perform private.require_teacher();
  delete from public.course_posts p
   where p.id = p_id and private.teaches(p.course_code) and (p.created_by is null or p.created_by = auth.uid());
  if not found then raise exception 'Ese anuncio no es tuyo.'; end if;
end;
$$;

-- Material
create or replace function public.teacher_materials(p_code text)
returns table (id uuid, unit text, title text, kind text, url text, storage_path text, mime text, size_bytes bigint, created_at timestamptz)
language plpgsql stable security definer set search_path = public
as $$
declare v_code text := private.own_course(p_code);
begin
  return query select m.id, m.unit, m.title, m.kind, m.url, m.storage_path, m.mime, m.size_bytes, m.created_at
    from public.course_materials m where m.course_code = v_code order by m.unit nulls first, m.created_at;
end;
$$;

create or replace function public.teacher_add_material(p_code text, p_unit text, p_title text, p_kind text, p_url text, p_path text, p_mime text, p_size bigint)
returns uuid
language plpgsql security definer set search_path = public
as $$
declare v_code text := private.own_course(p_code); v_id uuid;
begin
  if length(btrim(coalesce(p_title, ''))) = 0 then raise exception 'Escribe un nombre para el material.'; end if;
  if p_kind = 'link' then
    if coalesce(p_url, '') !~ '^https://' then raise exception 'El enlace debe empezar con https://'; end if;
  elsif p_kind = 'file' then
    -- el archivo debe estar en la carpeta del curso
    if coalesce(p_path, '') !~ ('^' || v_code || '/[^/]+$') then raise exception 'Ruta de archivo no válida.'; end if;
    if coalesce(p_size, 0) > 10485760 then raise exception 'El archivo puede pesar hasta 10 MB.'; end if;
  else
    raise exception 'Tipo de material no válido.';
  end if;
  if (select count(*) from public.course_materials where course_code = v_code) >= 200 then
    raise exception 'El curso ya tiene 200 materiales.';
  end if;
  insert into public.course_materials (course_code, created_by, unit, title, kind, url, storage_path, mime, size_bytes)
  values (v_code, auth.uid(), nullif(left(btrim(coalesce(p_unit, '')), 80), ''), left(btrim(p_title), 120), p_kind,
          case when p_kind = 'link' then left(btrim(p_url), 500) end,
          case when p_kind = 'file' then p_path end,
          case when p_kind = 'file' then left(p_mime, 120) end,
          case when p_kind = 'file' then p_size end)
  returning id into v_id;
  return v_id;
end;
$$;

-- Devuelve la ruta del archivo (si era archivo) para que el navegador lo borre de Storage.
create or replace function public.teacher_delete_material(p_id uuid)
returns text
language plpgsql security definer set search_path = public
as $$
declare v_path text;
begin
  perform private.require_teacher();
  delete from public.course_materials m
   where m.id = p_id and private.teaches(m.course_code) and (m.created_by is null or m.created_by = auth.uid())
   returning m.storage_path into v_path;
  if not found then raise exception 'Ese material no es tuyo.'; end if;
  return v_path;
end;
$$;

-- Libro de notas
create or replace function public.teacher_gradebook(p_code text)
returns jsonb
language plpgsql stable security definer set search_path = public
as $$
declare v_code text := private.own_course(p_code);
begin
  return jsonb_build_object(
    'items', coalesce((select jsonb_agg(jsonb_build_object('id', i.id, 'title', i.title, 'taken_on', i.taken_on) order by i.created_at)
                       from public.grade_items i where i.course_code = v_code
                         and (i.created_by is null or i.created_by = auth.uid())), '[]'::jsonb),
    'grades', coalesce((select jsonb_agg(jsonb_build_object('item', g.item_id, 'student', g.student_id, 'value', g.value))
                        from public.grades g join public.grade_items i on i.id = g.item_id
                        where i.course_code = v_code and (i.created_by is null or i.created_by = auth.uid())), '[]'::jsonb));
end;
$$;

create or replace function public.teacher_add_grade_item(p_code text, p_title text, p_date date)
returns uuid
language plpgsql security definer set search_path = public
as $$
declare v_code text := private.own_course(p_code); v_id uuid;
begin
  if length(btrim(coalesce(p_title, ''))) = 0 then raise exception 'Escribe el nombre de la evaluación.'; end if;
  if (select count(*) from public.grade_items where course_code = v_code and created_by is not distinct from auth.uid()) >= 60 then
    raise exception 'Ya tienes 60 evaluaciones en este curso.';
  end if;
  insert into public.grade_items (course_code, created_by, title, taken_on) values (v_code, auth.uid(), left(btrim(p_title), 60), p_date)
  returning id into v_id;
  return v_id;
end;
$$;

create or replace function public.teacher_update_grade_item(p_id uuid, p_title text, p_date date)
returns void
language plpgsql security definer set search_path = public
as $$
begin
  perform private.require_teacher();
  if length(btrim(coalesce(p_title, ''))) = 0 then raise exception 'Escribe el nombre de la evaluación.'; end if;
  update public.grade_items i set title = left(btrim(p_title), 60), taken_on = p_date
   where i.id = p_id and private.teaches(i.course_code) and (i.created_by is null or i.created_by = auth.uid());
  if not found then raise exception 'Esa evaluación no es tuya.'; end if;
end;
$$;

create or replace function public.teacher_delete_grade_item(p_id uuid)
returns void
language plpgsql security definer set search_path = public
as $$
begin
  perform private.require_teacher();
  delete from public.grade_items i
   where i.id = p_id and private.teaches(i.course_code) and (i.created_by is null or i.created_by = auth.uid());
  if not found then raise exception 'Esa evaluación no es tuya.'; end if;
end;
$$;

-- Pone (o borra, con p_value null) la nota de un alumno del curso.
create or replace function public.teacher_set_grade(p_item uuid, p_student uuid, p_value numeric)
returns void
language plpgsql security definer set search_path = public
as $$
declare v_code text;
begin
  perform private.require_teacher();
  select i.course_code into v_code from public.grade_items i
   where i.id = p_item and private.teaches(i.course_code) and (i.created_by is null or i.created_by = auth.uid());
  if v_code is null then raise exception 'Esa evaluación no es tuya.'; end if;
  if not exists (select 1 from public.profiles where id = p_student and course_code = v_code) then
    raise exception 'Ese estudiante no está en el curso.';
  end if;
  if p_value is null then
    delete from public.grades where item_id = p_item and student_id = p_student;
    return;
  end if;
  if p_value < 1.0 or p_value > 7.0 then raise exception 'La nota debe estar entre 1,0 y 7,0.'; end if;
  insert into public.grades (item_id, student_id, value) values (p_item, p_student, round(p_value, 1))
  on conflict (item_id, student_id) do update set value = excluded.value, updated_at = now();
end;
$$;

-- Lo que ve el estudiante de su curso
create or replace function public.my_course_space()
returns jsonb
language sql stable security definer set search_path = public
as $$
  select case when s.course_code is null then null else jsonb_build_object(
    'posts', coalesce((select jsonb_agg(jsonb_build_object('id', p.id, 'title', p.title, 'body', p.body, 'pinned', p.pinned, 'created_at', p.created_at,
                        'author', (select a.display_name from public.profiles a where a.id = p.created_by))
                        order by p.pinned desc, p.created_at desc)
                       from (select * from public.course_posts where course_code = s.course_code order by pinned desc, created_at desc limit 50) p), '[]'::jsonb),
    'materials', coalesce((select jsonb_agg(jsonb_build_object('id', m.id, 'unit', m.unit, 'title', m.title, 'kind', m.kind, 'url', m.url,
                        'storage_path', m.storage_path, 'mime', m.mime, 'size_bytes', m.size_bytes, 'created_at', m.created_at)
                        order by m.unit nulls first, m.created_at)
                       from public.course_materials m where m.course_code = s.course_code), '[]'::jsonb),
    'grades', coalesce((select jsonb_agg(jsonb_build_object('title', i.title, 'taken_on', i.taken_on, 'value', g.value,
                        'subject', (select t.subject from public.course_teachers t where t.course_code = i.course_code and t.teacher_id = i.created_by))
                        order by i.created_at)
                       from public.grade_items i left join public.grades g on g.item_id = i.id and g.student_id = s.id
                       where i.course_code = s.course_code), '[]'::jsonb))
  end
  from public.profiles s where s.id = auth.uid();
$$;

do $$
declare f text;
begin
  foreach f in array array[
    'public.request_teacher(text, text, text, text)', 'public.my_teacher_request()',
    'public.admin_teacher_requests()', 'public.admin_decide_teacher(uuid, boolean)',
    'public.teacher_posts(text)', 'public.teacher_create_post(text, text, text, boolean)', 'public.teacher_delete_post(uuid)',
    'public.teacher_materials(text)', 'public.teacher_add_material(text, text, text, text, text, text, text, bigint)',
    'public.teacher_delete_material(uuid)', 'public.teacher_gradebook(text)', 'public.teacher_add_grade_item(text, text, date)',
    'public.teacher_update_grade_item(uuid, text, date)', 'public.teacher_delete_grade_item(uuid)',
    'public.teacher_set_grade(uuid, uuid, numeric)', 'public.my_course_space()']
  loop
    execute format('revoke execute on function %s from public, anon', f);
    execute format('grant execute on function %s to authenticated', f);
  end loop;
end $$;

-- Archivos del material: espacio privado «material», una carpeta por curso.
-- Sube y borra el profesor dueño del curso; descargan él y sus estudiantes.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('material', 'material', false, 10485760, array[
  'application/pdf', 'image/png', 'image/jpeg', 'image/webp', 'image/gif',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation', 'application/vnd.ms-powerpoint',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/msword',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/vnd.ms-excel', 'text/plain'])
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

create or replace function private.can_read_material(p_name text)
returns boolean
language sql stable security definer set search_path = public
as $$
  select private.can_see_course(split_part(p_name, '/', 1))
      or exists (select 1 from public.profiles s where s.id = auth.uid() and s.course_code = split_part(p_name, '/', 1));
$$;
create or replace function private.can_write_material(p_name text)
returns boolean
language sql stable security definer set search_path = public
as $$
  select private.teaches(split_part(p_name, '/', 1))
     and exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'teacher');
$$;
revoke execute on function private.can_read_material(text) from public, anon;
revoke execute on function private.can_write_material(text) from public, anon;
grant execute on function private.can_read_material(text) to authenticated;
grant execute on function private.can_write_material(text) to authenticated;

drop policy if exists "material: leer curso" on storage.objects;
create policy "material: leer curso" on storage.objects
  for select to authenticated using (bucket_id = 'material' and private.can_read_material(name));
drop policy if exists "material: subir profesor" on storage.objects;
create policy "material: subir profesor" on storage.objects
  for insert to authenticated with check (bucket_id = 'material' and private.can_write_material(name));
drop policy if exists "material: borrar profesor" on storage.objects;
create policy "material: borrar profesor" on storage.objects
  for delete to authenticated using (bucket_id = 'material' and private.can_write_material(name));

-- ---------------------------------------------------------------------------
-- 13. Colegios
--     El equipo de Jitaku (administrador) crea cada colegio con su licencia y
--     su primer administrador. La administración del colegio crea cursos y
--     carga personas con una planilla (nombre, correo, rol, curso, asignatura).
--     Cada persona entra con su correo: al iniciar sesión, claim_school_invites
--     la vincula (alumno → queda en su curso; profesor o administración →
--     cuenta de profesor). No se guarda el RUT.
--     Las tablas (sección 2b) solo se usan a través de estas funciones.
-- ---------------------------------------------------------------------------
create or replace function private.require_school_admin(p_school uuid)
returns void
language plpgsql stable
security definer set search_path = public
as $$
begin
  if auth.uid() is null or not private.is_school_admin(p_school) then
    raise exception 'Solo la administración del colegio puede hacer esto.';
  end if;
end;
$$;

-- Colegio al que pertenece un curso, si quien llama lo administra.
create or replace function private.school_course(p_code text)
returns uuid
language plpgsql stable
security definer set search_path = public
as $$
declare v_school uuid;
begin
  select school_id into v_school from public.course_codes where code = upper(btrim(coalesce(p_code, '')));
  if v_school is null or not private.is_school_admin(v_school) then
    raise exception 'Ese curso no es de tu colegio.';
  end if;
  return v_school;
end;
$$;

-- Vincula las invitaciones de un correo con su cuenta (si ya existe) y aplica
-- el rol y el curso. Se usa al iniciar sesión y al cargar o cambiar personas.
create or replace function private.sync_school_email(p_email text)
returns void
language plpgsql
security definer set search_path = public
as $$
declare
  v_email text := lower(btrim(coalesce(p_email, '')));
  v_uid uuid;
  v_course text;
  v_name text;
begin
  select id into v_uid from auth.users where lower(email) = v_email order by created_at limit 1;
  if v_uid is null or not exists (select 1 from public.profiles where id = v_uid) then return; end if;
  update public.school_members set user_id = v_uid, joined_at = coalesce(joined_at, now())
   where email = v_email and user_id is distinct from v_uid;
  update public.course_teachers set teacher_id = v_uid
   where email = v_email and teacher_id is distinct from v_uid;
  perform set_config('jitaku.redeeming', 'on', true);
  -- Profesores y administración del colegio: cuenta de profesor.
  select m.full_name into v_name from public.school_members m join public.schools s on s.id = m.school_id
   where m.user_id = v_uid and m.role in ('admin', 'teacher') and s.active
   order by m.invited_at limit 1;
  if v_name is not null then
    update public.profiles set role = 'teacher', display_name = v_name
     where id = v_uid and role <> 'teacher';
  else
    -- Alumnos: quedan en el curso que les asignó su colegio.
    select m.course_code, m.full_name into v_course, v_name
      from public.school_members m join public.schools s on s.id = m.school_id
     where m.user_id = v_uid and m.role = 'student' and s.active and m.course_code is not null
     order by m.invited_at desc limit 1;
    if v_course is not null then
      update public.profiles
         set course_code = v_course, display_name = v_name,
             course_joined_at = case when course_code is distinct from v_course then now() else course_joined_at end
       where id = v_uid and role = 'student'
         and (course_code is distinct from v_course or display_name is distinct from v_name);
    end if;
  end if;
  perform set_config('jitaku.redeeming', '', true);
end;
$$;

-- Si alguien deja de ser profesor de colegio y no tiene otra razón para serlo
-- (cursos propios o solicitud aprobada), vuelve a ser estudiante.
create or replace function private.maybe_demote(p_user uuid)
returns void
language plpgsql
security definer set search_path = public
as $$
begin
  if p_user is null then return; end if;
  if exists (select 1 from public.school_members m join public.schools s on s.id = m.school_id
             where m.user_id = p_user and m.role in ('admin', 'teacher') and s.active)
     or exists (select 1 from public.course_codes where teacher_id = p_user)
     or exists (select 1 from public.teacher_requests where user_id = p_user and status = 'approved')
     or exists (select 1 from public.profiles where id = p_user and is_admin) then
    return;
  end if;
  perform set_config('jitaku.redeeming', 'on', true);
  update public.profiles set role = 'student' where id = p_user and role = 'teacher';
  perform set_config('jitaku.redeeming', '', true);
end;
$$;

-- Saca a un alumno de los cursos de un colegio (si está en uno).
create or replace function private.detach_student(p_school uuid, p_user uuid)
returns void
language plpgsql
security definer set search_path = public
as $$
begin
  if p_user is null then return; end if;
  perform set_config('jitaku.redeeming', 'on', true);
  update public.profiles s set course_code = null, course_joined_at = null
   from public.course_codes c
   where s.id = p_user and c.code = s.course_code and c.school_id = p_school;
  perform set_config('jitaku.redeeming', '', true);
end;
$$;

-- Clave para comparar nombres de curso: sin mayúsculas ni espacios («4° b» = «4°B»).
create or replace function private.course_key(p_label text)
returns text
language sql immutable
set search_path = ''
as $$ select lower(regexp_replace(coalesce(p_label, ''), '\s+', '', 'g')) $$;
grant execute on function private.course_key(text) to authenticated;

-- Código de curso nuevo, difícil de adivinar.
create or replace function private.new_course_code()
returns text
language plpgsql
security definer set search_path = public
as $$
declare
  v_alpha constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  v_code text;
  i int;
begin
  loop
    v_code := 'JTK-';
    for i in 1..6 loop
      v_code := v_code || substr(v_alpha, 1 + floor(random() * length(v_alpha))::int, 1);
    end loop;
    exit when not exists (select 1 from public.course_codes where code = v_code);
  end loop;
  return v_code;
end;
$$;

-- 13.1 Al iniciar sesión ----------------------------------------------------------
create or replace function public.claim_school_invites()
returns jsonb
language plpgsql
security definer set search_path = public
as $$
declare v_email text;
begin
  if auth.uid() is null then return '[]'::jsonb; end if;
  select lower(email) into v_email from auth.users where id = auth.uid();
  if v_email is not null then perform private.sync_school_email(v_email); end if;
  return coalesce((
    select jsonb_agg(jsonb_build_object('school_id', s.id, 'name', s.name, 'role', m.role) order by s.name, m.role)
    from public.school_members m join public.schools s on s.id = m.school_id
    where m.user_id = auth.uid() and s.active), '[]'::jsonb);
end;
$$;

-- 13.2 Equipo de Jitaku ----------------------------------------------------------------
create or replace function public.admin_schools()
returns table (id uuid, name text, seats int, license_until date, active boolean, created_at timestamptz,
               admins text, students bigint, students_joined bigint, teachers bigint, courses bigint)
language plpgsql stable
security definer set search_path = public
as $$
begin
  perform private.require_admin();
  return query
    select s.id, s.name, s.seats, s.license_until, s.active, s.created_at,
           (select string_agg(m.full_name || ' <' || m.email || '>', ', ' order by m.invited_at)
              from public.school_members m where m.school_id = s.id and m.role = 'admin'),
           (select count(*) from public.school_members m where m.school_id = s.id and m.role = 'student'),
           (select count(*) from public.school_members m where m.school_id = s.id and m.role = 'student' and m.user_id is not null),
           (select count(*) from public.school_members m where m.school_id = s.id and m.role = 'teacher'),
           (select count(*) from public.course_codes c where c.school_id = s.id)
    from public.schools s
    order by s.active desc, s.name;
end;
$$;

create or replace function public.admin_create_school(p_name text, p_admin_name text, p_admin_email text, p_seats int, p_until date)
returns uuid
language plpgsql
security definer set search_path = public
as $$
declare
  v_name text := btrim(regexp_replace(coalesce(p_name, ''), '\s+', ' ', 'g'));
  v_admin text := btrim(regexp_replace(coalesce(p_admin_name, ''), '\s+', ' ', 'g'));
  v_email text := lower(btrim(coalesce(p_admin_email, '')));
  v_id uuid;
begin
  perform private.require_admin();
  if length(v_name) < 3 or length(v_name) > 120 then raise exception 'Escribe el nombre del colegio.'; end if;
  if length(v_admin) < 2 or length(v_admin) > 80 then raise exception 'Escribe el nombre de quien administra el colegio.'; end if;
  if v_email !~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$' then raise exception 'Revisa el correo de quien administra el colegio.'; end if;
  if coalesce(p_seats, -1) < 0 or p_seats > 20000 then raise exception 'Los cupos deben estar entre 0 y 20.000.'; end if;
  insert into public.schools (name, seats, license_until) values (v_name, p_seats, p_until) returning id into v_id;
  insert into public.school_members (school_id, email, role, full_name) values (v_id, v_email, 'admin', v_admin);
  perform private.sync_school_email(v_email);
  return v_id;
end;
$$;

create or replace function public.admin_update_school(p_id uuid, p_name text, p_seats int, p_until date, p_active boolean)
returns void
language plpgsql
security definer set search_path = public
as $$
declare
  v_name text := btrim(regexp_replace(coalesce(p_name, ''), '\s+', ' ', 'g'));
  v_m record;
begin
  perform private.require_admin();
  if length(v_name) < 3 or length(v_name) > 120 then raise exception 'Escribe el nombre del colegio.'; end if;
  if coalesce(p_seats, -1) < 0 or p_seats > 20000 then raise exception 'Los cupos deben estar entre 0 y 20.000.'; end if;
  update public.schools set name = v_name, seats = p_seats, license_until = p_until, active = coalesce(p_active, active)
   where id = p_id;
  if not found then raise exception 'Ese colegio no existe.'; end if;
  -- Al suspender o reactivar, se recalcula el rol de su gente.
  for v_m in select distinct email, user_id from public.school_members where school_id = p_id loop
    perform private.sync_school_email(v_m.email);
    perform private.maybe_demote(v_m.user_id);
  end loop;
end;
$$;

-- 13.3 Administración del colegio -------------------------------------------------------
create or replace function public.my_school(p_school uuid)
returns jsonb
language plpgsql stable
security definer set search_path = public
as $$
begin
  perform private.require_school_admin(p_school);
  return (
    select jsonb_build_object(
      'id', s.id, 'name', s.name, 'seats', s.seats, 'license_until', s.license_until, 'active', s.active,
      'students', (select count(*) from public.school_members m where m.school_id = s.id and m.role = 'student'),
      'students_joined', (select count(*) from public.school_members m where m.school_id = s.id and m.role = 'student' and m.user_id is not null),
      'teachers', (select count(*) from public.school_members m where m.school_id = s.id and m.role = 'teacher'),
      'admins', (select count(*) from public.school_members m where m.school_id = s.id and m.role = 'admin'),
      'courses', (select count(*) from public.course_codes c where c.school_id = s.id))
    from public.schools s where s.id = p_school);
end;
$$;

create or replace function public.school_courses(p_school uuid)
returns jsonb
language plpgsql stable
security definer set search_path = public
as $$
begin
  perform private.require_school_admin(p_school);
  return coalesce((
    select jsonb_agg(jsonb_build_object(
      'code', c.code, 'label', c.label,
      'students', (select count(*) from public.school_members m where m.school_id = p_school and m.role = 'student' and m.course_code = c.code),
      'joined', (select count(*) from public.school_members m where m.school_id = p_school and m.role = 'student' and m.course_code = c.code and m.user_id is not null),
      'teachers', coalesce((select jsonb_agg(jsonb_build_object('email', t.email, 'subject', t.subject, 'joined', t.teacher_id is not null,
                    'name', (select m.full_name from public.school_members m where m.school_id = p_school and m.email = t.email and m.role = 'teacher'))
                    order by t.subject)
                  from public.course_teachers t where t.course_code = c.code), '[]'::jsonb))
      order by c.label)
    from public.course_codes c where c.school_id = p_school), '[]'::jsonb);
end;
$$;

create or replace function public.school_create_course(p_school uuid, p_label text)
returns text
language plpgsql
security definer set search_path = public
as $$
declare
  v_label text := btrim(regexp_replace(coalesce(p_label, ''), '\s+', ' ', 'g'));
  v_code text;
begin
  perform private.require_school_admin(p_school);
  if length(v_label) < 1 or length(v_label) > 60 then raise exception 'El nombre del curso debe tener entre 1 y 60 caracteres.'; end if;
  if exists (select 1 from public.course_codes where school_id = p_school and private.course_key(label) = private.course_key(v_label)) then
    raise exception 'Ya existe un curso llamado «%».', v_label;
  end if;
  if (select count(*) from public.course_codes where school_id = p_school) >= 300 then
    raise exception 'El colegio llegó al máximo de 300 cursos.';
  end if;
  v_code := private.new_course_code();
  insert into public.course_codes (code, teacher_id, school_id, label, discount_pct) values (v_code, null, p_school, v_label, 0);
  return v_code;
end;
$$;

create or replace function public.school_rename_course(p_code text, p_label text)
returns void
language plpgsql
security definer set search_path = public
as $$
declare
  v_school uuid := private.school_course(p_code);
  v_label text := btrim(regexp_replace(coalesce(p_label, ''), '\s+', ' ', 'g'));
begin
  if length(v_label) < 1 or length(v_label) > 60 then raise exception 'El nombre del curso debe tener entre 1 y 60 caracteres.'; end if;
  if exists (select 1 from public.course_codes where school_id = v_school and private.course_key(label) = private.course_key(v_label) and code <> upper(btrim(p_code))) then
    raise exception 'Ya existe un curso llamado «%».', v_label;
  end if;
  update public.course_codes set label = v_label where code = upper(btrim(p_code));
end;
$$;

-- Solo se borra un curso sin alumnos (se borran también su material y sus notas).
create or replace function public.school_delete_course(p_code text)
returns void
language plpgsql
security definer set search_path = public
as $$
declare v_code text := upper(btrim(coalesce(p_code, '')));
begin
  perform private.school_course(v_code);
  if exists (select 1 from public.school_members where course_code = v_code)
     or exists (select 1 from public.profiles where course_code = v_code) then
    raise exception 'El curso tiene alumnos: muévelos a otro curso o quítalos antes de borrarlo.';
  end if;
  delete from public.course_codes where code = v_code;
end;
$$;

create or replace function public.school_people(p_school uuid)
returns table (email text, full_name text, role text, course_code text, course_label text, joined boolean,
               invited_at timestamptz, joined_at timestamptz, subjects text)
language plpgsql stable
security definer set search_path = public
as $$
begin
  perform private.require_school_admin(p_school);
  return query
    select m.email, m.full_name, m.role, m.course_code, c.label, m.user_id is not null, m.invited_at, m.joined_at,
           case when m.role = 'teacher' then (
             select string_agg(t.subject || ' en ' || tc.label, ', ' order by tc.label, t.subject)
             from public.course_teachers t join public.course_codes tc on tc.code = t.course_code
             where t.email = m.email and tc.school_id = p_school) end
    from public.school_members m
    left join public.course_codes c on c.code = m.course_code
    where m.school_id = p_school
    order by case m.role when 'admin' then 0 when 'teacher' then 1 else 2 end, c.label nulls first, lower(m.full_name);
end;
$$;

-- Carga una planilla. Cada fila: {name, email, role, course, subject}.
-- role: alumno | profesor | administración (también student, teacher, admin).
-- Los cursos que no existen se crean. Devuelve lo que hizo y los errores por fila.
create or replace function public.school_import(p_school uuid, p_rows jsonb)
returns jsonb
language plpgsql
security definer set search_path = public
as $$
declare
  r jsonb;
  n int := 0;
  v_name text; v_email text; v_role text; v_course text; v_subject text; v_code text;
  v_errors jsonb := '[]'::jsonb;
  v_added int := 0; v_updated int := 0; v_created int := 0;
  v_seats int; v_students int;
  v_emails text[] := array[]::text[];
  v_new_students text[] := array[]::text[];
  v_exists boolean;
begin
  perform private.require_school_admin(p_school);
  if jsonb_typeof(p_rows) <> 'array' then raise exception 'La planilla no se pudo leer.'; end if;
  if jsonb_array_length(p_rows) > 2000 then raise exception 'Carga hasta 2.000 personas por vez.'; end if;

  -- Primera pasada: cupos de la licencia.
  for r in select * from jsonb_array_elements(p_rows) loop
    v_email := lower(btrim(coalesce(r ->> 'email', '')));
    v_role := lower(btrim(coalesce(r ->> 'role', '')));
    if v_role in ('alumno', 'alumna', 'estudiante', 'student', '')
       and v_email ~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'
       and btrim(coalesce(r ->> 'course', '')) <> ''
       and not exists (select 1 from public.school_members where school_id = p_school and email = v_email and role = 'student')
       and not v_email = any(v_new_students) then
      v_new_students := v_new_students || v_email;
    end if;
  end loop;
  select seats into v_seats from public.schools where id = p_school;
  select count(*) into v_students from public.school_members where school_id = p_school and role = 'student';
  if v_students + coalesce(array_length(v_new_students, 1), 0) > v_seats then
    raise exception 'La licencia tiene % cupos de alumnos y quedarían %. Escríbenos para ampliarla.',
      v_seats, v_students + coalesce(array_length(v_new_students, 1), 0);
  end if;

  for r in select * from jsonb_array_elements(p_rows) loop
    n := n + 1;
    v_name := btrim(regexp_replace(coalesce(r ->> 'name', ''), '\s+', ' ', 'g'));
    v_email := lower(btrim(coalesce(r ->> 'email', '')));
    v_role := lower(btrim(coalesce(r ->> 'role', '')));
    v_course := btrim(regexp_replace(coalesce(r ->> 'course', ''), '\s+', ' ', 'g'));
    v_subject := btrim(regexp_replace(coalesce(r ->> 'subject', ''), '\s+', ' ', 'g'));
    v_role := case
      when v_role in ('alumno', 'alumna', 'estudiante', 'student', '') then 'student'
      when v_role in ('profesor', 'profesora', 'docente', 'teacher') then 'teacher'
      when v_role in ('administración', 'administracion', 'administrador', 'administradora', 'admin', 'utp', 'dirección', 'direccion') then 'admin'
      else null end;
    if v_role is null then
      v_errors := v_errors || jsonb_build_object('row', n, 'message', 'Rol no reconocido (usa alumno, profesor o administración).'); continue;
    end if;
    if length(v_name) < 2 or length(v_name) > 80 then
      v_errors := v_errors || jsonb_build_object('row', n, 'message', 'Falta el nombre.'); continue;
    end if;
    if v_email !~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$' or length(v_email) > 254 then
      v_errors := v_errors || jsonb_build_object('row', n, 'message', 'Correo no válido.'); continue;
    end if;
    if v_role = 'student' and v_course = '' then
      v_errors := v_errors || jsonb_build_object('row', n, 'message', 'Falta el curso del alumno.'); continue;
    end if;
    if length(v_course) > 60 or length(v_subject) > 60 then
      v_errors := v_errors || jsonb_build_object('row', n, 'message', 'El curso y la asignatura pueden tener hasta 60 caracteres.'); continue;
    end if;
    v_code := null;
    if v_course <> '' and v_role <> 'admin' then
      select code into v_code from public.course_codes where school_id = p_school and private.course_key(label) = private.course_key(v_course);
      if v_code is null then
        if (select count(*) from public.course_codes where school_id = p_school) >= 300 then
          v_errors := v_errors || jsonb_build_object('row', n, 'message', 'El colegio llegó al máximo de 300 cursos.'); continue;
        end if;
        v_code := private.new_course_code();
        insert into public.course_codes (code, teacher_id, school_id, label, discount_pct) values (v_code, null, p_school, v_course, 0);
        v_created := v_created + 1;
      end if;
    end if;
    select exists (select 1 from public.school_members where school_id = p_school and email = v_email and role = v_role) into v_exists;
    insert into public.school_members (school_id, email, role, full_name, course_code)
    values (p_school, v_email, v_role, v_name, case when v_role = 'student' then v_code end)
    on conflict (school_id, email, role) do update
      set full_name = excluded.full_name, course_code = excluded.course_code;
    if v_exists then v_updated := v_updated + 1; else v_added := v_added + 1; end if;
    if v_role = 'teacher' and v_code is not null then
      insert into public.course_teachers (course_code, email, subject)
      values (v_code, v_email, coalesce(nullif(v_subject, ''), 'General'))
      on conflict (course_code, email) do update set subject = excluded.subject;
    end if;
    if not v_email = any(v_emails) then v_emails := v_emails || v_email; end if;
  end loop;

  foreach v_email in array v_emails loop
    perform private.sync_school_email(v_email);
  end loop;
  return jsonb_build_object('added', v_added, 'updated', v_updated, 'courses_created', v_created, 'errors', v_errors);
end;
$$;

-- Cambia el nombre de una persona o el curso de un alumno.
create or replace function public.school_update_person(p_school uuid, p_email text, p_role text, p_name text, p_course text)
returns void
language plpgsql
security definer set search_path = public
as $$
declare
  v_email text := lower(btrim(coalesce(p_email, '')));
  v_name text := btrim(regexp_replace(coalesce(p_name, ''), '\s+', ' ', 'g'));
  v_code text := nullif(upper(btrim(coalesce(p_course, ''))), '');
begin
  perform private.require_school_admin(p_school);
  if length(v_name) < 2 or length(v_name) > 80 then raise exception 'Escribe el nombre completo.'; end if;
  if p_role = 'student' then
    if v_code is null or not exists (select 1 from public.course_codes where code = v_code and school_id = p_school) then
      raise exception 'Elige un curso del colegio.';
    end if;
  else
    v_code := null;
  end if;
  update public.school_members set full_name = v_name, course_code = v_code
   where school_id = p_school and email = v_email and role = p_role;
  if not found then raise exception 'Esa persona no está en el colegio.'; end if;
  perform private.sync_school_email(v_email);
end;
$$;

create or replace function public.school_remove_person(p_school uuid, p_email text, p_role text)
returns void
language plpgsql
security definer set search_path = public
as $$
declare
  v_email text := lower(btrim(coalesce(p_email, '')));
  v_uid uuid;
begin
  perform private.require_school_admin(p_school);
  if p_role = 'admin' and (select count(*) from public.school_members where school_id = p_school and role = 'admin') <= 1 then
    raise exception 'El colegio necesita al menos una persona en administración.';
  end if;
  delete from public.school_members where school_id = p_school and email = v_email and role = p_role
  returning user_id into v_uid;
  if not found then raise exception 'Esa persona no está en el colegio.'; end if;
  if p_role = 'student' then
    perform private.detach_student(p_school, v_uid);
  elsif p_role = 'teacher' then
    delete from public.course_teachers t using public.course_codes c
     where t.email = v_email and c.code = t.course_code and c.school_id = p_school;
  end if;
  perform private.maybe_demote(v_uid);
end;
$$;

-- Asigna (o quita) a un profesor del colegio en un curso, con su asignatura.
create or replace function public.school_set_teacher(p_code text, p_email text, p_subject text, p_on boolean)
returns void
language plpgsql
security definer set search_path = public
as $$
declare
  v_code text := upper(btrim(coalesce(p_code, '')));
  v_school uuid := private.school_course(v_code);
  v_email text := lower(btrim(coalesce(p_email, '')));
  v_subject text := coalesce(nullif(btrim(regexp_replace(coalesce(p_subject, ''), '\s+', ' ', 'g')), ''), 'General');
begin
  if not coalesce(p_on, true) then
    delete from public.course_teachers where course_code = v_code and email = v_email;
    return;
  end if;
  if not exists (select 1 from public.school_members where school_id = v_school and email = v_email and role = 'teacher') then
    raise exception 'Primero agrega a esa persona como profesor del colegio.';
  end if;
  if length(v_subject) > 60 then raise exception 'La asignatura puede tener hasta 60 caracteres.'; end if;
  insert into public.course_teachers (course_code, email, subject) values (v_code, v_email, v_subject)
  on conflict (course_code, email) do update set subject = excluded.subject;
  perform private.sync_school_email(v_email);
end;
$$;

do $$
declare f text;
begin
  foreach f in array array[
    'private.require_school_admin(uuid)', 'private.school_course(text)',
    'public.claim_school_invites()', 'public.admin_schools()', 'public.admin_create_school(text, text, text, int, date)',
    'public.admin_update_school(uuid, text, int, date, boolean)', 'public.my_school(uuid)', 'public.school_courses(uuid)',
    'public.school_create_course(uuid, text)', 'public.school_rename_course(text, text)', 'public.school_delete_course(text)',
    'public.school_people(uuid)', 'public.school_import(uuid, jsonb)', 'public.school_update_person(uuid, text, text, text, text)',
    'public.school_remove_person(uuid, text, text)', 'public.school_set_teacher(text, text, text, boolean)']
  loop
    execute format('revoke execute on function %s from public, anon', f);
    execute format('grant execute on function %s to authenticated', f);
  end loop;
end $$;

-- Estas solo las usan otras funciones del servidor: nadie las llama directo.
revoke execute on function private.sync_school_email(text) from public, anon, authenticated;
revoke execute on function private.maybe_demote(uuid) from public, anon, authenticated;
revoke execute on function private.detach_student(uuid, uuid) from public, anon, authenticated;
revoke execute on function private.new_course_code() from public, anon, authenticated;

-- 13.4 Avance del colegio ---------------------------------------------------------
-- Alumnos que ya entraron, con su curso. El progreso se lee aparte: la regla
-- «progreso: profesor del curso» (private.can_see_course) deja a la
-- administración ver el de los alumnos de su colegio.
create or replace function public.school_students(p_school uuid)
returns table (student_id uuid, display_name text, course_code text, course_label text, joined_at timestamptz)
language plpgsql stable
security definer set search_path = public
as $$
begin
  perform private.require_school_admin(p_school);
  return query
    select s.id, s.display_name, c.code, c.label, s.course_joined_at
    from public.profiles s
    join public.course_codes c on c.code = s.course_code
    where c.school_id = p_school
    order by c.label, lower(s.display_name);
end;
$$;
revoke execute on function public.school_students(uuid) from public, anon;
grant execute on function public.school_students(uuid) to authenticated;
