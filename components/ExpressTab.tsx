"use client";

import { useEffect, useRef, useState } from "react";
import { Wand2, ShieldAlert, BrainCircuit, Lightbulb, Check, Mic, MicOff } from "lucide-react";
import { motion } from "framer-motion";
import { useApi, Spinner, ErrorNote, CopyButton, SpeakButton, FeatureCard, Pill, ResultBlock } from "./ui";
import type { Prefs } from "@/lib/store";

type RespondResult = { rewrite: string; alternatives: string[]; note: string };
type BrainDumpResult = {
  subject: string;
  greeting: string;
  body: string;
  bullets: string[];
  closing: string;
  signoff: string;
};
type ClarityResult = {
  riskLevel: "low" | "medium" | "high";
  summary: string;
  flags: { quote: string; issue: string; fix: string }[];
  softenedVersion: string;
};

const RESPOND_EXAMPLE = "I can't come to the party, it's too loud and I'll be exhausted.";
const BRAINDUMP_EXAMPLE =
  "ok so i need to tell my prof i'm gonna be late on the assignment because my meds got switched and i've been a mess, also i still don't get question 3, and can i get an extension till monday, also sorry for the late email i know it's bad timing";
const CLARITY_EXAMPLE = "No. That deadline doesn't work. You should have asked me earlier. Send the files.";

function dialToPref(v: number): string {
  if (v <= 25) return "very gentle, warm, and emotionally supportive";
  if (v <= 50) return "warm but concise";
  if (v <= 75) return "direct but friendly";
  return "brief and direct";
}

function dialToLabel(v: number): string {
  if (v <= 25) return "Very gentle";
  if (v <= 50) return "Warm & concise";
  if (v <= 75) return "Direct but kind";
  return "Brief & direct";
}

function ToneDial({ onAdjust, disabled }: { onAdjust: (tone: string) => void; disabled: boolean }) {
  const [v, setV] = useState(37);
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-3 rounded-2xl border border-border bg-secondary/40 p-4"
    >
      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Tune the tone</span>
        <span className="text-xs font-medium text-primary">{dialToLabel(v)}</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="shrink-0 text-[11px] text-muted-foreground">Gentle</span>
        <input
          type="range"
          min={0}
          max={100}
          value={v}
          onChange={(e) => setV(Number(e.target.value))}
          className="w-full"
          aria-label="Tone adjustment"
        />
        <span className="shrink-0 text-[11px] text-muted-foreground">Direct</span>
      </div>
      <button
        className="btn-ghost mt-3 w-full text-xs"
        disabled={disabled}
        onClick={() => onAdjust(dialToPref(v))}
      >
        Regenerate with this tone
      </button>
    </motion.div>
  );
}

export function ExpressTab({ prefs }: { prefs: Prefs }) {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <ResponseCoPilot prefs={prefs} />
      <ClarityChecker prefs={prefs} />
      <div className="lg:col-span-2">
        <BrainDump prefs={prefs} />
      </div>
    </div>
  );
}

function ResponseCoPilot({ prefs }: { prefs: Prefs }) {
  const [text, setText] = useState("");
  const { data, loading, error, run } = useApi<RespondResult>("/api/respond");

  return (
    <FeatureCard
      icon={Wand2}
      title="Response Co-Pilot"
      subtitle="Type your raw, honest thought. Get a warm, socially-smooth version that keeps your meaning."
    >
      <textarea
        className="field min-h-[96px]"
        placeholder={'e.g. “I can’t come, it’s too loud.”'}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          className="btn-primary"
          disabled={loading || !text.trim()}
          onClick={() => run({ text, relationship: prefs.relationship, tonePref: prefs.tonePref })}
        >
          Smooth it out
        </button>
        <button className="btn-ghost" onClick={() => setText(RESPOND_EXAMPLE)}>
          Try an example
        </button>
        {loading && <Spinner />}
      </div>

      {error && <div className="mt-4"><ErrorNote message={error} /></div>}

      {data && (
        <>
          <ResultBlock className="mt-4 space-y-3">
            <div className="rounded-2xl border border-primary/30 bg-primary/5 p-3">
              <div className="mb-1 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wide text-primary">Suggested reply</span>
                <div className="flex items-center gap-1.5">
                  <SpeakButton text={data.rewrite} />
                  <CopyButton text={data.rewrite} />
                </div>
              </div>
              <p className="text-[15px]">{data.rewrite}</p>
            </div>
            {data.alternatives?.map((alt, i) => (
              <div key={i} className="flex items-start justify-between gap-2 rounded-xl bg-secondary p-2.5">
                <span className="text-sm">{alt}</span>
                <CopyButton text={alt.replace(/^[^:]+:\s*/, "")} />
              </div>
            ))}
            {data.note && (
              <p className="flex items-start gap-1.5 text-xs italic text-muted-foreground">
                <Lightbulb className="size-3.5 shrink-0 translate-y-0.5" /> {data.note}
              </p>
            )}
          </ResultBlock>

          <ToneDial
            onAdjust={(tone) => run({ text, relationship: prefs.relationship, tonePref: tone })}
            disabled={loading}
          />
        </>
      )}
    </FeatureCard>
  );
}

function ClarityChecker({ prefs }: { prefs: Prefs }) {
  const [text, setText] = useState("");
  const { data, loading, error, run } = useApi<ClarityResult>("/api/clarity");

  const riskTint =
    data?.riskLevel === "high"
      ? "bg-rose-500/15 text-rose-600 dark:text-rose-400"
      : data?.riskLevel === "medium"
        ? "bg-amber-500/15 text-amber-600 dark:text-amber-400"
        : "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400";

  return (
    <FeatureCard
      icon={ShieldAlert}
      title="Outbound Clarity Checker"
      subtitle="Before you hit send: catch where your directness might read as rude — then soften it."
    >
      <textarea
        className="field min-h-[96px]"
        placeholder="Paste the message you're about to send…"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          className="btn-primary"
          disabled={loading || !text.trim()}
          onClick={() => run({ text, relationship: prefs.relationship })}
        >
          Check before sending
        </button>
        <button className="btn-ghost" onClick={() => setText(CLARITY_EXAMPLE)}>
          Try an example
        </button>
        {loading && <Spinner />}
      </div>

      {error && <div className="mt-4"><ErrorNote message={error} /></div>}

      {data && (
        <ResultBlock className="mt-4 space-y-3">
          <div className="flex items-center gap-2">
            <Pill tint={riskTint}>Misread risk: {data.riskLevel}</Pill>
          </div>
          <p className="text-sm text-foreground/80">{data.summary}</p>
          {data.flags?.length > 0 && (
            <ul className="space-y-2">
              {data.flags.map((f, i) => (
                <li key={i} className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-2.5 text-sm">
                  <span className="font-medium">"{f.quote}"</span>
                  <div className="text-muted-foreground">{f.issue}</div>
                  <div className="mt-1 flex items-start gap-1.5">
                    <Check className="size-4 shrink-0 translate-y-0.5 text-success" /> {f.fix}
                  </div>
                </li>
              ))}
            </ul>
          )}
          {data.softenedVersion && (
            <div className="rounded-2xl border border-primary/30 bg-primary/5 p-3">
              <div className="mb-1 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wide text-primary">Softened version</span>
                <div className="flex items-center gap-1.5">
                  <SpeakButton text={data.softenedVersion} />
                  <CopyButton text={data.softenedVersion} />
                </div>
              </div>
              <p className="text-[15px]">{data.softenedVersion}</p>
            </div>
          )}
        </ResultBlock>
      )}
    </FeatureCard>
  );
}

function BrainDump({ prefs }: { prefs: Prefs }) {
  const [text, setText] = useState("");
  const [listening, setListening] = useState(false);
  const [micSupported, setMicSupported] = useState(false);
  const recRef = useRef<any>(null);
  const { data, loading, error, run } = useApi<BrainDumpResult>("/api/braindump");

  useEffect(() => {
    setMicSupported(!!(( window as any).SpeechRecognition || (window as any).webkitSpeechRecognition));
    return () => { recRef.current?.stop(); };
  }, []);

  function startListening() {
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) return;
    const rec: any = new SR();
    rec.continuous = true;
    rec.interimResults = true;
    rec.lang = "en-US";
    rec.onresult = (e: any) => {
      let transcript = "";
      for (let i = 0; i < e.results.length; i++) {
        transcript += e.results[i][0].transcript;
      }
      setText(transcript);
    };
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    rec.start();
    recRef.current = rec;
    setListening(true);
  }

  function stopListening() {
    recRef.current?.stop();
    setListening(false);
  }

  const assembled = data
    ? `Subject: ${data.subject}\n\n${data.greeting}\n\n${data.body}\n\n${data.bullets
        .map((b) => `• ${b}`)
        .join("\n")}\n\n${data.closing}\n\n${data.signoff}`
    : "";

  return (
    <FeatureCard
      icon={BrainCircuit}
      title="Brain Dump Organizer"
      subtitle="Ramble everything out. Bridge AI untangles it into a clear, prioritized message."
    >
      <div className="relative">
        <textarea
          className="field min-h-[120px] pr-12"
          placeholder="Dump every chaotic thought here — order and grammar don't matter…"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        {micSupported && (
          <button
            type="button"
            onClick={listening ? stopListening : startListening}
            className={`absolute right-3 top-3 rounded-xl p-2 transition ${
              listening
                ? "bg-rose-500/20 text-rose-500 hover:bg-rose-500/30"
                : "bg-secondary text-muted-foreground hover:bg-accent hover:text-primary"
            }`}
            aria-label={listening ? "Stop voice input" : "Start voice input"}
            title={listening ? "Stop speaking" : "Speak your thoughts"}
          >
            {listening ? <MicOff className="size-4" /> : <Mic className="size-4" />}
          </button>
        )}
      </div>
      {listening && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-500"
        >
          <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-rose-500" />
          Listening… speak your thoughts, then click stop.
        </motion.p>
      )}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          className="btn-primary"
          disabled={loading || !text.trim()}
          onClick={() => run({ text, relationship: prefs.relationship })}
        >
          Untangle it
        </button>
        <button className="btn-ghost" onClick={() => setText(BRAINDUMP_EXAMPLE)}>
          Try an example
        </button>
        {loading && <Spinner />}
      </div>

      {error && <div className="mt-4"><ErrorNote message={error} /></div>}

      {data && (
        <ResultBlock className="mt-4 space-y-2 rounded-2xl border border-border bg-secondary/50 p-4">
          <div className="flex items-center justify-between">
            <div className="text-sm font-semibold text-foreground">Subject: {data.subject}</div>
            <div className="flex items-center gap-1.5">
              <SpeakButton text={assembled} />
              <CopyButton text={assembled} />
            </div>
          </div>
          <p className="text-[15px]">{data.greeting}</p>
          <p className="text-[15px]">{data.body}</p>
          <ul className="ml-1 space-y-1">
            {data.bullets.map((b, i) => (
              <li key={i} className="flex items-start gap-2 text-[15px]">
                <span className="mt-0.5 text-primary">•</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
          <p className="text-[15px]">{data.closing}</p>
          <p className="text-[15px] text-muted-foreground">{data.signoff}</p>
        </ResultBlock>
      )}
    </FeatureCard>
  );
}
