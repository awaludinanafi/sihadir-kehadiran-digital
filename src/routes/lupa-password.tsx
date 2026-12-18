import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { FormField } from "@/components/auth/FormField";
import { PendingNotice } from "@/components/auth/PendingNotice";
import { Button } from "@/components/ui/button";
import { BACKEND_CONNECTED } from "@/lib/backend";
import { forgotPasswordSchema, validate } from "@/lib/validation";

const TITLE = "Lupa Password — SIHADIR";
const DESCRIPTION = "Minta tautan untuk mengatur ulang password akun SIHADIR Anda.";

export const Route = createFileRoute("/lupa-password")({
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
  component: ForgotPasswordPage,
});

function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | undefined>();
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validate(forgotPasswordSchema, { email });
    if (!result.ok) {
      setError(result.errors.email);
      setSubmitted(false);
      return;
    }
    setError(undefined);
    // Pengiriman tautan atur ulang dijalankan di sini setelah backend terhubung.
    if (!BACKEND_CONNECTED) setSubmitted(true);
  };

  return (
    <AuthLayout
      title="Lupa password"
      description="Masukkan email akun Anda untuk menerima tautan atur ulang password."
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
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError(undefined);
            setSubmitted(false);
          }}
          error={error}
        />
        <Button type="submit" size="lg" className="h-12 w-full rounded-full text-base">
          Kirim tautan atur ulang
        </Button>
        {submitted ? (
          <PendingNotice title="Atur ulang password belum aktif">
            <p>
              SIHADIR belum terhubung ke backend, sehingga tidak ada email yang dikirim. Fitur ini
              akan berfungsi setelah autentikasi diaktifkan.
            </p>
          </PendingNotice>
        ) : null}
      </form>
      <p className="mt-8 text-sm text-muted-foreground">
        Sudah ingat password Anda?{" "}
        <Link to="/masuk" className="font-semibold text-primary underline-offset-4 hover:underline">
          Kembali ke halaman masuk
        </Link>
      </p>
    </AuthLayout>
  );
}
