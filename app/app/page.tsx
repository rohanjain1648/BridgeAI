"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ScanSearch, PenLine, ShieldCheck, type LucideIcon } from "lucide-react";
import { usePrefs, BATTERY_META } from "@/lib/store";
import { DecodeTab } from "@/components/DecodeTab";
import { ExpressTab } from "@/components/ExpressTab";
import { PrepareTab } from "@/components/PrepareTab";
import { Pill } from "@/components/ui";
import { SiteHeader } from "@/components/SiteHeader";
import { CrisisSupport } from "@/components/CrisisSupport";

type TabKey = "decode" | "express" | "prepare";

const TABS: { key: TabKey; label: string; icon: LucideIcon; tagline: string }[] = [
  { key: "decode", label: "Decode", icon: ScanSearch, tagline: "Understand the world" },
  { key: "express", label: "Express", icon: PenLine, tagline: "Interact with the world" },
  { key: "prepare", label: "Prepare", icon: ShieldCheck, tagline: "Protect your peace" },
];

export default function Dashboard() {
  const [tab, setTab] = useState<TabKey>("decode");
  const [prefs, update] = usePrefs();
  const [demoMode, setDemoMode] = useState<boolean | null>(null);

  useEffect(() => {
    fetch("/api/health")
      .then((r) => r.json())
      .then((d) => setDemoMode(!!d.demoMode))
      .catch(() => setDemoMode(null));
  }, []);

  return (
    <>
      <SiteHeader variant="app" />
      <main className="container min-h-screen max-w-5xl pb-24 pt-24">
        {/* Status row */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-light tracking-tight">Your communication copilot</h1>
            <p className="text-sm text-muted-foreground">Decode · Express · Prepare — all in one calm place.</p>
          </div>
          <Pill tint={BATTERY_META[prefs.battery].tint}>
            {(() => {
              const Icon = BATTERY_META[prefs.battery].icon;
              return <Icon className="size-3.5" />;
            })()}
            {BATTERY_META[prefs.battery].label}
          </Pill>
        </div>

        {demoMode && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-5 rounded-xl border border-warm/40 bg-warm/10 px-4 py-2.5 text-sm"
          >
            <strong>Demo mode.</strong> Running on built-in heuristic responses (no API key set). Add{" "}
            <code className="rounded bg-warm/15 px-1">XAI_API_KEY</code> in{" "}
            <code className="rounded bg-warm/15 px-1">.env.local</code> for full Grok-powered nuance.
          </motion.div>
        )}

        {/* Tabs */}
        <nav className="glass-card mb-6 grid grid-cols-3 gap-2 rounded-2xl p-1.5">
          {TABS.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className="relative rounded-xl px-3 py-2.5 text-center transition"
            >
              {tab === t.key && (
                <motion.span
                  layoutId="tab-pill"
                  className="absolute inset-0 rounded-xl shadow-soft"
                  style={{ background: "var(--gradient-hero)" }}
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              <span className={`relative flex items-center justify-center gap-1.5 text-sm font-semibold ${tab === t.key ? "text-primary-foreground" : "text-foreground/80"}`}>
                <t.icon className="size-4" strokeWidth={2} /> {t.label}
              </span>
              <span className={`relative block text-[11px] ${tab === t.key ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                {t.tagline}
              </span>
            </button>
          ))}
        </nav>

        {/* Active tab */}
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            {tab === "decode" && <DecodeTab prefs={prefs} />}
            {tab === "express" && <ExpressTab prefs={prefs} />}
            {tab === "prepare" && <PrepareTab prefs={prefs} update={update} />}
          </motion.div>
        </AnimatePresence>

        <footer className="mt-12 text-center text-xs text-muted-foreground">
          Built for Track 03 · AI That Actually Helps People · Supporting the Akhil Autism Foundation
        </footer>
      </main>

      <CrisisSupport />
    </>
  );
}
