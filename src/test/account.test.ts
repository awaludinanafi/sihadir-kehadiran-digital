import { describe, expect, it } from "vitest";
import { isValidSupabaseConfig } from "@/integrations/supabase/config";
import { authErrorMessage, pickRole } from "@/lib/auth/account";

describe("peran akun", () => {
  it("memetakan peran database ke dashboard", () => {
    expect(pickRole(["admin_sekolah"])).toBe("admin-sekolah");
    expect(pickRole(["guru"])).toBe("guru");
    expect(pickRole(["siswa"])).toBe("siswa");
  });
  it("memilih peran tertinggi dan menolak peran tak dikenal", () => {
    expect(pickRole(["siswa", "super_admin"])).toBe("super-admin");
    expect(pickRole([])).toBeNull();
    expect(pickRole(["pemilik"])).toBeNull();
  });
});

describe("sambungan Supabase", () => {
  it("dianggap belum tersambung bila alamat atau kunci kosong", () => {
    expect(isValidSupabaseConfig("", "")).toBe(false);
    expect(isValidSupabaseConfig("https://abc.supabase.co", "")).toBe(false);
    expect(isValidSupabaseConfig("http://abc.supabase.co", "x".repeat(40))).toBe(false);
    expect(isValidSupabaseConfig("https://abc.supabase.co/", "x".repeat(40))).toBe(true);
  });
});

describe("pesan kesalahan masuk", () => {
  it("tidak membocorkan pesan mentah", () => {
    expect(authErrorMessage({ message: "Invalid login credentials" })).toBe("Email atau password salah.");
    expect(authErrorMessage({ message: "something odd" })).toBe("Terjadi kendala. Silakan coba lagi.");
  });
});
