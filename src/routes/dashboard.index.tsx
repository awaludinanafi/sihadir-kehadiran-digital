import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { StarDivider, StarPattern } from "@/components/brand/Ornament";
import { BackendNotice } from "@/components/dashboard/BackendNotice";
import { ROLE_LIST } from "@/lib/roles";

const TITLE = "Rancangan Dashboard — SIHADIR";
const DESCRIPTION =
  "Pilih peran untuk melihat rancangan dashboard SIHADIR: Super Admin, Admin Sekolah, Guru, atau Siswa.";

export const Route = createFileRoute("/dashboard/")({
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
  component: RolePicker,
});

function RolePicker() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <StarPattern className="text-gold/20 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
      <div className="relative mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <div className="flex items-center justify-between">
          <Link to="/" aria-label="SIHADIR — beranda">
            <Logo />
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary"
          >
            <ArrowLeft className="size-4" /> Beranda
          </Link>
        </div>

        <div className="mx-auto mt-14 max-w-2xl text-center">
          <StarDivider className="justify-center" />
          <h1 className="mt-5 font-display text-3xl font-semibold text-primary-deep sm:text-4xl">
            Rancangan Dashboard
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Pilih salah satu peran untuk melihat tampilan dashboardnya. Setelah autentikasi aktif,
            pengguna akan langsung diarahkan ke dashboard sesuai perannya.
          </p>
        </div>

        <div className="mx-auto mt-8 max-w-2xl">
          <BackendNotice />
        </div>

        <ul className="mt-8 grid gap-5 sm:grid-cols-2">
          {ROLE_LIST.map(({ id, label, summary, icon: Icon, sections }) => (
            <li key={id}>
              <Link
                to="/dashboard/$role"
                params={{ role: id }}
                className="group flex h-full items-start gap-4 rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-soft"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
                  <Icon className="size-5.5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-semibold text-foreground">{label}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                    {summary}
                  </span>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                    Buka dashboard · {sections.length + 1} menu
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
