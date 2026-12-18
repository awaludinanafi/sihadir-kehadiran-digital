import { Link } from "@tanstack/react-router";
import { ArrowRight, FileText, Stethoscope, UserCheck, UserX } from "lucide-react";
import { StarPattern } from "@/components/brand/Ornament";
import { Button } from "@/components/ui/button";

const STATUSES = [
  { label: "Hadir", icon: UserCheck, className: "bg-primary/10 text-primary" },
  { label: "Izin", icon: FileText, className: "bg-accent text-accent-foreground" },
  { label: "Sakit", icon: Stethoscope, className: "bg-info/10 text-info" },
  { label: "Alpa", icon: UserX, className: "bg-destructive/10 text-destructive" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <StarPattern className="text-gold/25 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-gold/60 bg-accent/60 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-accent-foreground">
            Absensi digital multi-sekolah
          </p>
          <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.1] text-primary-deep sm:text-5xl lg:text-6xl">
            SIHADIR
            <span className="mt-3 block text-2xl font-medium leading-snug text-foreground sm:text-3xl">
              Sistem Informasi Kehadiran Sekolah dan Madrasah
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Satu platform untuk mencatat, memantau, dan merekap kehadiran siswa. Dirancang agar
            banyak sekolah dan madrasah dapat mengelola absensi dengan tertib, cepat, dan amanah.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="h-12 rounded-full px-7 text-base shadow-soft">
              <Link to="/daftar-sekolah">
                Daftar Sekolah <ArrowRight />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 rounded-full border-primary/30 px-7 text-base text-primary-deep"
            >
              <Link to="/masuk">Masuk</Link>
            </Button>
          </div>
        </div>

        {/* Ilustrasi berbentuk lengkung mihrab */}
        <div className="relative mx-auto w-full max-w-sm lg:max-w-md">
          <div className="bg-emerald-gradient relative overflow-hidden rounded-t-[999px] rounded-b-3xl px-7 pb-8 pt-24 shadow-soft sm:px-9 sm:pt-28">
            <StarPattern className="text-gold/20" />
            <div className="absolute inset-3 rounded-t-[999px] rounded-b-2xl border border-gold/40" />
            <div className="relative rounded-2xl bg-card p-5 shadow-soft">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                Keterangan kehadiran
              </p>
              <ul className="mt-4 grid grid-cols-2 gap-3">
                {STATUSES.map(({ label, icon: Icon, className }) => (
                  <li
                    key={label}
                    className="flex items-center gap-2.5 rounded-xl border border-border bg-background px-3 py-2.5"
                  >
                    <span className={`grid size-8 shrink-0 place-items-center rounded-lg ${className}`}>
                      <Icon className="size-4" />
                    </span>
                    <span className="text-sm font-semibold text-foreground">{label}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-muted-foreground">
                Ilustrasi — empat keterangan yang dicatat pada setiap absensi.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
