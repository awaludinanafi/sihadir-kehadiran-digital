import { Link } from "@tanstack/react-router";
import { Logo } from "@/components/brand/Logo";
import { StarPattern } from "@/components/brand/Ornament";

const linkClass =
  "text-sm text-primary-foreground/75 transition-colors hover:text-gold";

export function SiteFooter() {
  return (
    <footer className="relative mt-20 overflow-hidden bg-primary-deep text-primary-foreground">
      <StarPattern className="text-gold/10" />
      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo tone="inverse" showTagline />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-primary-foreground/75">
              Sistem Informasi Kehadiran Sekolah dan Madrasah. Aplikasi absensi digital untuk
              banyak sekolah dalam satu platform.
            </p>
          </div>
          <nav aria-label="Jelajahi">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              Jelajahi
            </h2>
            <ul className="mt-4 space-y-3">
              <li>
                <a href="#fitur" className={linkClass}>
                  Fitur Unggulan
                </a>
              </li>
              <li>
                <a href="#manfaat" className={linkClass}>
                  Manfaat Aplikasi
                </a>
              </li>
              <li>
                <a href="#peran" className={linkClass}>
                  Peran Pengguna
                </a>
              </li>
            </ul>
          </nav>
          <nav aria-label="Akses">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">Akses</h2>
            <ul className="mt-4 space-y-3">
              <li>
                <Link to="/masuk" className={linkClass}>
                  Masuk
                </Link>
              </li>
              <li>
                <Link to="/daftar-sekolah" className={linkClass}>
                  Daftar Sekolah
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className={linkClass}>
                  Rancangan Dashboard
                </Link>
              </li>
            </ul>
          </nav>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-primary-foreground/15 pt-6 text-xs text-primary-foreground/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} SIHADIR. Hak cipta dilindungi.</p>
          <p>Sistem Informasi Kehadiran Sekolah dan Madrasah</p>
        </div>
      </div>
    </footer>
  );
}
