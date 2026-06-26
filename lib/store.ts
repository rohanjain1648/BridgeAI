"use client";

/**
 * Local-first preferences + social battery state.
 * Stored in localStorage so the app is zero-config and private by default.
 * (Swap for Supabase later without touching the UI — keep this interface.)
 */
import { useEffect, useState } from "react";
import { BatteryFull, BatteryMedium, BatteryLow, type LucideIcon } from "lucide-react";
import type { Relationship } from "./prompts";

export type Battery = "green" | "yellow" | "red";

export type Prefs = {
  relationship: Relationship;
  tonePref: string;
  battery: Battery;
  reduceMotion: boolean;
};

const DEFAULTS: Prefs = {
  relationship: "coworker",
  tonePref: "warm but concise",
  battery: "green",
  reduceMotion: false,
};

const KEY = "bridge-ai:prefs";

export function loadPrefs(): Prefs {
  if (typeof window === "undefined") return DEFAULTS;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return DEFAULTS;
    return { ...DEFAULTS, ...JSON.parse(raw) };
  } catch {
    return DEFAULTS;
  }
}

export function savePrefs(p: Prefs) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(p));
}

/** React hook: preferences synced to localStorage. */
export function usePrefs(): [Prefs, (patch: Partial<Prefs>) => void] {
  const [prefs, setPrefs] = useState<Prefs>(DEFAULTS);

  useEffect(() => {
    setPrefs(loadPrefs());
  }, []);

  function update(patch: Partial<Prefs>) {
    setPrefs((prev) => {
      const next = { ...prev, ...patch };
      savePrefs(next);
      return next;
    });
  }

  return [prefs, update];
}

export const BATTERY_META: Record<Battery, { label: string; icon: LucideIcon; blurb: string; tint: string }> = {
  green: {
    label: "Full battery",
    icon: BatteryFull,
    blurb: "Plenty of social energy. Bridge AI suggests; you stay in the driver's seat.",
    tint: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
  },
  yellow: {
    label: "Running low",
    icon: BatteryMedium,
    blurb: "Getting tired. Bridge AI will keep replies shorter and offer more help.",
    tint: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
  },
  red: {
    label: "Burnout mode",
    icon: BatteryLow,
    blurb: "Out of spoons. Bridge AI offers 1-tap replies so you can protect your peace.",
    tint: "bg-rose-500/15 text-rose-600 dark:text-rose-400",
  },
};

/** Pre-written boundary-protecting replies for burnout days. */
export const BURNOUT_REPLIES = [
  "I've read your message and I care about it — I'm low on energy today, so I'll reply properly tomorrow.",
  "Thanks for this! I'm a bit overstimulated right now. Can I get back to you when I've recharged?",
  "Got it, noted. I'm running low today so keeping this short — but I'm on it.",
  "I want to give this a proper answer, which I can't do justice to today. Tomorrow morning?",
];
