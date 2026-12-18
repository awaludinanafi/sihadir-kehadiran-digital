import type { ReactNode } from "react";
import { Info } from "lucide-react";

/** Pemberitahuan jujur bahwa sebuah proses belum aktif karena backend belum terhubung. */
export function PendingNotice({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div
      role="status"
      className="flex gap-3 rounded-2xl border border-gold/60 bg-accent/60 p-4 text-accent-foreground"
    >
      <Info className="mt-0.5 size-5 shrink-0" />
      <div className="min-w-0 text-sm leading-relaxed">
        <p className="font-semibold">{title}</p>
        <div className="mt-1 text-foreground/80">{children}</div>
      </div>
    </div>
  );
}
