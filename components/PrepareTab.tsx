"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Drama, Settings2, Compass, RotateCcw } from "lucide-react";
import { Spinner, ErrorNote, CopyButton, FeatureCard, Pill } from "./ui";
import { type Prefs, type Battery, BATTERY_META, BURNOUT_REPLIES } from "@/lib/store";
import type { Relationship } from "@/lib/prompts";

const RELATIONSHIPS: Relationship[] = ["boss", "coworker", "friend", "family", "partner", "stranger"];

export function PrepareTab({
  prefs,
  update,
}: {
  prefs: Prefs;
  update: (patch: Partial<Prefs>) => void;
}) {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <ScenarioSimulator prefs={prefs} />
      <div className="space-y-5">
        <BatteryTracker prefs={prefs} update={update} />
        <Preferences prefs={prefs} update={update} />
      </div>
    </div>
  );
}

type Turn = { role: "user" | "assistant"; content: string; feedback?: string };

const SCENARIOS = [
  "Telling my boss I'm overwhelmed and need to reduce my workload",
  "Canceling plans with a friend at the last minute",
  "Asking a professor for a deadline extension",
  "Setting a boundary with a family member who keeps interrupting me",
  "Asking for a sensory accommodation at work (e.g. quieter space)",
];

function ScenarioSimulator({ prefs }: { prefs: Prefs }) {
  const [scenario, setScenario] = useState(SCENARIOS[0]);
  const [started, setStarted] = useState(false);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [turns, loading]);

  async function send(message: string) {
    if (!message.trim()) return;
    setError(null);
    setLoading(true);
    const history = turns.map((t) => ({ role: t.role, content: t.content }));
    const nextTurns: Turn[] = [...turns, { role: "user", content: message }];
    setTurns(nextTurns);
    setInput("");
    try {
      const res = await fetch("/api/simulate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ scenario, relationship: prefs.relationship, history, message }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.error || "Request failed");
      setTurns([...nextTurns, { role: "assistant", content: json.reply, feedback: json.feedback }]);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  function start() {
    setStarted(true);
    setTurns([]);
    setError(null);
    send("(Let's begin. Please open the conversation in character.)");
  }

  return (
    <FeatureCard
      icon={Drama}
      title="Scenario Simulator"
      subtitle="A safe space to rehearse a hard conversation. The AI role-plays the other person and coaches you."
    >
      <label className="label">Scenario</label>
      <select className="field" value={scenario} onChange={(e) => setScenario(e.target.value)} disabled={started}>
        {SCENARIOS.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>

      {!started ? (
        <button className="btn-primary mt-3" onClick={start}>
          Start practice
        </button>
      ) : (
        <>
          <div
            ref={scrollRef}
            className="mt-3 max-h-72 space-y-3 overflow-y-auto rounded-2xl border border-border bg-secondary/40 p-3"
          >
            <AnimatePresence initial={false}>
              {turns
                .filter((t) => !t.content.startsWith("(Let's begin"))
                .map((t, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm ${
                        t.role === "user"
                          ? "ml-auto bg-primary text-primary-foreground"
                          : "bg-card text-card-foreground shadow-soft"
                      }`}
                    >
                      {t.content}
                    </div>
                    {t.feedback && (
                      <div className="mt-1 flex max-w-[85%] items-start gap-1.5 rounded-xl bg-accent px-3 py-1.5 text-xs text-accent-foreground">
                        <Compass className="size-3.5 shrink-0 translate-y-0.5" />
                        <span>
                          <span className="font-semibold">Coach:</span> {t.feedback}
                        </span>
                      </div>
                    )}
                  </motion.div>
                ))}
            </AnimatePresence>
            {loading && <Spinner label="Replying…" />}
          </div>

          {error && <div className="mt-3"><ErrorNote message={error} /></div>}

          <form
            className="mt-3 flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
          >
            <input
              className="field"
              placeholder="Type what you'd say…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button className="btn-primary" disabled={loading || !input.trim()}>
              Send
            </button>
          </form>
          <button
            className="btn-ghost mt-2 text-xs"
            onClick={() => {
              setStarted(false);
              setTurns([]);
            }}
          >
            <RotateCcw className="size-3.5" /> Reset
          </button>
        </>
      )}
    </FeatureCard>
  );
}

function BatteryTracker({ prefs, update }: { prefs: Prefs; update: (p: Partial<Prefs>) => void }) {
  const levels: Battery[] = ["green", "yellow", "red"];
  const meta = BATTERY_META[prefs.battery];

  return (
    <FeatureCard
      icon={BATTERY_META[prefs.battery].icon}
      title="Social Battery"
      subtitle="Check in with your energy. On burnout days, Bridge AI hands you 1-tap replies."
    >
      <div className="flex gap-2">
        {levels.map((lvl) => {
          const LvlIcon = BATTERY_META[lvl].icon;
          return (
            <button
              key={lvl}
              onClick={() => update({ battery: lvl })}
              className={`flex-1 rounded-2xl border-2 p-3 text-center transition ${
                prefs.battery === lvl
                  ? "border-primary bg-primary/5"
                  : "border-border bg-card hover:border-primary/40"
              }`}
            >
              <LvlIcon className="mx-auto size-6 text-foreground/80" strokeWidth={1.75} />
              <div className="mt-1 text-xs font-medium text-foreground/80">{BATTERY_META[lvl].label}</div>
            </button>
          );
        })}
      </div>
      <div className={`mt-3 rounded-xl p-3 text-sm ${meta.tint}`}>{meta.blurb}</div>

      <AnimatePresence>
        {prefs.battery === "red" && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-3 overflow-hidden"
          >
            <div className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              1-tap boundary replies
            </div>
            <div className="space-y-2">
              {BURNOUT_REPLIES.map((r, i) => (
                <div key={i} className="flex items-start justify-between gap-2 rounded-xl bg-rose-500/10 p-2.5">
                  <span className="text-sm">{r}</span>
                  <CopyButton text={r} />
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </FeatureCard>
  );
}

function Preferences({ prefs, update }: { prefs: Prefs; update: (p: Partial<Prefs>) => void }) {
  return (
    <FeatureCard
      icon={Settings2}
      title="Communication Preferences"
      subtitle="Tell Bridge AI who you're usually talking to and how you like to sound."
    >
      <label className="label">Default relationship</label>
      <div className="flex flex-wrap gap-2">
        {RELATIONSHIPS.map((r) => (
          <button
            key={r}
            onClick={() => update({ relationship: r })}
            className={`chip capitalize transition ${
              prefs.relationship === r
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground hover:bg-accent"
            }`}
          >
            {r}
          </button>
        ))}
      </div>

      <label className="label mt-4">Preferred tone</label>
      <input
        className="field"
        value={prefs.tonePref}
        onChange={(e) => update({ tonePref: e.target.value })}
        placeholder="e.g. warm but concise"
      />

      <p className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
        Saved privately in your browser. <Pill>No account needed</Pill>
      </p>
    </FeatureCard>
  );
}
