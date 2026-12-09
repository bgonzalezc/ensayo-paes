"use strict";

/* Configuración pública de Jitaku.
   supabaseUrl y supabaseAnonKey se copian desde Supabase → Project Settings → API
   (en la versión nueva de Supabase, la "publishable key" cumple el papel de la anon key).
   Esta clave es pública por diseño: la seguridad la dan las reglas RLS de
   supabase/schema.sql. NUNCA pongas aquí la "secret key" ni la "service_role key".
   Mientras estén vacías, la app funciona sin cuentas, igual que antes. */
const JITAKU_CONFIG = {
  supabaseUrl: "https://fumzkmezabarrxaieaid.supabase.co",
  supabaseAnonKey: "sb_publishable_UHMzTHRPXMsM7QWXbgaChw_KxOXT9s4"
};
