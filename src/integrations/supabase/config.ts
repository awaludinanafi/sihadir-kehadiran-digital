/**
 * Sambungan ke proyek Supabase milik sendiri.
 *
 * Isi dua nilai di bawah dari Supabase Dashboard → Project Settings → API:
 *  - Project URL            → SUPABASE_URL
 *  - Publishable / anon key → SUPABASE_PUBLISHABLE_KEY
 *
 * Kedua nilai ini memang boleh berada di kode aplikasi (bukan rahasia).
 * JANGAN PERNAH menaruh service_role key atau password database di sini.
 * Bisa juga diisi lewat variabel VITE_SUPABASE_URL dan VITE_SUPABASE_PUBLISHABLE_KEY.
 */
const FALLBACK_URL = "";
const FALLBACK_PUBLISHABLE_KEY = "";

function clean(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export const SUPABASE_URL = clean(import.meta.env["VITE_SUPABASE_URL"]) || FALLBACK_URL;
export const SUPABASE_PUBLISHABLE_KEY =
  clean(import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"]) || FALLBACK_PUBLISHABLE_KEY;

export function isValidSupabaseConfig(url: string, key: string): boolean {
  return /^https:\/\/[a-z0-9.-]+$/i.test(url.replace(/\/+$/, "")) && key.length >= 20;
}

export const isSupabaseConfigured = isValidSupabaseConfig(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
