import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { isSupabaseConfigured, SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from "./config";

const client: SupabaseClient | null = isSupabaseConfigured
  ? createClient(SUPABASE_URL.replace(/\/+$/, ""), SUPABASE_PUBLISHABLE_KEY, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
    })
  : null;

/** Klien Supabase, atau `null` selama proyek belum disambungkan. */
export const supabase = client;

/** Dipakai di kode yang hanya berjalan setelah sambungan tersedia. */
export function getSupabase(): SupabaseClient {
  if (!client) throw new Error("Supabase belum disambungkan.");
  return client;
}
