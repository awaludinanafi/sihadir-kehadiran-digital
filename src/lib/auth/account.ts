import { getSupabase } from "@/integrations/supabase/client";
import type { RoleId } from "@/lib/roles";

export type DbRole = "super_admin" | "admin_sekolah" | "guru" | "siswa";

const ROLE_MAP: Record<DbRole, RoleId> = {
  super_admin: "super-admin",
  admin_sekolah: "admin-sekolah",
  guru: "guru",
  siswa: "siswa",
};

/** Urutan prioritas bila satu akun memiliki lebih dari satu peran. */
const ROLE_PRIORITY: DbRole[] = ["super_admin", "admin_sekolah", "guru", "siswa"];

export function pickRole(dbRoles: readonly string[]): RoleId | null {
  for (const role of ROLE_PRIORITY) {
    if (dbRoles.includes(role)) return ROLE_MAP[role];
  }
  return null;
}

export interface Account {
  userId: string;
  email: string;
  fullName: string;
  schoolId: string | null;
  schoolName: string | null;
  role: RoleId | null;
}

interface ProfileRow {
  full_name: string | null;
  school_id: string | null;
  schools: { name: string | null } | { name: string | null }[] | null;
}

/** Akun yang sedang masuk beserta perannya, atau `null` bila belum masuk. */
export async function loadAccount(): Promise<Account | null> {
  const supabase = getSupabase();
  const { data: userData, error: userError } = await supabase.auth.getUser();
  if (userError || !userData.user) return null;
  const user = userData.user;

  const [profileRes, rolesRes] = await Promise.all([
    supabase.from("profiles").select("full_name, school_id, schools(name)").eq("id", user.id).maybeSingle(),
    supabase.from("user_roles").select("role").eq("user_id", user.id),
  ]);

  const profile = (profileRes.data ?? null) as ProfileRow | null;
  const school = Array.isArray(profile?.schools) ? profile.schools[0] : profile?.schools;
  const roles = ((rolesRes.data ?? []) as { role: string }[]).map((r) => r.role);

  return {
    userId: user.id,
    email: user.email ?? "",
    fullName: profile?.full_name ?? "",
    schoolId: profile?.school_id ?? null,
    schoolName: school?.name ?? null,
    role: pickRole(roles),
  };
}

/** Pesan kesalahan autentikasi dalam bahasa Indonesia. */
export function authErrorMessage(error: { message?: string; status?: number } | null): string {
  const message = (error?.message ?? "").toLowerCase();
  if (message.includes("invalid login credentials")) return "Email atau password salah.";
  if (message.includes("email not confirmed"))
    return "Email belum dikonfirmasi. Periksa kotak masuk Anda lalu klik tautan konfirmasi.";
  if (message.includes("already registered") || message.includes("already been registered"))
    return "Email ini sudah terdaftar. Silakan masuk.";
  if (error?.status === 429 || message.includes("rate limit"))
    return "Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi.";
  if (message.includes("failed to fetch") || message.includes("network"))
    return "Tidak dapat menghubungi server. Periksa sambungan internet atau alamat proyek Supabase.";
  if (message.includes("should be different")) return "Password baru harus berbeda dari password lama.";
  if (message.includes("signups not allowed") || message.includes("signup is disabled"))
    return "Pendaftaran akun sedang dinonaktifkan di proyek Supabase.";
  return "Terjadi kendala. Silakan coba lagi.";
}
