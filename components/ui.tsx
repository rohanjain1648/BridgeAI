"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Check, Copy, Volume2, Square, type LucideIcon } from "lucide-react";

/** POST helper hook with loading + error state, shared by every feature. */
export function useApi<T>(path: string) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const run = useCallback(
    async (body: unknown) => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(path, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        });
        const json = await res.json();
        if (!res.ok) throw new Error(json?.error || `Request failed (${res.status})`);
        setData(json as T);
        return json as T;
      } catch (e) {
        setError(e instanceof Error ? e.message : "Something went wrong");
        return null;
      } finally {
        setLoading(false);
      }
    },
    [path],
  );

  const reset = useCallback(() => {
    setData(null);
    setError(null);
  }, []);

  return { data, loading, error, run, reset };
}

export function Spinner({ label = "Thinking…" }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
      <span className="h-4 w-4 animate-spin rounded-full border-2 border-border border-t-primary" />
      {label}
    </span>
  );
}

export function ErrorNote({ message }: { message: string }) {
  return (
    <div className="rounded-xl border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">
      {message}
    </div>
  );
}

export function CopyButton({ text, className = "" }: { text: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className={`btn-ghost text-xs ${className}`}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        } catch {
          /* clipboard blocked */
        }
      }}
    >
      {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

export function SpeakButton({ text }: { text: string }) {
  const [speaking, setSpeaking] = useState(false);
  const [mounted, setMounted] = useState(false);
  const speakingRef = useRef(false);

  useEffect(() => {
    setMounted(true);
    return () => {
      if (speakingRef.current) window.speechSynthesis?.cancel();
    };
  }, []);

  useEffect(() => {
    speakingRef.current = speaking;
  }, [speaking]);

  if (!mounted || !("speechSynthesis" in window)) return null;

  function toggle() {
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
    } else {
      window.speechSynthesis.cancel();
      const utt = new SpeechSynthesisUtterance(text);
      utt.rate = 0.92;
      utt.onend = () => setSpeaking(false);
      utt.onerror = () => setSpeaking(false);
      window.speechSynthesis.speak(utt);
      setSpeaking(true);
    }
  }

  return (
    <button
      type="button"
      className="btn-ghost text-xs"
      onClick={toggle}
      aria-label={speaking ? "Stop reading aloud" : "Read aloud"}
    >
      {speaking ? <Square className="size-3.5" /> : <Volume2 className="size-3.5" />}
      {speaking ? "Stop" : "Read"}
    </button>
  );
}

export function FeatureCard({
  icon: Icon,
  title,
  subtitle,
  children,
}: {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="glass-card glass-card-hover rounded-3xl p-5 sm:p-6"
    >
      <header className="mb-4 flex items-start gap-3">
        <span
          className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl text-primary-foreground shadow-soft"
          style={{ background: "var(--gradient-hero)" }}
        >
          <Icon className="size-5" strokeWidth={1.75} />
        </span>
        <div>
          <h3 className="font-display text-lg font-medium text-foreground">{title}</h3>
          <p className="text-sm text-muted-foreground">{subtitle}</p>
        </div>
      </header>
      {children}
    </motion.section>
  );
}

export function Pill({
  children,
  tint = "bg-secondary text-secondary-foreground",
}: {
  children: React.ReactNode;
  tint?: string;
}) {
  return <span className={`chip ${tint}`}>{children}</span>;
}

/** Animated container that reveals result blocks when they appear. */
export function ResultBlock({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
