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
    return "Tidak dapat menghubungi server. Periksa sambungan internet Anda.";
  if (message.includes("should be different")) return "Password baru harus berbeda dari password lama.";
  if (message.includes("signups not allowed") || message.includes("signup is disabled"))
    return "Pendaftaran akun sedang dinonaktifkan.";
  return "Terjadi kendala. Silakan coba lagi.";
}
