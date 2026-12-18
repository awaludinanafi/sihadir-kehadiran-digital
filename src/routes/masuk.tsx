import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { FormField } from "@/components/auth/FormField";
import { PasswordField } from "@/components/auth/PasswordField";
import { PendingNotice } from "@/components/auth/PendingNotice";
import { Button } from "@/components/ui/button";
import { BACKEND_CONNECTED } from "@/lib/backend";
import { loginSchema, validate, type FieldErrors } from "@/lib/validation";

const TITLE = "Masuk — SIHADIR";
const DESCRIPTION = "Masuk ke SIHADIR untuk mengelola dan melihat kehadiran sekolah Anda.";

export const Route = createFileRoute("/masuk")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: LoginPage,
});

type LoginValues = { email: string; password: string };

function LoginPage() {
  const [values, setValues] = useState<LoginValues>({ email: "", password: "" });
  const [errors, setErrors] = useState<FieldErrors<LoginValues>>({});
  const [submitted, setSubmitted] = useState(false);

  const update = (key: keyof LoginValues, value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => {
      const next = { ...e };
      delete next[key];
      return next;
    });
    setSubmitted(false);
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validate(loginSchema, values);
    if (!result.ok) {
      setErrors(result.errors);
      setSubmitted(false);
      return;
    }
    setErrors({});
    // Autentikasi dijalankan di sini setelah backend terhubung.
    if (!BACKEND_CONNECTED) setSubmitted(true);
  };

  return (
    <AuthLayout
      title="Masuk ke SIHADIR"
      description="Gunakan email dan password akun sekolah Anda."
    >
      <form onSubmit={onSubmit} noValidate className="space-y-5">
        <FormField
          id="email"
          label="Email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="nama@sekolah.sch.id"
          maxLength={255}
          value={values.email}
          onChange={(e) => update("email", e.target.value)}
          error={errors.email}
        />
        <PasswordField
          id="password"
          value={values.password}
          onChange={(v) => update("password", v)}
          error={errors.password}
          autoComplete="current-password"
          labelAside={
            <Link
              to="/lupa-password"
              className="text-sm font-medium text-primary underline-offset-4 hover:underline"
            >
              Lupa password?
            </Link>
          }
        />
        <Button type="submit" size="lg" className="h-12 w-full rounded-full text-base">
          Masuk
        </Button>

        {submitted ? (
          <PendingNotice title="Autentikasi belum aktif">
            <p>
              Isian Anda sudah benar, tetapi SIHADIR belum terhubung ke backend sehingga belum ada
              akun yang dapat diperiksa. Tidak ada data yang dikirim atau disimpan.
            </p>
            <Link
              to="/dashboard"
              className="mt-2 inline-block font-semibold text-primary underline-offset-4 hover:underline"
            >
              Lihat rancangan dashboard
            </Link>
          </PendingNotice>
        ) : null}
      </form>

      <p className="mt-8 text-sm text-muted-foreground">
        Sekolah Anda belum terdaftar?{" "}
        <Link
          to="/daftar-sekolah"
          className="font-semibold text-primary underline-offset-4 hover:underline"
        >
          Daftar Sekolah
        </Link>
      </p>
    </AuthLayout>
  );
}
