import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { AttendanceChart } from "@/components/dashboard/AttendanceChart";
import { BackendNotice } from "@/components/dashboard/BackendNotice";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { StatCard } from "@/components/dashboard/StatCard";
import { getRole } from "@/lib/roles";

export const Route = createFileRoute("/dashboard/$role/")({
  head: ({ params }) => {
    const label = getRole(params.role)?.label ?? "Dashboard";
    const title = `Dashboard ${label} — SIHADIR`;
    const description = `Rancangan dashboard ${label} pada SIHADIR.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },
  component: RoleDashboard,
});

function RoleDashboard() {
  const { role: roleId } = Route.useParams();
  const role = getRole(roleId);
  if (!role) return null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-semibold text-primary-deep sm:text-3xl">
          Dashboard
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">{role.summary}</p>
      </div>

      <BackendNotice />

      <section aria-label="Statistik kehadiran" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {role.stats.map((stat) => (
          <StatCard key={stat.label} stat={stat} />
        ))}
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <AttendanceChart title={role.chartTitle} description={role.chartDescription} />
        <RecentActivity />
      </div>

      <section className="rounded-2xl border border-border bg-card p-5 sm:p-6">
        <h2 className="text-base font-semibold text-foreground">Akses Cepat</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {role.sections.map(({ slug, label, icon: Icon }) => (
            <li key={slug}>
              <Link
                to="/dashboard/$role/$section"
                params={{ role: role.id, section: slug }}
                className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-xl border border-border px-4 py-3 transition-colors hover:border-primary/40 hover:bg-primary/5"
              >
                <span className="grid size-9 place-items-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="size-4.5" />
                </span>
                <span className="truncate text-sm font-semibold text-foreground">{label}</span>
                <ChevronRight className="size-4 text-muted-foreground" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
