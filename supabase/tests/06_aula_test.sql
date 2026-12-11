\set QUIET on
\pset tuples_only on
\pset format unaligned
-- Aula virtual: solicitudes de profesor, anuncios, material y notas (después de 05_tareas_test.sql)
create or replace function pg_temp.como(uid text) returns void language plpgsql as $$
begin perform set_config('request.jwt.claims', json_build_object('sub',uid,'role','authenticated')::text, false); end $$;
create or replace function pg_temp.falla(sql text, msg text) returns text language plpgsql as $$
begin execute sql; return 'NO FALLÓ: ' || msg;
exception when others then return msg || ': true'; end $$;
-- Sin permiso o con 0 filas visibles (en Supabase real no hay permiso; en la copia local, RLS deja 0 filas)
create or replace function pg_temp.vacio(sql text, msg text) returns text language plpgsql as $$
declare n bigint;
begin execute sql into n; return msg || ': ' || (n = 0);
exception when insufficient_privilege then return msg || ': true'; end $$;

-- Un administrador (como postgres, igual que se haría en el panel de Supabase)
insert into auth.users (id, email) values ('00000000-0000-0000-0000-00000000000d', 'admin@jitaku.cl');
update public.profiles set is_admin = true where id = '00000000-0000-0000-0000-00000000000d';

-- ===== Solicitud de profesor =====
select pg_temp.como('00000000-0000-0000-0000-00000000000a'); set role authenticated;
select 'Ana pide ser profesora: ' || (request_teacher('  Ana   Pérez ', 'Liceo Bicentenario', 'Matemática', null) = 'pending');
select 'Queda pendiente: ' || (status = 'pending' and full_name = 'Ana Pérez') from my_teacher_request();
update public.profiles set role = 'teacher', is_admin = true where id = auth.uid();
select 'No puede hacerse profesora ni administradora sola: ' || (role = 'student' and not is_admin) from public.profiles where id = auth.uid();
select pg_temp.falla($$select * from admin_teacher_requests()$$, 'Una estudiante no ve las solicitudes');
select pg_temp.falla($$select admin_decide_teacher('00000000-0000-0000-0000-00000000000a', true)$$, 'Una estudiante no se aprueba a sí misma');
select pg_temp.falla($$select request_teacher('A', 'Liceo', null, null)$$, 'Nombre demasiado corto rechazado');
select pg_temp.vacio($$select count(*) from teacher_requests$$, 'Nadie lee las solicitudes directo');
reset role;

select pg_temp.como('00000000-0000-0000-0000-00000000000d'); set role authenticated;
select 'El administrador ve la solicitud con el correo: ' || (count(*) = 1 and bool_and(email is not null)) from admin_teacher_requests() where status = 'pending';
select admin_decide_teacher('00000000-0000-0000-0000-00000000000a', true);
reset role;
select 'Ana queda como profesora: ' || (role = 'teacher' and display_name = 'Ana Pérez') from public.profiles where id = '00000000-0000-0000-0000-00000000000a';
select pg_temp.como('00000000-0000-0000-0000-00000000000a'); set role authenticated;
select 'Ana ve su solicitud aprobada: ' || (status = 'approved') from my_teacher_request();
select 'Si ya es profesora, pedir de nuevo no cambia nada: ' || (request_teacher('Ana Pérez', 'Liceo', null, null) = 'approved');
reset role;
-- Ana vuelve a ser estudiante para el resto de las pruebas
update public.profiles set role = 'student' where id = '00000000-0000-0000-0000-00000000000a';

-- Beto vuelve al curso PROFE-2027 del profesor F
select pg_temp.como('00000000-0000-0000-0000-00000000000b'); set role authenticated;
select 'Beto vuelve al curso: ' || (count(*) = 1) from join_course('PROFE-2027', 'Beto Díaz');
reset role;

-- ===== Anuncios, material y notas del profesor F =====
select pg_temp.como('00000000-0000-0000-0000-00000000000f'); set role authenticated;
create temp table t_post as select teacher_create_post('profe-2027', 'Prueba del viernes', 'Repasen funciones.', true) as id;
select 'Anuncio creado: ' || (count(*) = 1 and bool_and(pinned)) from teacher_posts('PROFE-2027');
select pg_temp.falla($$select teacher_create_post('PROFE-2027', 'Sin texto', '  ', false)$$, 'Anuncio vacío rechazado');
create temp table t_link as select teacher_add_material('PROFE-2027', 'Unidad 1', 'Video de funciones', 'link', 'https://www.youtube.com/watch?v=abc', null, null, null) as id;
create temp table t_file as select teacher_add_material('PROFE-2027', 'Unidad 1', 'Guía 1', 'file', null, 'PROFE-2027/guia-1.pdf', 'application/pdf', 120000) as id;
select 'Material: un enlace y un archivo: ' || (count(*) = 2) from teacher_materials('PROFE-2027');
select pg_temp.falla($$select teacher_add_material('PROFE-2027', null, 'Malo', 'link', 'http://sitio.cl', null, null, null)$$, 'Enlace sin https rechazado');
select pg_temp.falla($$select teacher_add_material('PROFE-2027', null, 'Ajeno', 'file', null, 'OTRO-CURSO/x.pdf', 'application/pdf', 10)$$, 'Archivo fuera de la carpeta del curso rechazado');
select pg_temp.falla($$select teacher_add_material('PROFE-2027', null, 'Pesado', 'file', null, 'PROFE-2027/x.pdf', 'application/pdf', 20000000)$$, 'Archivo de más de 10 MB rechazado');
create temp table t_item as select teacher_add_grade_item('PROFE-2027', 'Prueba 1', '2026-12-04') as id;
select teacher_set_grade((select id from t_item), '00000000-0000-0000-0000-00000000000b', 5.45);
select 'Nota guardada y redondeada a una décima: ' || ((g->>'value')::numeric = 5.5)
  from jsonb_array_elements(teacher_gradebook('PROFE-2027')->'grades') g;
select pg_temp.falla(format('select teacher_set_grade(%L, %L, 7.5)', (select id from t_item), '00000000-0000-0000-0000-00000000000b'), 'Nota sobre 7,0 rechazada');
select pg_temp.falla(format('select teacher_set_grade(%L, %L, 0.5)', (select id from t_item), '00000000-0000-0000-0000-00000000000b'), 'Nota bajo 1,0 rechazada');
select pg_temp.falla(format('select teacher_set_grade(%L, %L, 6)', (select id from t_item), '00000000-0000-0000-0000-00000000000a'), 'No pone notas a quien no está en el curso');
select teacher_update_grade_item((select id from t_item), 'Prueba 1: funciones', '2026-12-04');
select 'Evaluación renombrada: ' || ((teacher_gradebook('PROFE-2027')->'items'->0->>'title') = 'Prueba 1: funciones');
reset role;

-- ===== Otra profesora no toca el curso ajeno =====
select pg_temp.como('00000000-0000-0000-0000-00000000000e'); set role authenticated;
select pg_temp.falla($$select * from teacher_posts('PROFE-2027')$$, 'Otra profesora no ve los anuncios ajenos');
select pg_temp.falla($$select teacher_gradebook('PROFE-2027')$$, 'Otra profesora no ve las notas ajenas');
select pg_temp.falla(format('select teacher_set_grade(%L, %L, 4)', (select id from t_item), '00000000-0000-0000-0000-00000000000b'), 'Otra profesora no pone notas en curso ajeno');
select pg_temp.falla(format('select teacher_delete_material(%L)', (select id from t_file)), 'Otra profesora no borra material ajeno');
reset role;

-- ===== Lo que ve el estudiante =====
select pg_temp.como('00000000-0000-0000-0000-00000000000b'); set role authenticated;
select 'Beto ve 1 anuncio, 2 materiales y su nota 5,5: ' || (
  jsonb_array_length(my_course_space()->'posts') = 1 and jsonb_array_length(my_course_space()->'materials') = 2
  and (my_course_space()->'grades'->0->>'value')::numeric = 5.5);
select pg_temp.falla($$select * from teacher_materials('PROFE-2027')$$, 'Un estudiante no usa funciones de profesor');
select pg_temp.vacio($$select count(*) from grades$$, 'Nadie lee las notas directo');
reset role;
select pg_temp.como('00000000-0000-0000-0000-00000000000a'); set role authenticated;
select 'Ana, sin curso, no ve nada: ' || (my_course_space() is null);
reset role;

-- ===== Archivos en Storage =====
insert into storage.objects (bucket_id, name) values ('material', 'PROFE-2027/guia-1.pdf'), ('material', 'OTRO/secreto.pdf');
select pg_temp.como('00000000-0000-0000-0000-00000000000b'); set role authenticated;
select 'Beto ve solo el archivo de su curso: ' || (count(*) = 1) from storage.objects where bucket_id = 'material';
select pg_temp.falla($$insert into storage.objects (bucket_id, name) values ('material', 'PROFE-2027/trampa.pdf')$$, 'Un estudiante no sube archivos');
reset role;
select pg_temp.como('00000000-0000-0000-0000-00000000000f'); set role authenticated;
insert into storage.objects (bucket_id, name) values ('material', 'PROFE-2027/guia-2.pdf');
select 'El profesor sube a su curso: ' || (count(*) = 2) from storage.objects where bucket_id = 'material';
select pg_temp.falla($$insert into storage.objects (bucket_id, name) values ('material', 'OTRO/x.pdf')$$, 'El profesor no sube a un curso ajeno');
select 'Borrar material devuelve la ruta del archivo: ' || (teacher_delete_material((select id from t_file)) = 'PROFE-2027/guia-1.pdf');
select teacher_delete_post((select id from t_post));
select teacher_delete_grade_item((select id from t_item));
select 'Al borrar la evaluación se borran sus notas: ' || (jsonb_array_length(teacher_gradebook('PROFE-2027')->'grades') = 0);
reset role;
select pg_temp.como('00000000-0000-0000-0000-00000000000a'); set role authenticated;
select 'Ana (sin curso) no ve archivos: ' || (count(*) = 0) from storage.objects where bucket_id = 'material';
reset role;
select set_config('request.jwt.claims','',false); set role anon;
select pg_temp.falla($$select my_course_space()$$, 'Visitante no ve cursos');
reset role;
