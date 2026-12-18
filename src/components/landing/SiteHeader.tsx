import { Link } from "@tanstack/react-router";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/button";

const NAV = [
  { href: "#fitur", label: "Fitur" },
  { href: "#manfaat", label: "Manfaat" },
  { href: "#peran", label: "Peran Pengguna" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link to="/" aria-label="SIHADIR — beranda" className="shrink-0">
          <Logo />
        </Link>
        <nav aria-label="Navigasi utama" className="hidden items-center gap-8 md:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <Button asChild variant="ghost" className="text-primary-deep">
            <Link to="/masuk">Masuk</Link>
          </Button>
          <Button asChild className="rounded-full px-4 sm:px-5">
            <Link to="/daftar-sekolah">Daftar Sekolah</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
