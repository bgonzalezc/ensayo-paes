"use strict";

/* Configuración pública de Jitaku.
   supabaseUrl y supabaseAnonKey se copian desde Supabase → Project Settings → API.
   La "anon key" es pública por diseño: la seguridad la dan las reglas RLS de
   supabase/schema.sql. NUNCA pongas aquí la "service_role key".
   Mientras estén vacías, la app funciona sin cuentas, igual que antes. */
const JITAKU_CONFIG = {
  supabaseUrl: "",
  supabaseAnonKey: ""
};
