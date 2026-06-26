"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Sun, Moon, Sparkles } from "lucide-react";

const KEY = "bridge-ai:theme";

export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem(KEY, next ? "dark" : "light");
    } catch {
      /* ignore */
    }
  }

  return (
    <button
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className="glass-card relative grid h-10 w-10 place-items-center rounded-full text-lg"
    >
      {/* Avoid hydration mismatch: render a neutral icon until mounted. */}
      <motion.span
        key={mounted ? (dark ? "moon" : "sun") : "idle"}
        initial={{ rotate: -30, opacity: 0, scale: 0.6 }}
        animate={{ rotate: 0, opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 320, damping: 20 }}
        className="text-foreground"
      >
        {mounted ? (
          dark ? <Moon className="size-[18px]" strokeWidth={1.75} /> : <Sun className="size-[18px]" strokeWidth={1.75} />
        ) : (
          <Sparkles className="size-[18px]" strokeWidth={1.75} />
        )}
      </motion.span>
    </button>
  );
}
