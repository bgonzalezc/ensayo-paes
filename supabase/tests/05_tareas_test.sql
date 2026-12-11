\set QUIET on
\pset tuples_only on
\pset format unaligned
-- Tareas del profesor (se ejecuta después de 04_planes_test.sql)
create or replace function pg_temp.como(uid text) returns void language plpgsql as $$
begin perform set_config('request.jwt.claims', json_build_object('sub',uid,'role','authenticated')::text, false); end $$;
create or replace function pg_temp.falla(sql text, msg text) returns text language plpgsql as $$
begin execute sql; return 'NO FALLÓ: ' || msg;
exception when others then return msg || ': true'; end $$;

-- Beto entra al curso PROFE-2027
select pg_temp.como('00000000-0000-0000-0000-00000000000b'); set role authenticated;
select 'Beto se une al curso: ' || (count(*) = 1) from join_course('PROFE-2027', 'Beto Díaz');
reset role;

-- ===== El profesor crea tareas =====
select pg_temp.como('00000000-0000-0000-0000-00000000000f'); set role authenticated;
create temp table t_a as select teacher_create_assignment('profe-2027', 'm1', 'practice', 'geometria', '  Antes de la prueba   del viernes ', now() + interval '3 days') as id;
create temp table t_s as select teacher_create_assignment('PROFE-2027', 'm1', 'sim', 'numeros', null, now() + interval '10 days') as id;
select 'Tarea creada con la indicación limpia: ' || (note = 'Antes de la prueba del viernes' and kind = 'practice') from teacher_assignments('PROFE-2027') where id = (select id from t_a);
select 'Un ensayo no lleva eje: ' || (topic_key is null) from teacher_assignments('PROFE-2027') where id = (select id from t_s);
select 'El profesor ve sus 2 tareas: ' || (count(*) = 2) from teacher_assignments('PROFE-2027');
select pg_temp.falla($$select teacher_create_assignment('PROFE-2027','m1','practice',null,null,now()+interval '1 day')$$, 'Práctica sin eje rechazada');
select pg_temp.falla($$select teacher_create_assignment('PROFE-2027','m1','practice','numeros',null,now()-interval '1 day')$$, 'Fecha pasada rechazada');
select pg_temp.falla($$select teacher_create_assignment('PROFE-2027','m1','practice','numeros',null,now()+interval '2 years')$$, 'Fecha muy lejana rechazada');
select pg_temp.falla($$select teacher_create_assignment('PROFE-2027','m1','otra','numeros',null,now()+interval '1 day')$$, 'Tipo inválido rechazado');
select pg_temp.falla($$select teacher_create_assignment('PROFE-2027','m1','practice','numeros',repeat('x',201),now()+interval '1 day')$$, 'Indicación muy larga rechazada');
reset role;

-- ===== Otra profesora no puede tocar el curso ajeno =====
select pg_temp.como('00000000-0000-0000-0000-00000000000e'); set role authenticated;
select pg_temp.falla($$select teacher_create_assignment('PROFE-2027','m1','sim',null,null,now()+interval '1 day')$$, 'Otra profesora no puede asignar en un curso ajeno');
select 'Otra profesora no ve las tareas ajenas: ' || (count(*) = 0) from teacher_assignments('PROFE-2027');
select pg_temp.falla(format('select teacher_delete_assignment(%L)', (select id from t_a)), 'Otra profesora no puede borrar tareas ajenas');
reset role;

-- ===== Estudiantes =====
select pg_temp.como('00000000-0000-0000-0000-00000000000b'); set role authenticated;
select 'Beto ve las 2 tareas de su curso: ' || (count(*) = 2) from my_assignments();
select 'Ordenadas por fecha límite: ' || ((array_agg(kind order by due_at))[1] = 'practice') from my_assignments();
do $$ declare n int; begin
  select count(*) into n from assignments;
  raise notice 'Nadie lee la tabla directo (0 filas por RLS): %', case when n = 0 then 'true' else 'false' end;
exception when insufficient_privilege then raise notice 'Nadie lee la tabla directo (sin permiso): true'; end $$;
select pg_temp.falla($$select * from teacher_assignments('PROFE-2027')$$, 'Un estudiante no usa funciones de profesor');
select pg_temp.falla($$select teacher_create_assignment('PROFE-2027','m1','sim',null,null,now()+interval '1 day')$$, 'Un estudiante no puede crear tareas');
reset role;
select pg_temp.como('00000000-0000-0000-0000-00000000000a'); set role authenticated;
select 'Ana (sin curso) no ve tareas: ' || (count(*) = 0) from my_assignments();
reset role;

-- ===== Borrar =====
select pg_temp.como('00000000-0000-0000-0000-00000000000f'); set role authenticated;
select teacher_delete_assignment((select id from t_s));
select 'El profesor borró el ensayo: ' || (count(*) = 1) from teacher_assignments('PROFE-2027');
reset role;
select pg_temp.como('00000000-0000-0000-0000-00000000000b'); set role authenticated;
select 'Beto ya no lo ve: ' || (count(*) = 1) from my_assignments();
select leave_course();
select 'Al salir del curso deja de ver sus tareas: ' || (count(*) = 0) from my_assignments();
reset role;

select set_config('request.jwt.claims','',false); set role anon;
select pg_temp.falla($$select * from my_assignments()$$, 'Visitante no ve tareas');
reset role;
