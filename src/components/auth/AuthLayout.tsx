import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { StarDivider, StarPattern } from "@/components/brand/Ornament";

export function AuthLayout({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <div className="grid min-h-screen bg-background lg:grid-cols-[0.9fr_1.1fr]">
      <aside className="bg-emerald-gradient relative hidden overflow-hidden lg:flex lg:flex-col lg:justify-between lg:p-12">
        <StarPattern className="text-gold/15" />
        <Link to="/" className="relative w-fit" aria-label="SIHADIR — beranda">
          <Logo tone="inverse" showTagline />
        </Link>
        <div className="relative">
          <StarDivider />
          <p className="mt-6 max-w-md font-display text-4xl font-semibold leading-tight text-primary-foreground">
            Disiplin hadir, tertib mencatat.
          </p>
          <p className="mt-4 max-w-sm text-base leading-relaxed text-primary-foreground/75">
            Sistem Informasi Kehadiran Sekolah dan Madrasah — absensi digital untuk banyak sekolah
            dalam satu platform.
          </p>
        </div>
        <p className="relative text-xs text-primary-foreground/60">
          © {new Date().getFullYear()} SIHADIR
        </p>
      </aside>

      <main className="flex flex-col px-4 py-8 sm:px-8 lg:px-16">
        <div className="flex items-center justify-between">
          <Link to="/" className="lg:invisible" aria-label="SIHADIR — beranda">
            <Logo />
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="size-4" /> Beranda
          </Link>
        </div>
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-10">
          <h1 className="font-display text-3xl font-semibold text-primary-deep sm:text-4xl">
            {title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">{description}</p>
          <div className="mt-8">{children}</div>
        </div>
      </main>
    </div>
  );
}
