import { useEffect, useState, type ReactNode } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { LogOut, Menu, Repeat2, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { StarPattern } from "@/components/brand/Ornament";
import type { RoleDef } from "@/lib/roles";
import { cn } from "@/lib/utils";

const itemClass =
  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-sidebar-foreground/80 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-sidebar-ring";
const activeClass = "bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary hover:text-sidebar-primary-foreground";

function SidebarNav({ role }: { role: RoleDef }) {
  const DashboardIcon = role.dashboardIcon;
  return (
    <nav aria-label={`Menu ${role.label}`} className="flex flex-1 flex-col gap-1 overflow-y-auto">
      <Link
        to="/dashboard/$role"
        params={{ role: role.id }}
        activeOptions={{ exact: true }}
        className={itemClass}
        activeProps={{ className: activeClass, "aria-current": "page" }}
      >
        <DashboardIcon className="size-4.5 shrink-0" />
        Dashboard
      </Link>
      {role.sections.map(({ slug, label, icon: Icon }) => (
        <Link
          key={slug}
          to="/dashboard/$role/$section"
          params={{ role: role.id, section: slug }}
          className={itemClass}
          activeProps={{ className: activeClass, "aria-current": "page" }}
        >
          <Icon className="size-4.5 shrink-0" />
          {label}
        </Link>
      ))}
      <div className="mt-auto border-t border-sidebar-border pt-3">
        <Link to="/masuk" className={itemClass}>
          <LogOut className="size-4.5 shrink-0" />
          Keluar
        </Link>
      </div>
    </nav>
  );
}

export function DashboardShell({ role, children }: { role: RoleDef; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = useLocation({ select: (l) => l.pathname });
  const RoleIcon = role.icon;

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const sidebarInner = (
    <>
      <StarPattern className="text-gold/10" />
      <div className="relative flex h-full flex-col gap-6 p-4">
        <div className="flex items-center justify-between px-2 pt-2">
          <Link to="/" aria-label="SIHADIR — beranda">
            <Logo tone="inverse" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Tutup menu"
            className="grid size-9 place-items-center rounded-lg text-sidebar-foreground hover:bg-sidebar-accent lg:hidden"
          >
            <X className="size-5" />
          </button>
        </div>
        <div className="flex items-center gap-3 rounded-xl border border-sidebar-border bg-sidebar-accent/60 px-3 py-2.5">
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-sidebar-primary text-sidebar-primary-foreground">
            <RoleIcon className="size-4.5" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-sidebar-foreground">{role.label}</p>
            <p className="truncate text-xs text-sidebar-foreground/65">Belum ada sesi masuk</p>
          </div>
        </div>
        <SidebarNav role={role} />
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-background lg:pl-64">
      {/* Sidebar desktop */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 overflow-hidden bg-sidebar lg:block">
        {sidebarInner}
      </aside>

      {/* Sidebar ponsel & tablet */}
      {open ? (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <button
            type="button"
            aria-label="Tutup menu"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-primary-deep/60"
          />
          <aside className="absolute inset-y-0 left-0 w-72 max-w-[85vw] overflow-hidden bg-sidebar shadow-soft">
            {sidebarInner}
          </aside>
        </div>
      ) : null}

      <header className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur-md">
        <div className="grid h-16 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Buka menu"
            className="grid size-10 place-items-center rounded-xl border border-border text-foreground hover:bg-muted lg:hidden"
          >
            <Menu className="size-5" />
          </button>
          <div className={cn("min-w-0", "lg:col-span-2")}>
            <p className="truncate text-sm font-semibold text-foreground">Dashboard {role.label}</p>
            <p className="truncate text-xs text-muted-foreground">Rancangan tampilan · belum terhubung ke backend</p>
          </div>
          <Link
            to="/dashboard"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-border px-3 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary"
          >
            <Repeat2 className="size-4" />
            <span className="hidden sm:inline">Ganti peran</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">{children}</main>
    </div>
  );
}
