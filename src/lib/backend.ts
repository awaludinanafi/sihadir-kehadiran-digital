import { isSupabaseConfigured } from "@/integrations/supabase/config";

/**
 * Status koneksi backend SIHADIR. Bernilai `true` setelah alamat dan kunci
 * proyek Supabase diisi di `src/integrations/supabase/config.ts`.
 * Selama `false`, layar menampilkan "data belum tersedia" dan formulir
 * memberi tahu bahwa fiturnya belum aktif.
 */
export const BACKEND_CONNECTED = isSupabaseConfigured;

export const BACKEND_PENDING_MESSAGE =
  "Proyek Supabase belum disambungkan. Data akan tampil di sini setelah alamat dan kunci proyek diisi.";
