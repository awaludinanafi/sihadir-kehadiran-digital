import { describe, expect, it } from "vitest";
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

describe("pesan kesalahan masuk", () => {
  it("tidak membocorkan pesan mentah", () => {
    expect(authErrorMessage({ message: "Invalid login credentials" })).toBe("Email atau password salah.");
    expect(authErrorMessage({ message: "something odd" })).toBe("Terjadi kendala. Silakan coba lagi.");
  });
});
