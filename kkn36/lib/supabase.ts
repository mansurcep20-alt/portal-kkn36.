import { createClient } from "@supabase/supabase-js";

export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";
export const isConfigured = Boolean(SUPABASE_URL && SUPABASE_KEY);

/** Klien tanpa sesi untuk halaman publik (tunduk pada RLS "public_read"). */
export const publicClient = () =>
  isConfigured
    ? createClient(SUPABASE_URL, SUPABASE_KEY, {
        auth: { persistSession: false },
        global: { fetch: (input, init) => fetch(input, { ...init, cache: "no-store" }) },
      })
    : null;
