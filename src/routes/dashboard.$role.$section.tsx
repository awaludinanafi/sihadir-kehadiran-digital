import { createFileRoute, notFound } from "@tanstack/react-router";
import { BackendNotice } from "@/components/dashboard/BackendNotice";
import { EmptyState } from "@/components/dashboard/EmptyState";
import { getRole, getSection } from "@/lib/roles";

export const Route = createFileRoute("/dashboard/$role/$section")({
  loader: ({ params }) => {
    const role = getRole(params.role);
    const section = role ? getSection(role, params.section) : undefined;
    if (!role || !section) throw notFound();
    return { roleId: role.id, slug: section.slug };
  },
  head: ({ params }) => {
    const role = getRole(params.role);
    const section = role ? getSection(role, params.section) : undefined;
    const title = `${section?.label ?? "Menu"} — ${role?.label ?? "Dashboard"} — SIHADIR`;
    const description = section?.description ?? "Rancangan dashboard SIHADIR.";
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
  component: SectionPage,
  notFoundComponent: SectionNotFound,
});

function SectionNotFound() {
  return (
    <EmptyState
      title="Menu tidak ditemukan"
      description="Pilih menu lain dari daftar di samping."
    />
  );
}

function SectionPage() {
  const { roleId, slug } = Route.useLoaderData();
  const role = getRole(roleId);
  const section = role ? getSection(role, slug) : undefined;
  if (!section) return <SectionNotFound />;
  const Icon = section.icon;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4">
        <span className="grid size-12 place-items-center rounded-xl bg-primary text-primary-foreground">
          <Icon className="size-5.5" />
        </span>
        <div className="min-w-0">
          <h1 className="font-display text-2xl font-semibold text-primary-deep sm:text-3xl">
            {section.label}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">{section.description}</p>
        </div>
      </div>

      <BackendNotice />

      {section.layout === "table" ? (
        <section className="overflow-hidden rounded-2xl border border-border bg-card">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[36rem] text-left text-sm">
              <thead className="bg-muted/70">
                <tr>
                  {section.columns.map((column) => (
                    <th
                      key={column}
                      scope="col"
                      className="whitespace-nowrap px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                    >
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
            </table>
          </div>
          <EmptyState
            title="Data belum tersedia"
            description={`${section.label} akan tampil di sini setelah SIHADIR terhubung ke backend.`}
          />
        </section>
      ) : (
        <section className="rounded-2xl border border-border bg-card p-5 sm:p-6">
          <dl className="divide-y divide-border">
            {section.columns.map((field) => (
              <div
                key={field}
                className="grid gap-1 py-4 first:pt-0 last:pb-0 sm:grid-cols-[14rem_minmax(0,1fr)] sm:gap-4"
              >
                <dt className="text-sm font-medium text-muted-foreground">{field}</dt>
                <dd className="text-sm text-muted-foreground/70">Belum tersedia</dd>
              </div>
            ))}
          </dl>
        </section>
      )}
    </div>
  );
}
