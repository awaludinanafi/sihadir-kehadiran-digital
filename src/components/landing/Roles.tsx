import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { ROLE_LIST } from "@/lib/roles";
import { SectionHeading } from "./SectionHeading";

export function Roles() {
  return (
    <section id="peran" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Peran Pengguna"
          title="Satu aplikasi, empat sudut pandang"
          description="Setiap peran memiliki dashboard sendiri. Buka rancangannya untuk melihat tampilannya."
        />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ROLE_LIST.map(({ id, label, summary, icon: Icon }) => (
            <li key={id}>
              <Link
                to="/dashboard/$role"
                params={{ role: id }}
                className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-soft"
              >
                <span className="grid size-11 place-items-center rounded-full bg-accent text-accent-foreground">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-foreground">{label}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {summary}
                </p>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                  Lihat rancangan
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
