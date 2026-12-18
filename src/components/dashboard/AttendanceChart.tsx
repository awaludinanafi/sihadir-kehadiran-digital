import { BarChart3 } from "lucide-react";
import { EmptyState } from "./EmptyState";

const DAYS = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];
const LEGEND = [
  { label: "Hadir", className: "bg-primary" },
  { label: "Izin", className: "bg-gold" },
  { label: "Sakit", className: "bg-info" },
  { label: "Alpa", className: "bg-destructive" },
];

/** Kerangka grafik kehadiran. Batang digambar setelah data tersedia dari backend. */
export function AttendanceChart({ title, description }: { title: string; description: string }) {
  return (
    <section className="rounded-2xl border border-border bg-card p-5 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h2 className="text-base font-semibold text-foreground">{title}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        </div>
        <ul className="flex flex-wrap gap-x-4 gap-y-1">
          {LEGEND.map(({ label, className }) => (
            <li key={label} className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <span className={`size-2.5 rounded-full ${className}`} />
              {label}
            </li>
          ))}
        </ul>
      </div>
      <div className="relative mt-6">
        <div aria-hidden="true" className="flex h-56 flex-col justify-between">
          {[0, 1, 2, 3, 4].map((line) => (
            <span key={line} className="h-px w-full border-t border-dashed border-border" />
          ))}
        </div>
        <div className="absolute inset-0 grid place-items-center">
          <EmptyState
            icon={BarChart3}
            title="Belum ada data kehadiran"
            description="Grafik akan terisi setelah absensi mulai dicatat."
            className="rounded-2xl bg-card/90 py-6"
          />
        </div>
      </div>
      <ul aria-hidden="true" className="mt-3 grid grid-cols-6 text-center text-xs text-muted-foreground">
        {DAYS.map((day) => (
          <li key={day}>{day}</li>
        ))}
      </ul>
    </section>
  );
}
