\set QUIET on
\pset tuples_only on
\pset format unaligned
-- Usuarios
insert into auth.users (id, email) values
 ('00000000-0000-0000-0000-00000000000a','ana@x.cl'),
 ('00000000-0000-0000-0000-00000000000b','beto@x.cl'),
 ('00000000-0000-0000-0000-00000000000f','profe@x.cl');
select 'perfiles creados automáticamente: ' || (count(*) = 3) from profiles;
-- El dueño (como administrador) hace profesor a F y crea su código
update profiles set role='teacher' where id='00000000-0000-0000-0000-00000000000f';
insert into course_codes (code, teacher_id) values ('PROFE-2027','00000000-0000-0000-0000-00000000000f');

create function pg_temp.como(uid text) returns void language plpgsql as $$
begin perform set_config('request.jwt.claims', json_build_object('sub',uid,'role','authenticated')::text, false); end $$;

-- ===== Ana =====
select pg_temp.como('00000000-0000-0000-0000-00000000000a');
set role authenticated;
select 'Ana ve solo su perfil: ' || (count(*) = 1) from profiles;
update profiles set role='teacher' where id=auth.uid();
select 'Ana no puede hacerse profesora: ' || (role = 'student') from profiles where id=auth.uid();
update profiles set course_code='PROFE-2027' where id=auth.uid();
select 'Ana no puede ponerse un código sin canjearlo: ' || (course_code is null) from profiles where id=auth.uid();
update profiles set display_name='Ana P.' where id=auth.uid();
select 'Ana sí puede cambiar su nombre: ' || (display_name = 'Ana P.') from profiles where id=auth.uid();
select 'Ana no puede listar códigos: ' || (count(*) = 0) from course_codes;
select 'Canjear código en minúsculas da 20 %: ' || (redeem_course_code(' profe-2027 ') = 20);
select 'Código guardado en su perfil: ' || (course_code = 'PROFE-2027') from profiles where id=auth.uid();
do $$ begin perform redeem_course_code('NOEXISTE'); raise exception 'no falló';
  exception when others then if sqlerrm like 'El código no existe%' then raise notice 'Código inválido rechazado: true'; else raise; end if; end $$;
insert into progress (user_id, exam_key, data) values (auth.uid(), 'm1', '{"history":{}}');
select 'Ana guarda su progreso: ' || (count(*) = 1) from progress;
do $$ begin insert into progress (user_id, exam_key, data) values ('00000000-0000-0000-0000-00000000000b','m1','{}'); raise exception 'no falló';
  exception when insufficient_privilege then raise notice 'Ana no puede escribir progreso de Beto: true'; end $$;
do $$ begin insert into passes (user_id, plan, ends_at, price_clp) values (auth.uid(),'6m', now()+interval '180 days', 0); raise exception 'no falló';
  exception when insufficient_privilege then raise notice 'Ana no puede regalarse un pase: true'; end $$;
select 'Ana sin pase vigente: ' || (not has_active_pass());
select 'Ana sin pase no puede descargar libros: ' || (not can_download_books());
select 'Ana sin pase no ve el PDF: ' || (count(*) = 0) from storage.objects;
reset role;

-- ===== El libro en PDF, guardado en el espacio privado «libros» =====
insert into storage.objects (bucket_id, name) values ('libros', 'm1/Libro-M1-Benjamin-Gonzalez.pdf');
select 'El espacio «libros» es privado: ' || (not public) from storage.buckets where id = 'libros';

-- ===== El servidor de pagos registra un pase de Ana =====
insert into passes (user_id, plan, ends_at, price_clp, discount_pct, payment_ref)
values ('00000000-0000-0000-0000-00000000000a','2w', now()+interval '14 days', 2793, 30, 'mp-123');

select pg_temp.como('00000000-0000-0000-0000-00000000000a'); set role authenticated;
select 'Ana con pase vigente tras pagar: ' || has_active_pass();
select 'Ana ve su pase: ' || (count(*) = 1) from passes;
select 'Ana con pase puede descargar libros: ' || can_download_books();
select 'Ana con pase ve el PDF: ' || (count(*) = 1) from storage.objects where bucket_id = 'libros';
reset role;

-- ===== Beto =====
select pg_temp.como('00000000-0000-0000-0000-00000000000b'); set role authenticated;
select 'Beto no ve el progreso de Ana: ' || (count(*) = 0) from progress;
select 'Beto no ve el pase de Ana: ' || (count(*) = 0) from passes;
select 'Beto sin pase no ve el PDF: ' || (count(*) = 0) from storage.objects;
select 'Beto no ve el perfil de Ana: ' || (count(*) = 1) from profiles;
update progress set data='{}' where user_id='00000000-0000-0000-0000-00000000000a';
reset role;
select 'Beto no pudo modificar el progreso de Ana: ' || (data ? 'history') from progress where user_id='00000000-0000-0000-0000-00000000000a';
insert into progress values ('00000000-0000-0000-0000-00000000000b','m1','{"b":1}', now());

-- ===== Profesor =====
select pg_temp.como('00000000-0000-0000-0000-00000000000f'); set role authenticated;
select 'Profesor ve el progreso de Ana (usó su código): ' || (count(*) = 1) from progress where user_id='00000000-0000-0000-0000-00000000000a';
select 'Profesor no ve a Beto (sin código): ' || (count(*) = 0) from progress where user_id='00000000-0000-0000-0000-00000000000b';
select 'Profesor ve su código: ' || (count(*) = 1) from course_codes;
select 'Profesor puede descargar libros: ' || can_download_books();
update progress set data='{}' where user_id='00000000-0000-0000-0000-00000000000a';
reset role;
select 'Profesor no puede modificar el progreso de Ana: ' || (data ? 'history') from progress where user_id='00000000-0000-0000-0000-00000000000a';

-- ===== Visitante sin sesión =====
select set_config('request.jwt.claims','',false); set role anon;
select 'Visitante no ve nada: ' || ((select count(*) from progress)+(select count(*) from profiles)+(select count(*) from passes) = 0);
select 'Visitante no ve el PDF: ' || (count(*) = 0) from storage.objects;
reset role;
