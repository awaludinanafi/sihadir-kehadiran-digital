import type { StatDef, StatTone } from "@/lib/roles";
import { cn } from "@/lib/utils";

const TONE: Record<StatTone, string> = {
  primary: "bg-primary/10 text-primary",
  gold: "bg-accent text-accent-foreground",
  info: "bg-info/10 text-info",
  destructive: "bg-destructive/10 text-destructive",
};

/** `value` kosong berarti data belum tersedia dari backend. */
export function StatCard({ stat, value }: { stat: StatDef; value?: string }) {
  const Icon = stat.icon;
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-muted-foreground">{stat.label}</p>
          <p
            className={cn(
              "mt-2 font-display text-3xl font-semibold",
              value ? "text-foreground" : "text-muted-foreground/50",
            )}
            aria-label={value ? undefined : `${stat.label}: data belum tersedia`}
          >
            {value ?? "—"}
          </p>
        </div>
        <span className={cn("grid size-10 shrink-0 place-items-center rounded-xl", TONE[stat.tone])}>
          <Icon className="size-5" />
        </span>
      </div>
      <p className="mt-3 text-xs text-muted-foreground">
        {value ? stat.hint : `${stat.hint} · data belum tersedia`}
      </p>
    </div>
  );
}
