import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { FormField, fieldInputClass } from "@/components/auth/FormField";
import { PasswordField } from "@/components/auth/PasswordField";
import { PendingNotice } from "@/components/auth/PendingNotice";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { BACKEND_CONNECTED } from "@/lib/backend";
import { cn } from "@/lib/utils";
import {
  registerSchoolSchema,
  SCHOOL_LEVELS,
  validate,
  type FieldErrors,
} from "@/lib/validation";

const TITLE = "Daftar Sekolah — SIHADIR";
const DESCRIPTION = "Daftarkan sekolah atau madrasah Anda untuk menggunakan SIHADIR.";

export const Route = createFileRoute("/daftar-sekolah")({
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
  component: RegisterSchoolPage,
});

type Values = {
  schoolName: string;
  level: string;
  npsn: string;
  adminName: string;
  email: string;
  password: string;
};

const EMPTY: Values = {
  schoolName: "",
  level: "",
  npsn: "",
  adminName: "",
  email: "",
  password: "",
};

function RegisterSchoolPage() {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<FieldErrors<Values>>({});
  const [submitted, setSubmitted] = useState(false);

  const update = (key: keyof Values, value: string) => {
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
    const result = validate(registerSchoolSchema, values);
    if (!result.ok) {
      setErrors(result.errors);
      setSubmitted(false);
      return;
    }
    setErrors({});
    // Pendaftaran sekolah disimpan di sini setelah backend terhubung.
    if (!BACKEND_CONNECTED) setSubmitted(true);
  };

  return (
    <AuthLayout
      title="Daftar Sekolah"
      description="Lengkapi data sekolah atau madrasah beserta akun admin yang akan mengelolanya."
    >
      <form onSubmit={onSubmit} noValidate className="space-y-5">
        <FormField
          id="schoolName"
          label="Nama sekolah / madrasah"
          autoComplete="organization"
          maxLength={120}
          value={values.schoolName}
          onChange={(e) => update("schoolName", e.target.value)}
          error={errors.schoolName}
        />
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="level" className="text-sm font-semibold text-foreground">
              Jenjang
            </Label>
            <select
              id="level"
              value={values.level}
              onChange={(e) => update("level", e.target.value)}
              aria-invalid={errors.level ? true : undefined}
              aria-describedby={errors.level ? "level-error" : undefined}
              className={cn(
                fieldInputClass,
                "w-full border border-input px-3 shadow-xs focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring",
                errors.level ? "border-destructive" : undefined,
              )}
            >
              <option value="">Pilih jenjang</option>
              {SCHOOL_LEVELS.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select>
            {errors.level ? (
              <p id="level-error" role="alert" className="text-sm font-medium text-destructive">
                {errors.level}
              </p>
            ) : null}
          </div>
          <FormField
            id="npsn"
            label="NPSN"
            inputMode="numeric"
            maxLength={8}
            hint="Opsional, 8 angka."
            value={values.npsn}
            onChange={(e) => update("npsn", e.target.value)}
            error={errors.npsn}
          />
        </div>
        <FormField
          id="adminName"
          label="Nama penanggung jawab"
          autoComplete="name"
          maxLength={100}
          value={values.adminName}
          onChange={(e) => update("adminName", e.target.value)}
          error={errors.adminName}
        />
        <FormField
          id="email"
          label="Email admin"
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
          autoComplete="new-password"
        />
        <Button type="submit" size="lg" className="h-12 w-full rounded-full text-base">
          Daftarkan Sekolah
        </Button>
        {submitted ? (
          <PendingNotice title="Pendaftaran belum dibuka">
            <p>
              Isian Anda sudah lengkap, tetapi SIHADIR belum terhubung ke backend. Data sekolah
              ini belum disimpan dan akun belum dibuat.
            </p>
          </PendingNotice>
        ) : null}
      </form>
      <p className="mt-8 text-sm text-muted-foreground">
        Sekolah sudah terdaftar?{" "}
        <Link to="/masuk" className="font-semibold text-primary underline-offset-4 hover:underline">
          Masuk
        </Link>
      </p>
    </AuthLayout>
  );
}
