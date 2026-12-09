\set QUIET on
\pset tuples_only on
\pset format unaligned
-- Panel del profesor (se ejecuta después de 02_rls_test.sql)
insert into auth.users (id, email) values
 ('00000000-0000-0000-0000-00000000000c','carla@x.cl'),
 ('00000000-0000-0000-0000-00000000000e','otra.profe@x.cl');
update profiles set role='teacher' where id='00000000-0000-0000-0000-00000000000e';

create or replace function pg_temp.como(uid text) returns void language plpgsql as $$
begin perform set_config('request.jwt.claims', json_build_object('sub',uid,'role','authenticated')::text, false); end $$;
create or replace function pg_temp.falla(sql text, msg text) returns text language plpgsql as $$
begin execute sql; return 'NO FALLÓ: ' || msg;
exception when others then return msg || ': true'; end $$;

-- ===== Profesor F crea un curso =====
select pg_temp.como('00000000-0000-0000-0000-00000000000f'); set role authenticated;
create temp table t_code as select teacher_create_course('  4°A   2027 ') as code;
select 'Código nuevo con formato JTK-XXXXXX: ' || (code ~ '^JTK-[A-HJ-NP-Z2-9]{6}$') from t_code;
select 'El nombre del curso se limpia: ' || (label = '4°A 2027') from course_codes where code = (select code from t_code);
select pg_temp.falla($$select teacher_create_course('')$$, 'Curso sin nombre rechazado');
select 'Profesor ve sus 2 cursos: ' || (count(*) = 2) from teacher_courses();
select 'El curso antiguo tiene a Ana: ' || (students = 1) from teacher_courses() where code = 'PROFE-2027';
select 'teacher_students muestra a Ana sin su correo: ' || (count(*) = 1 and bool_and(display_name = 'Ana P.')) from teacher_students();
reset role;

-- ===== Carla (estudiante) se une al curso nuevo =====
select pg_temp.como('00000000-0000-0000-0000-00000000000c'); set role authenticated;
select pg_temp.falla($$select * from join_course((select code from t_code), 'C')$$, 'Nombre muy corto rechazado');
select pg_temp.falla($$select * from teacher_courses()$$, 'Una estudiante no puede listar cursos');
select pg_temp.falla($$select * from teacher_students()$$, 'Una estudiante no puede listar alumnos');
select pg_temp.falla($$select teacher_create_course('Falso')$$, 'Una estudiante no puede crear cursos');
select 'Carla se une con su nombre y recibe 20 %: ' || (discount_pct = 20 and label = '4°A 2027') from join_course(lower((select code from t_code)), ' Carla   Rojas ');
select 'Su nombre queda guardado: ' || (display_name = 'Carla Rojas' and course_joined_at is not null) from profiles where id = auth.uid();
select 'my_course muestra curso y profesor: ' || (label = '4°A 2027' and teacher_name is not null) from my_course();
insert into progress (user_id, exam_key, data) values (auth.uid(), 'm1', '{"history":{"numeros":[]},"levels":{"numeros":{"r":1080,"n":20}}}');
reset role;

-- ===== El profesor ve a Carla; otra profesora no =====
select pg_temp.como('00000000-0000-0000-0000-00000000000f'); set role authenticated;
select 'Profesor ve a Carla en su curso nuevo: ' || (count(*) = 1) from teacher_students((select code from t_code));
select 'Profesor lee el nivel de Carla: ' || ((data->'levels'->'numeros'->>'r')::int = 1080) from progress where user_id = '00000000-0000-0000-0000-00000000000c';
reset role;
select pg_temp.como('00000000-0000-0000-0000-00000000000e'); set role authenticated;
select 'Otra profesora no ve alumnos ajenos: ' || (count(*) = 0) from teacher_students();
select 'Otra profesora no ve el progreso de Carla: ' || (count(*) = 0) from progress where user_id = '00000000-0000-0000-0000-00000000000c';
select pg_temp.falla($$select teacher_update_course((select code from t_code), 'Robado', false)$$, 'Otra profesora no puede editar el curso');
select pg_temp.falla($$select teacher_remove_student('00000000-0000-0000-0000-00000000000c')$$, 'Otra profesora no puede quitar a Carla');
reset role;

-- ===== Editar, desactivar y quitar =====
select pg_temp.como('00000000-0000-0000-0000-00000000000f'); set role authenticated;
select teacher_update_course((select code from t_code), '4°A 2027 (mañana)', false);
select 'Curso renombrado y desactivado: ' || (label = '4°A 2027 (mañana)' and not active) from course_codes where code = (select code from t_code);
reset role;
select pg_temp.como('00000000-0000-0000-0000-00000000000b'); set role authenticated;
select pg_temp.falla($$select * from join_course((select code from t_code), 'Beto Díaz')$$, 'No se puede entrar a un curso desactivado');
reset role;
select pg_temp.como('00000000-0000-0000-0000-00000000000f'); set role authenticated;
select teacher_remove_student('00000000-0000-0000-0000-00000000000c');
select 'Profesor quitó a Carla: ' || (count(*) = 0) from teacher_students((select code from t_code));
select 'Y ya no ve su progreso: ' || (count(*) = 0) from progress where user_id = '00000000-0000-0000-0000-00000000000c';
reset role;

-- ===== Ana sale del curso por su cuenta =====
select pg_temp.como('00000000-0000-0000-0000-00000000000a'); set role authenticated;
select leave_course();
select 'Ana salió del curso: ' || (course_code is null) from profiles where id = auth.uid();
select 'my_course queda vacío: ' || (count(*) = 0) from my_course();
reset role;

-- ===== Visitante sin sesión =====
select set_config('request.jwt.claims','',false); set role anon;
select pg_temp.falla($$select * from teacher_courses()$$, 'Visitante no puede usar el panel');
select pg_temp.falla($$select * from join_course('PROFE-2027','Intruso')$$, 'Visitante no puede unirse');
reset role;
