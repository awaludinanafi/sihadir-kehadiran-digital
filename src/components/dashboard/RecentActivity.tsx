import { History } from "lucide-react";
import { EmptyState } from "./EmptyState";

export function RecentActivity() {
  return (
    <section className="flex flex-col rounded-2xl border border-border bg-card p-5 sm:p-6">
      <h2 className="text-base font-semibold text-foreground">Aktivitas Terbaru</h2>
      <p className="mt-1 text-sm text-muted-foreground">Catatan absensi dan perubahan data terakhir.</p>
      <EmptyState
        icon={History}
        title="Belum ada aktivitas"
        description="Aktivitas akan tercatat di sini setelah SIHADIR terhubung ke backend."
        className="flex-1 justify-center"
      />
    </section>
  );
}
