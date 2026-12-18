import { useId } from "react";
import { cn } from "@/lib/utils";

/** Pola bintang delapan (rub el hizb) minimalis. Warna mengikuti `text-*`. */
export function StarPattern({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 size-full", className)}
    >
      <defs>
        <pattern id={id} width="56" height="56" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth="1">
            <rect x="17" y="17" width="22" height="22" />
            <rect x="17" y="17" width="22" height="22" transform="rotate(45 28 28)" />
            <circle cx="28" cy="28" r="3" />
            <path d="M0 28h12M44 28h12M28 0v12M28 44v12" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/** Pemisah kecil berbentuk bintang delapan dengan garis emas. */
export function StarDivider({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cn("flex items-center gap-3 text-gold", className)}>
      <span className="h-px w-10 bg-current" />
      <svg viewBox="0 0 24 24" className="size-4" fill="currentColor">
        <rect x="5" y="5" width="14" height="14" />
        <rect x="5" y="5" width="14" height="14" transform="rotate(45 12 12)" />
      </svg>
      <span className="h-px w-10 bg-current" />
    </span>
  );
}
