\set QUIET on
\pset tuples_only on
\pset format unaligned
-- Planes y pases (se ejecuta después de 03_profesor_test.sql)
create or replace function pg_temp.como(uid text) returns void language plpgsql as $$
begin perform set_config('request.jwt.claims', json_build_object('sub',uid,'role','authenticated')::text, false); end $$;

select set_config('request.jwt.claims','',false); set role anon;
select 'Visitante ve los 3 planes: ' || (count(*) = 3) from plans;
select '1 mes cuesta $6.990: ' || (price_clp = 6990) from plans where code = '1m';
do $$ begin update plans set price_clp = 1 where code = '1m'; if found then raise exception 'cambió'; end if;
  raise notice 'Visitante no puede cambiar precios: true';
  exception when insufficient_privilege then raise notice 'Visitante no puede cambiar precios: true'; end $$;
reset role;

select pg_temp.como('00000000-0000-0000-0000-00000000000a'); set role authenticated;
do $$ begin update plans set price_clp = 1 where code = '1m'; if found then raise exception 'cambió'; end if;
  raise notice 'Estudiante no puede cambiar precios: true';
  exception when insufficient_privilege then raise notice 'Estudiante no puede cambiar precios: true'; end $$;
select 'Precio intacto: ' || (price_clp = 6990) from plans where code = '1m';
select 'Ana ve su pase vigente: ' || (plan = '2w' and ends_at > now()) from my_pass();
reset role;

select pg_temp.como('00000000-0000-0000-0000-00000000000b'); set role authenticated;
select 'Beto sin pase: my_pass vacío: ' || (count(*) = 0) from my_pass();
select 'Beto no ve el pase de Ana con my_pass: ' || (count(*) = 0) from my_pass();
reset role;

select 'Los códigos nuevos dan 20 %: ' || (column_default = '20') from information_schema.columns where table_name = 'course_codes' and column_name = 'discount_pct';
select 'Los códigos existentes pasaron a 20 %: ' || bool_and(discount_pct = 20) from course_codes;

insert into auth.users (id, email) values ('00000000-0000-0000-0000-0000000000d1','dani@x.cl');
select pg_temp.como('00000000-0000-0000-0000-0000000000d1'); set role authenticated;
select 'Unirse devuelve 20 %: ' || (discount_pct = 20) from join_course('PROFE-2027', 'Dani Ruiz');
select 'my_course trae el descuento: ' || (discount_pct = 20) from my_course();
reset role;
select set_config('request.jwt.claims','',false); set role anon;
do $$ begin perform * from my_pass(); raise exception 'no falló';
  exception when insufficient_privilege then raise notice 'Visitante no puede usar my_pass: true'; end $$;
reset role;
