# Pruebas de seguridad del esquema

Simulan Supabase en un Postgres local y comprueban que cada usuario solo ve lo suyo.
Cada línea del resultado debe terminar en `true`.

```
createdb jitaku_test
psql -d jitaku_test -f supabase/tests/00_supabase_stub.sql
psql -d jitaku_test -f supabase/schema.sql
psql -d jitaku_test -f supabase/tests/01_grants.sql
psql -d jitaku_test -v ON_ERROR_STOP=1 -f supabase/tests/02_rls_test.sql
psql -d jitaku_test -v ON_ERROR_STOP=1 -f supabase/tests/03_profesor_test.sql
psql -d jitaku_test -v ON_ERROR_STOP=1 -f supabase/tests/04_planes_test.sql
psql -d jitaku_test -v ON_ERROR_STOP=1 -f supabase/tests/05_tareas_test.sql
psql -d jitaku_test -v ON_ERROR_STOP=1 -f supabase/tests/06_aula_test.sql
psql -d jitaku_test -v ON_ERROR_STOP=1 -f supabase/tests/07_colegios_test.sql
```
