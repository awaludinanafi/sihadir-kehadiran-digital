import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={cn("size-9", className)} aria-hidden="true">
      <g className="fill-primary">
        <rect x="9" y="9" width="30" height="30" rx="4" />
        <rect x="9" y="9" width="30" height="30" rx="4" transform="rotate(45 24 24)" />
      </g>
      <path
        d="M16.5 24.5l5.2 5.2 9.8-11"
        fill="none"
        className="stroke-gold"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Logo({
  className,
  tone = "default",
  showTagline = false,
}: {
  className?: string;
  tone?: "default" | "inverse";
  showTagline?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark className={tone === "inverse" ? "[&_g]:fill-gold [&_path]:stroke-primary-deep" : ""} />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-xl font-semibold tracking-wide",
            tone === "inverse" ? "text-primary-foreground" : "text-primary-deep",
          )}
        >
          SIHADIR
        </span>
        {showTagline ? (
          <span
            className={cn(
              "mt-1 text-[0.65rem] font-medium uppercase tracking-[0.14em]",
              tone === "inverse" ? "text-primary-foreground/70" : "text-muted-foreground",
            )}
          >
            Kehadiran Sekolah &amp; Madrasah
          </span>
        ) : null}
      </span>
    </span>
  );
}
