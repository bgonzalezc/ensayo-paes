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
  where code = upper(trim(p_code)) and active;
  if v_discount is null then
    raise exception 'El código no existe o ya no está activo.';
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
  perform set_config('jitaku.redeeming', 'on', true);
  update public.profiles set course_code = null, course_joined_at = null where id = auth.uid();
  perform set_config('jitaku.redeeming', 'off', true);
end;
$$;

-- Cursos del profesor con su cantidad de alumnos.
create or replace function public.teacher_courses()
returns table (code text, label text, active boolean, discount_pct int, created_at timestamptz, students bigint)
language plpgsql stable
security definer set search_path = public
as $$
begin
  perform private.require_teacher();
  return query
    select c.code, c.label, c.active, c.discount_pct, c.created_at,
           (select count(*) from public.profiles s where s.course_code = c.code)
    from public.course_codes c
    where c.teacher_id = auth.uid()
    order by c.created_at;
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
    where c.teacher_id = auth.uid()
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
create or replace function public.my_pass()
returns table (plan text, ends_at timestamptz)
language sql stable
set search_path = public
as $$
  select p.plan, p.ends_at from public.passes p
  where p.user_id = auth.uid() and now() between p.starts_at and p.ends_at
  order by p.ends_at desc
  limit 1;
$$;

-- El curso del estudiante ahora también dice su descuento.
drop function if exists public.my_course();
create function public.my_course()
returns table (code text, label text, teacher_name text, joined_at timestamptz, discount_pct int)
language sql stable
security definer set search_path = public
as $$
  select c.code, c.label, t.display_name, s.course_joined_at, c.discount_pct
  from public.profiles s
  join public.course_codes c on c.code = s.course_code
  join public.profiles t on t.id = c.teacher_id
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
    join public.course_codes c on c.code = a.course_code
    where c.teacher_id = auth.uid()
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
  if not exists (select 1 from public.course_codes where code = v_code and teacher_id = auth.uid()) then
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
   using public.course_codes c
   where a.id = p_id and c.code = a.course_code and c.teacher_id = auth.uid();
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
