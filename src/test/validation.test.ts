import { describe, expect, it } from "vitest";
import { loginSchema, registerSchoolSchema, validate } from "@/lib/validation";

describe("validasi login", () => {
  it("menolak email kosong dan password pendek", () => {
    const r = validate(loginSchema, { email: "", password: "123" });
    expect(r.ok).toBe(false);
    if (!r.ok) {
      expect(r.errors.email).toBe("Email wajib diisi");
      expect(r.errors.password).toBe("Password minimal 8 karakter");
    }
  });
  it("menolak format email salah", () => {
    const r = validate(loginSchema, { email: "bukan-email", password: "rahasia123" });
    expect(r.ok).toBe(false);
  });
  it("menerima input yang benar", () => {
    const r = validate(loginSchema, { email: " admin@sekolah.sch.id ", password: "rahasia123" });
    expect(r.ok).toBe(true);
  });
});

describe("validasi daftar sekolah", () => {
  const base = {
    schoolName: "Madrasah Contoh",
    level: "SMP / MTs",
    npsn: "",
    adminName: "Nama Admin",
    email: "admin@sekolah.sch.id",
    password: "rahasia123",
  };
  it("NPSN boleh kosong tetapi harus 8 angka bila diisi", () => {
    expect(validate(registerSchoolSchema, base).ok).toBe(true);
    expect(validate(registerSchoolSchema, { ...base, npsn: "1234" }).ok).toBe(false);
    expect(validate(registerSchoolSchema, { ...base, npsn: "12345678" }).ok).toBe(true);
  });
  it("jenjang wajib dipilih", () => {
    expect(validate(registerSchoolSchema, { ...base, level: "" }).ok).toBe(false);
  });
});
