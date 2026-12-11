\set QUIET on
\pset tuples_only on
\pset format unaligned
-- Colegios: licencia, carga por planilla, varios profesores por curso (después de 06_aula_test.sql)
create or replace function pg_temp.como(uid text) returns void language plpgsql as $$
begin perform set_config('request.jwt.claims', json_build_object('sub',uid,'role','authenticated')::text, false); end $$;
create or replace function pg_temp.falla(sql text, msg text) returns text language plpgsql as $$
begin execute sql; return 'NO FALLÓ: ' || msg;
exception when others then return msg || ': true'; end $$;
create or replace function pg_temp.vacio(sql text, msg text) returns text language plpgsql as $$
declare n bigint;
begin execute sql into n; return msg || ': ' || (n = 0);
exception when insufficient_privilege then return msg || ': true'; end $$;

-- Cuentas que ya existen: UTP, profesora de Matemática y un alumno.
insert into auth.users (id, email) values
 ('00000000-0000-0000-0000-000000000101', 'UTP@colegio.cl'),
 ('00000000-0000-0000-0000-000000000102', 'mate@colegio.cl'),
 ('00000000-0000-0000-0000-000000000104', 'alu1@colegio.cl'),
 ('00000000-0000-0000-0000-000000000109', 'utp@otro.cl');

-- ===== El equipo de Jitaku crea el colegio =====
select pg_temp.como('00000000-0000-0000-0000-00000000000f'); set role authenticated;
select pg_temp.falla($$select admin_create_school('Colegio X', 'Yo', 'yo@x.cl', 10, current_date + 30)$$, 'Un profesor no crea colegios');
reset role;
select pg_temp.como('00000000-0000-0000-0000-00000000000d'); set role authenticated;
create temp table t_school as select admin_create_school('  Colegio   Los Andes ', 'Paula UTP', ' utp@COLEGIO.cl ', 3, current_date + 30) as id;
select pg_temp.falla($$select admin_create_school('Colegio Y', 'Ana', 'no-es-correo', 10, null)$$, 'Correo de administración inválido rechazado');
create temp table t_other as select admin_create_school('Liceo Otro', 'Otro UTP', 'utp@otro.cl', 50, current_date + 30) as id;
select 'El equipo ve los colegios: ' || (count(*) = 2) from admin_schools();
reset role;
grant select on t_school, t_other to authenticated;
select 'La UTP queda vinculada y con cuenta de profesor: ' || (p.role = 'teacher' and p.display_name = 'Paula UTP')
  from public.profiles p where p.id = '00000000-0000-0000-0000-000000000101';

-- ===== La UTP carga la planilla =====
select pg_temp.como('00000000-0000-0000-0000-000000000101'); set role authenticated;
select 'claim_school_invites dice que administra el colegio: ' || (claim_school_invites() -> 0 ->> 'role' = 'admin');
select 'Ve su colegio: ' || ((my_school((select id from t_school)) ->> 'seats')::int = 3);
create temp table t_imp as select school_import((select id from t_school), '[
  {"name":"Marta Rojas","email":"MATE@colegio.cl","role":"Profesora","course":"4°A","subject":"Matemática"},
  {"name":"Luis Vera","email":"leng@colegio.cl","role":"profesor","course":"4°A","subject":"Lenguaje"},
  {"name":"Luis Vera","email":"leng@colegio.cl","role":"profesor","course":"4°B","subject":"Lenguaje"},
  {"name":"Camila Soto","email":"alu1@colegio.cl","role":"alumno","course":"4°A"},
  {"name":"Diego Paz","email":"alu2@colegio.cl","role":"","course":"4° b"},
  {"name":"Sin correo","email":"malo","role":"alumno","course":"4°A"},
  {"name":"Rol raro","email":"x@colegio.cl","role":"apoderado","course":"4°A"},
  {"name":"Sin curso","email":"y@colegio.cl","role":"alumno","course":""}
]'::jsonb) as r;
select 'Carga: 4 personas nuevas, 1 repetida y 2 cursos nuevos: ' || ((r ->> 'added')::int = 4 and (r ->> 'updated')::int = 1 and (r ->> 'courses_created')::int = 2) from t_imp;
select 'Carga: 3 errores con su fila: ' || (jsonb_array_length(r -> 'errors') = 3 and (r -> 'errors' -> 0 ->> 'row')::int = 6) from t_imp;
select 'El curso «4° b» se reconoce como 4°B (sin duplicar): ' || (count(*) = 2) from jsonb_array_elements(school_courses((select id from t_school)));
select 'Luis queda en 4°A y 4°B: ' || (subjects like '%4°A%' and subjects like '%4°B%') from school_people((select id from t_school)) where email = 'leng@colegio.cl';
select pg_temp.falla($$select school_import((select id from t_school), '[{"name":"Nuevo Uno","email":"n1@colegio.cl","role":"alumno","course":"4°A"},{"name":"Nuevo Dos","email":"n2@colegio.cl","role":"alumno","course":"4°A"}]'::jsonb)$$, 'Pasarse de los cupos de la licencia se rechaza');
select 'Volver a cargar a alguien lo actualiza: ' || ((school_import((select id from t_school), '[{"name":"Camila Soto Pérez","email":"alu1@colegio.cl","role":"alumno","course":"4°A"}]'::jsonb) ->> 'updated')::int = 1);
select pg_temp.falla($$select my_school((select id from t_other))$$, 'No administra otro colegio');
select pg_temp.falla($$select school_import((select id from t_other), '[]'::jsonb)$$, 'No carga personas en otro colegio');
select pg_temp.vacio($$select count(*) from schools$$, 'Nadie lee colegios directo');
select pg_temp.vacio($$select count(*) from school_members$$, 'Nadie lee personas del colegio directo');
select pg_temp.vacio($$select count(*) from course_teachers$$, 'Nadie lee profesores de cursos directo');
reset role;

create temp table t_codes as select label, code from course_codes where school_id = (select id from t_school);
grant select on t_codes to authenticated;
select 'Cursos de colegio sin dueño: ' || bool_and(teacher_id is null) from course_codes where school_id = (select id from t_school);
select 'Marta ya tenía cuenta: queda como profesora: ' || (role = 'teacher' and display_name = 'Marta Rojas') from profiles where id = '00000000-0000-0000-0000-000000000102';
select 'Camila ya tenía cuenta: queda en 4°A con su nombre: ' || (course_code = (select code from t_codes where label = '4°A') and display_name = 'Camila Soto Pérez') from profiles where id = '00000000-0000-0000-0000-000000000104';

-- ===== Alumna =====
select pg_temp.como('00000000-0000-0000-0000-000000000104'); set role authenticated;
select 'La licencia del colegio cuenta como pase: ' || (plan = 'school' and ends_at > now()) from my_pass();
select 'Puede descargar el libro: ' || can_download_books();
select 'Su curso muestra el colegio: ' || (school_name = 'Colegio Los Andes' and teacher_name is null) from my_course();
select pg_temp.falla($$select leave_course()$$, 'No puede salir del curso del colegio');
select pg_temp.falla($$select * from join_course('PROFE-2027', 'Camila')$$, 'No puede cambiarse a otro curso por su cuenta');
insert into progress (user_id, exam_key, data) values (auth.uid(), 'm1', '{"history":{}}');
reset role;
select pg_temp.como('00000000-0000-0000-0000-00000000000b'); set role authenticated;
select pg_temp.falla($$select * from join_course((select code from t_codes where label = '4°A'), 'Beto')$$, 'Nadie se une a un curso de colegio con el código');
reset role;

-- ===== Profesores del curso =====
select pg_temp.como('00000000-0000-0000-0000-000000000102'); set role authenticated;
select 'Marta ve 4°A con su asignatura y el colegio: ' || (count(*) = 1 and bool_and(subject = 'Matemática' and school_name = 'Colegio Los Andes' and not owner))
  from teacher_courses() where code = (select code from t_codes where label = '4°A');
select 'Marta ve a Camila: ' || (count(*) = 1) from teacher_students((select code from t_codes where label = '4°A'));
select 'Marta ve el progreso de Camila: ' || (count(*) = 1) from progress where user_id = '00000000-0000-0000-0000-000000000104';
create temp table t_mpost as select teacher_create_post((select code from t_codes where label = '4°A'), 'Guía de funciones', 'Para el lunes', false) as id;
create temp table t_mitem as select teacher_add_grade_item((select code from t_codes where label = '4°A'), 'Control 1', null) as id;
select teacher_set_grade((select id from t_mitem), '00000000-0000-0000-0000-000000000104', 6.2);
select pg_temp.falla($$select teacher_update_course((select code from t_codes where label = '4°A'), 'Mío', true)$$, 'Un profesor no renombra un curso del colegio');
select pg_temp.falla($$select teacher_remove_student('00000000-0000-0000-0000-000000000104')$$, 'Un profesor no saca alumnos del colegio');
select 'Marta no ve 4°B (no hace clases ahí): ' || (count(*) = 0) from teacher_courses() where code = (select code from t_codes where label = '4°B');
grant select on t_mpost, t_mitem to authenticated;
reset role;
select 'Luis aún no tiene cuenta: su asignación espera: ' || (count(*) = 2 and bool_and(teacher_id is null)) from course_teachers where email = 'leng@colegio.cl';

-- Luis crea su cuenta y entra
insert into auth.users (id, email) values ('00000000-0000-0000-0000-000000000103', 'leng@colegio.cl');
select pg_temp.como('00000000-0000-0000-0000-000000000103'); set role authenticated;
select 'Al entrar, Luis queda vinculado: ' || (claim_school_invites() -> 0 ->> 'role' = 'teacher');
select 'Luis ve sus 2 cursos: ' || (count(*) = 2) from teacher_courses();
select 'Luis no ve las notas de Marta: ' || (jsonb_array_length(teacher_gradebook((select code from t_codes where label = '4°A')) -> 'items') = 0);
select pg_temp.falla($$select teacher_set_grade((select id from t_mitem), '00000000-0000-0000-0000-000000000104', 1.0)$$, 'Luis no cambia una nota de Marta');
select pg_temp.falla($$select teacher_delete_post((select id from t_mpost))$$, 'Luis no borra el anuncio de Marta');
select 'Luis sí ve el anuncio de Marta: ' || (count(*) = 1) from teacher_posts((select code from t_codes where label = '4°A'));
reset role;
select 'Luis quedó como profesor: ' || (role = 'teacher') from profiles where id = '00000000-0000-0000-0000-000000000103';

-- La alumna ve la nota con su asignatura y quién publicó
select pg_temp.como('00000000-0000-0000-0000-000000000104'); set role authenticated;
select 'Camila ve su nota de Matemática: ' || (my_course_space() -> 'grades' -> 0 ->> 'subject' = 'Matemática' and (my_course_space() -> 'grades' -> 0 ->> 'value')::numeric = 6.2);
select 'Y el autor del anuncio: ' || (my_course_space() -> 'posts' -> 0 ->> 'author' = 'Marta Rojas');
reset role;

-- ===== La UTP administra =====
select pg_temp.como('00000000-0000-0000-0000-000000000101'); set role authenticated;
select 'La UTP ve el progreso de sus alumnos: ' || (count(*) = 1) from progress where user_id = '00000000-0000-0000-0000-000000000104';
select school_update_person((select id from t_school), 'alu1@colegio.cl', 'student', 'Camila Soto Pérez', (select code from t_codes where label = '4°B'));
select pg_temp.falla($$select school_delete_course((select code from t_codes where label = '4°B'))$$, 'No se borra un curso con alumnos');
create temp table t_elec as select school_create_course((select id from t_school), 'Electivo') as code;
select pg_temp.falla($$select school_create_course((select id from t_school), 'electivo')$$, 'No se repite el nombre de un curso');
select school_delete_course((select code from t_elec));
select school_set_teacher((select code from t_codes where label = '4°B'), 'mate@colegio.cl', 'Matemática', true);
select pg_temp.falla($$select school_set_teacher((select code from t_codes where label = '4°B'), 'alu2@colegio.cl', 'X', true)$$, 'Un alumno no se asigna como profesor');
select pg_temp.falla($$select school_remove_person((select id from t_school), 'utp@colegio.cl', 'admin')$$, 'No se quita a la única persona de administración');
reset role;
select 'Mover a Camila cambia su curso: ' || (course_code = (select code from t_codes where label = '4°B')) from profiles where id = '00000000-0000-0000-0000-000000000104';
select 'Curso vacío borrado: ' || (count(*) = 0) from course_codes where code = (select code from t_elec);
select pg_temp.como('00000000-0000-0000-0000-000000000102'); set role authenticated;
select 'Asignada a 4°B, Marta ve 2 cursos: ' || (count(*) = 2) from teacher_courses();
reset role;
select pg_temp.como('00000000-0000-0000-0000-000000000109'); set role authenticated;
select pg_temp.vacio($$select count(*) from progress where user_id = '00000000-0000-0000-0000-000000000104'$$, 'La UTP de otro colegio no ve el progreso');
select pg_temp.falla($$select school_set_teacher((select code from t_codes where label = '4°A'), 'mate@colegio.cl', 'X', true)$$, 'La UTP de otro colegio no asigna profesores aquí');
reset role;
select pg_temp.como('00000000-0000-0000-0000-00000000000f'); set role authenticated;
select pg_temp.vacio($$select count(*) from progress where user_id = '00000000-0000-0000-0000-000000000104'$$, 'Un profesor de fuera no ve el progreso');
reset role;

-- Quitar personas
select pg_temp.como('00000000-0000-0000-0000-000000000101'); set role authenticated;
select school_remove_person((select id from t_school), 'mate@colegio.cl', 'teacher');
select school_remove_person((select id from t_school), 'alu1@colegio.cl', 'student');
reset role;
select 'Marta, sin otro motivo, vuelve a ser estudiante: ' || (role = 'student') from profiles where id = '00000000-0000-0000-0000-000000000102';
select 'Sus asignaciones se borran: ' || (count(*) = 0) from course_teachers where email = 'mate@colegio.cl';
select 'Camila queda sin curso: ' || (course_code is null) from profiles where id = '00000000-0000-0000-0000-000000000104';
select pg_temp.como('00000000-0000-0000-0000-000000000104'); set role authenticated;
select 'Y sin la licencia del colegio: ' || (count(*) = 0) from my_pass();
reset role;

-- ===== Licencia vencida y colegio suspendido =====
insert into auth.users (id, email) values ('00000000-0000-0000-0000-000000000105', 'alu2@colegio.cl');
select pg_temp.como('00000000-0000-0000-0000-000000000105'); set role authenticated;
select 'Diego entra y queda en 4°B: ' || (claim_school_invites() -> 0 ->> 'role' = 'student');
select 'Diego tiene la licencia: ' || (count(*) = 1) from my_pass();
reset role;
update schools set license_until = current_date - 1 where id = (select id from t_school);
select pg_temp.como('00000000-0000-0000-0000-000000000105'); set role authenticated;
select 'Licencia vencida: sin pase: ' || (count(*) = 0) from my_pass();
reset role;
select pg_temp.como('00000000-0000-0000-0000-00000000000d'); set role authenticated;
select admin_update_school((select id from t_school), 'Colegio Los Andes', 3, current_date + 60, false);
reset role;
select 'Colegio suspendido: Luis deja de ser profesor: ' || (role = 'student') from profiles where id = '00000000-0000-0000-0000-000000000103';
select pg_temp.como('00000000-0000-0000-0000-000000000101'); set role authenticated;
select pg_temp.falla($$select my_school((select id from t_school))$$, 'Colegio suspendido: la UTP no administra');
reset role;
select pg_temp.como('00000000-0000-0000-0000-00000000000d'); set role authenticated;
select admin_update_school((select id from t_school), 'Colegio Los Andes', 3, current_date + 60, true);
reset role;
select 'Al reactivarlo, Luis vuelve a ser profesor: ' || (role = 'teacher') from profiles where id = '00000000-0000-0000-0000-000000000103';

-- ===== Avance del colegio =====
select pg_temp.como('00000000-0000-0000-0000-000000000101'); set role authenticated;
select 'La UTP lista a sus alumnos que entraron, con su curso: ' || (count(*) = 1 and bool_and(display_name = 'Diego Paz' and course_label = '4°B'))
  from school_students((select id from t_school));
select pg_temp.falla($$select * from school_students((select id from t_other))$$, 'No lista alumnos de otro colegio');
reset role;
select pg_temp.como('00000000-0000-0000-0000-000000000103'); set role authenticated;
select pg_temp.falla($$select * from school_students((select id from t_school))$$, 'Un profesor no usa la lista del colegio');
reset role;
