"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, X, Phone, ExternalLink } from "lucide-react";

const RESOURCES = [
  {
    name: "iCall (TISS)",
    desc: "Free mental health counselling",
    contact: "9152987821",
    type: "phone" as const,
  },
  {
    name: "Vandrevala Foundation",
    desc: "24/7 crisis helpline",
    contact: "1860-2662-345",
    type: "phone" as const,
  },
  {
    name: "AASRA",
    desc: "Crisis intervention, 24/7",
    contact: "9820466627",
    type: "phone" as const,
  },
  {
    name: "Akhil Autism Foundation",
    desc: "Autism support & community resources",
    contact: "https://www.akhilautismfoundation.org",
    type: "link" as const,
  },
];

export function CrisisSupport() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <motion.button
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.8, type: "spring", stiffness: 280, damping: 24 }}
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full border border-warm/30 bg-card px-4 py-2.5 text-sm font-medium text-foreground shadow-float backdrop-blur transition hover:border-warm/60"
        aria-label="Open support resources"
      >
        <Heart className="size-4 text-warm" />
        Need support?
      </motion.button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="crisis-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/35 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />

            <motion.div
              key="crisis-panel"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              className="fixed bottom-20 right-6 z-50 w-80 glass-card rounded-3xl p-6"
            >
              <div className="mb-4 flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-display text-lg font-medium">You're not alone.</h2>
                  <p className="mt-0.5 text-sm text-muted-foreground">Real people, when it matters.</p>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  className="btn-ghost p-2 text-muted-foreground"
                  aria-label="Close"
                >
                  <X className="size-4" />
                </button>
              </div>

              <div className="space-y-2">
                {RESOURCES.map((r) => (
                  <div key={r.name} className="rounded-2xl border border-border bg-secondary/50 p-3">
                    <div className="text-sm font-semibold text-foreground">{r.name}</div>
                    <div className="text-xs text-muted-foreground">{r.desc}</div>
                    {r.type === "phone" ? (
                      <a
                        href={`tel:${r.contact}`}
                        className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-primary"
                      >
                        <Phone className="size-3.5" /> {r.contact}
                      </a>
                    ) : (
                      <a
                        href={r.contact}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-primary"
                      >
                        <ExternalLink className="size-3.5" /> Visit website
                      </a>
                    )}
                  </div>
                ))}
              </div>

              <p className="mt-4 text-center text-xs italic text-muted-foreground">
                In immediate danger? Call <strong>112</strong>.
              </p>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
