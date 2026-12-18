import { z } from "zod";

export const emailField = z
  .string()
  .trim()
  .min(1, "Email wajib diisi")
  .max(255, "Email terlalu panjang")
  .email("Format email tidak valid");

export const loginSchema = z.object({
  email: emailField,
  password: z
    .string()
    .min(1, "Password wajib diisi")
    .min(8, "Password minimal 8 karakter")
    .max(72, "Password maksimal 72 karakter"),
});

export const forgotPasswordSchema = z.object({ email: emailField });

export const SCHOOL_LEVELS = ["SD / MI", "SMP / MTs", "SMA / MA", "SMK / MAK", "Lainnya"] as const;

export const registerSchoolSchema = z.object({
  schoolName: z
    .string()
    .trim()
    .min(3, "Nama sekolah minimal 3 karakter")
    .max(120, "Nama sekolah maksimal 120 karakter"),
  level: z.string().refine((v) => (SCHOOL_LEVELS as readonly string[]).includes(v), {
    message: "Pilih jenjang sekolah",
  }),
  npsn: z
    .string()
    .trim()
    .refine((v) => v === "" || /^\d{8}$/.test(v), { message: "NPSN terdiri dari 8 angka" }),
  adminName: z
    .string()
    .trim()
    .min(3, "Nama penanggung jawab minimal 3 karakter")
    .max(100, "Nama maksimal 100 karakter"),
  email: emailField,
  password: z
    .string()
    .min(8, "Password minimal 8 karakter")
    .max(72, "Password maksimal 72 karakter"),
});

export type FieldErrors<T> = Partial<Record<keyof T, string>>;

/** Mengambil pesan kesalahan pertama untuk tiap kolom. */
export function validate<T extends Record<string, unknown>>(
  schema: z.ZodType<T>,
  values: unknown,
): { ok: true; data: T } | { ok: false; errors: FieldErrors<T> } {
  const result = schema.safeParse(values);
  if (result.success) return { ok: true, data: result.data };
  const errors: FieldErrors<T> = {};
  for (const issue of result.error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !(key in errors)) {
      errors[key as keyof T] = issue.message;
    }
  }
  return { ok: false, errors };
}
