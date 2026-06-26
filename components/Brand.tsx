import Link from "next/link";
import { Waypoints } from "lucide-react";

/** The Bridge AI logo: a glass monogram tile + thin, wide-tracked wordmark. */
export function Brand({ href = "/", subtitle }: { href?: string; subtitle?: string }) {
  return (
    <Link href={href} className="group flex items-center gap-3">
      <span
        className="grid h-11 w-11 place-items-center rounded-2xl text-primary-foreground shadow-soft transition-transform duration-300 group-hover:scale-105"
        style={{ background: "var(--gradient-hero)" }}
      >
        <Waypoints className="size-5" strokeWidth={1.75} />
      </span>
      <span className="leading-tight">
        <span className="block font-display text-lg font-light tracking-[0.18em] text-foreground">
          BRIDGE<span className="text-gradient font-normal">AI</span>
        </span>
        {subtitle && <span className="block text-xs text-muted-foreground">{subtitle}</span>}
      </span>
    </Link>
  );
}
