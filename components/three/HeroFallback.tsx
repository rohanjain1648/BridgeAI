import { Brain, MessageCircle } from "lucide-react";

/**
 * Calm, static stand-in for the 3D hero. Shown to reduced-motion users
 * (who never load three.js) and while the 3D bundle is downloading.
 */
export function HeroFallback({ loading = false }: { loading?: boolean }) {
  return (
    <div className="relative h-full w-full">
      <svg viewBox="0 0 400 400" className="h-full w-full">
        <defs>
          <linearGradient id="fb-bridge" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="hsl(var(--primary))" />
            <stop offset="100%" stopColor="hsl(var(--primary-glow))" />
          </linearGradient>
        </defs>
        <path
          d="M 90 250 Q 200 120 310 250"
          fill="none"
          stroke="url(#fb-bridge)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="6 10"
        />
        <FbNode cx={90} cy={250} Icon={Brain} />
        <FbNode cx={310} cy={250} Icon={MessageCircle} />
      </svg>
      {loading && (
        <span className="absolute bottom-16 left-0 right-0 text-center text-xs text-muted-foreground">
          Loading 3D…
        </span>
      )}
    </div>
  );
}

function FbNode({ cx, cy, Icon }: { cx: number; cy: number; Icon: typeof Brain }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r="44" fill="hsl(var(--card))" stroke="hsl(var(--primary) / 0.4)" strokeWidth="2" />
      <foreignObject x={cx - 18} y={cy - 18} width="36" height="36">
        <div className="flex h-9 w-9 items-center justify-center text-primary">
          <Icon className="size-7" strokeWidth={1.75} />
        </div>
      </foreignObject>
    </g>
  );
}
