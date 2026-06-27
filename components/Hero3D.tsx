"use client";

import dynamic from "next/dynamic";
import { useReducedMotion } from "framer-motion";
import { ArrowLeftRight } from "lucide-react";
import { HeroFallback } from "./three/HeroFallback";

// Lazy, client-only — keeps three.js out of the main bundle.
const BridgeScene = dynamic(() => import("./three/BridgeScene"), {
  ssr: false,
  loading: () => <HeroFallback loading />,
});

export function Hero3D() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative mx-auto aspect-square w-full max-w-md">
      <div className="absolute inset-8 rounded-full bg-primary/20 blur-3xl" />

      <div className="glass-card relative h-full w-full overflow-hidden rounded-[2.5rem]">
        <div className="absolute inset-0" aria-hidden>
          {/* Reduced-motion users get the calm static scene and never load three.js. */}
          {reduceMotion ? <HeroFallback /> : <BridgeScene />}
        </div>

        <div className="pointer-events-none absolute bottom-6 left-0 right-0 flex items-center justify-center gap-2 text-muted-foreground">
          <span className="font-display text-xs tracking-widest sm:text-sm">NEURODIVERGENT</span>
          <ArrowLeftRight className="size-4" />
          <span className="font-display text-xs tracking-widest sm:text-sm">NEUROTYPICAL</span>
        </div>
      </div>
    </div>
  );
}
