import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

/** VABNEX emblem: a solid V with a cyan counter-stroke that completes an X. */
export function LogoMark({ className, mono }: { className?: string; mono?: "white" | "black" }) {
  const v = mono === "black" ? "#05070D" : mono === "white" ? "#FFFFFF" : "url(#vx-silver)";
  const x = mono === "black" ? "#05070D" : mono === "white" ? "#FFFFFF" : "#00D9FF";
  return (
    <svg viewBox="0 0 64 64" className={cn("h-8 w-8", className)} aria-hidden="true">
      <defs>
        <linearGradient id="vx-silver" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#C0C7D1" />
        </linearGradient>
      </defs>
      <path d="M6 10h11l15 32 15-32h11L37 56h-10z" fill={v} />
      <path d="M44 4h9L21 44h-9z" fill={x} />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      to="/"
      className={cn("flex items-center gap-2.5", className)}
      aria-label="VABNEX Innovations home"
    >
      <LogoMark />
      <span className="font-display text-lg font-semibold tracking-[0.18em]">
        VABNEX
        <span className="ml-1.5 hidden text-xs font-normal tracking-[0.3em] text-muted-foreground sm:inline">
          INNOVATIONS
        </span>
      </span>
    </Link>
  );
}
