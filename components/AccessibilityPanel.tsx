"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SlidersHorizontal, X, Type, AlignLeft, Eye } from "lucide-react";

type A11ySettings = {
  dyslexicFont: boolean;
  textSize: "normal" | "large" | "larger";
  spacious: boolean;
  highContrast: boolean;
};

const DEFAULTS: A11ySettings = {
  dyslexicFont: false,
  textSize: "normal",
  spacious: false,
  highContrast: false,
};

const KEY = "bridge-ai:a11y";

function applyA11y(s: A11ySettings) {
  const h = document.documentElement;
  h.classList.toggle("a11y-dyslexic", s.dyslexicFont);
  h.classList.toggle("a11y-large", s.textSize === "large");
  h.classList.toggle("a11y-larger", s.textSize === "larger");
  h.classList.toggle("a11y-spacious", s.spacious);
  h.classList.toggle("a11y-hc", s.highContrast);
}

function load(): A11ySettings {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...DEFAULTS, ...JSON.parse(raw) } : DEFAULTS;
  } catch {
    return DEFAULTS;
  }
}

function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
        checked ? "bg-primary" : "bg-border"
      }`}
    >
      <span className="sr-only">{label}</span>
      <span
        className={`inline-block h-4 w-4 rounded-full bg-white shadow transition-transform ${
          checked ? "translate-x-6" : "translate-x-1"
        }`}
      />
    </button>
  );
}

function Row({
  icon: Icon,
  label,
  desc,
  children,
}: {
  icon: typeof Type;
  label: string;
  desc: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="min-w-0">
        <div className="flex items-center gap-1.5 text-sm font-medium text-foreground">
          <Icon className="size-3.5 shrink-0 text-muted-foreground" />
          {label}
        </div>
        <div className="text-xs text-muted-foreground">{desc}</div>
      </div>
      {children}
    </div>
  );
}

export function AccessibilityPanel() {
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState<A11ySettings>(DEFAULTS);

  useEffect(() => {
    const loaded = load();
    setSettings(loaded);
    applyA11y(loaded);
  }, []);

  function update(patch: Partial<A11ySettings>) {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      localStorage.setItem(KEY, JSON.stringify(next));
      applyA11y(next);
      return next;
    });
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="btn-ghost px-3"
        aria-label="Accessibility settings"
        title="Accessibility settings"
      >
        <SlidersHorizontal className="size-4" />
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="a11y-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />

            <motion.div
              key="a11y-panel"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ type: "spring", stiffness: 320, damping: 30 }}
              className="fixed right-4 top-20 z-50 w-80 glass-card rounded-3xl p-6"
            >
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h2 className="font-display text-lg font-medium">Accessibility</h2>
                  <p className="text-xs text-muted-foreground">Saved locally, always on.</p>
                </div>
                <button onClick={() => setOpen(false)} className="btn-ghost p-2">
                  <X className="size-4" />
                </button>
              </div>

              <div className="space-y-5">
                <Row icon={Type} label="Dyslexia-friendly font" desc="Lexend — reduced visual stress">
                  <Toggle
                    checked={settings.dyslexicFont}
                    onChange={(v) => update({ dyslexicFont: v })}
                    label="Toggle dyslexia-friendly font"
                  />
                </Row>

                <div>
                  <div className="mb-2 flex items-center gap-1.5 text-sm font-medium text-foreground">
                    <Type className="size-3.5 text-muted-foreground" /> Text size
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(["normal", "large", "larger"] as const).map((s) => (
                      <button
                        key={s}
                        onClick={() => update({ textSize: s })}
                        className={`rounded-xl border py-2 text-sm capitalize transition ${
                          settings.textSize === s
                            ? "border-primary bg-primary/10 font-semibold text-primary"
                            : "border-border bg-secondary text-secondary-foreground hover:border-primary/40"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <Row icon={AlignLeft} label="Spacious reading" desc="Extra line height & letter spacing">
                  <Toggle
                    checked={settings.spacious}
                    onChange={(v) => update({ spacious: v })}
                    label="Toggle spacious reading"
                  />
                </Row>

                <Row icon={Eye} label="High contrast" desc="Stronger borders, sharper text">
                  <Toggle
                    checked={settings.highContrast}
                    onChange={(v) => update({ highContrast: v })}
                    label="Toggle high contrast"
                  />
                </Row>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
