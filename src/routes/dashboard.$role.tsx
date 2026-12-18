import { createFileRoute, Link, notFound, Outlet } from "@tanstack/react-router";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { getRole } from "@/lib/roles";

export const Route = createFileRoute("/dashboard/$role")({
  loader: ({ params }) => {
    const role = getRole(params.role);
    if (!role) throw notFound();
    return { roleId: role.id };
  },
  head: () => ({ meta: [{ name: "robots", content: "noindex" }] }),
  component: RoleLayout,
  notFoundComponent: RoleNotFound,
});

function RoleLayout() {
  const { roleId } = Route.useLoaderData();
  const role = getRole(roleId);
  if (!role) return <RoleNotFound />;
  return (
    <DashboardShell role={role}>
      <Outlet />
    </DashboardShell>
  );
}

function RoleNotFound() {
  return (
    <div className="grid min-h-screen place-items-center bg-background px-4 text-center">
      <div>
        <h1 className="font-display text-3xl font-semibold text-primary-deep">
          Halaman tidak ditemukan
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Peran atau menu yang Anda buka tidak tersedia.
        </p>
        <Link
          to="/dashboard"
          className="mt-6 inline-flex rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
        >
          Pilih peran
        </Link>
      </div>
    </div>
  );
}
