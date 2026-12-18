import { PlugZap } from "lucide-react";
import { BACKEND_CONNECTED, BACKEND_PENDING_MESSAGE } from "@/lib/backend";

export function BackendNotice() {
  if (BACKEND_CONNECTED) return null;
  return (
    <div
      role="status"
      className="flex items-start gap-3 rounded-2xl border border-gold/60 bg-accent/60 px-4 py-3 text-sm text-accent-foreground"
    >
      <PlugZap className="mt-0.5 size-4 shrink-0" />
      <p className="min-w-0 leading-relaxed">
        <span className="font-semibold">Mode rancangan.</span> {BACKEND_PENDING_MESSAGE}
      </p>
    </div>
  );
}
