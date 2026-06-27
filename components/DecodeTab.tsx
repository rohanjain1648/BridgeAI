"use client";

import { useState } from "react";
import { ScanText, MessageSquareQuote, ListChecks, Lightbulb, Square, Check } from "lucide-react";
import { useApi, Spinner, ErrorNote, CopyButton, SpeakButton, FeatureCard, Pill, ResultBlock } from "./ui";
import type { Prefs } from "@/lib/store";
import type { Relationship } from "@/lib/prompts";

type DecodeResult = {
  literal: string;
  impliedTone: string;
  emotion: string;
  confidence: string;
  suggestedReplies: string[];
  note: string;
};

type IdiomResult = { idioms: { phrase: string; meaning: string }[] };

type SummaryResult = { summary: string; vibe: string; actionItems: string[] };

const DECODE_EXAMPLE = "Take your time, I guess. It's not like this was due yesterday or anything.";
const IDIOM_EXAMPLE =
  "Let's circle back after you bite the bullet on the budget — just read between the lines on what finance wants and we'll touch base.";
const SUMMARY_EXAMPLE =
  "Hey, so I was thinking about the launch and there are a bunch of moving parts. The design isn't final but marketing needs assets by Thursday, and also legal hasn't signed off on the copy yet which is kind of blocking everything, oh and can you let me know if you're even available next week because if not we need a plan B, anyway let me know your thoughts when you get a sec, no rush but also kind of a rush lol.";

export function DecodeTab({ prefs }: { prefs: Prefs }) {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <ToneDecoder relationship={prefs.relationship} />
      <OverwhelmSummarizer />
      <div className="lg:col-span-2">
        <IdiomCatcher />
      </div>
    </div>
  );
}

function ConfidenceTint(c: string): string {
  const v = c.toLowerCase();
  if (v.includes("high")) return "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400";
  if (v.includes("low")) return "bg-amber-500/15 text-amber-600 dark:text-amber-400";
  return "bg-accent text-accent-foreground";
}

function ToneDecoder({ relationship }: { relationship: Relationship }) {
  const [text, setText] = useState("");
  const { data, loading, error, run } = useApi<DecodeResult>("/api/decode");

  return (
    <FeatureCard
      icon={ScanText}
      title="Tone Decoder"
      subtitle="Paste a confusing message. See what it literally says vs. what it might mean."
    >
      <textarea
        className="field min-h-[96px]"
        placeholder="e.g. “Take your time, I guess…”"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button className="btn-primary" disabled={loading || !text.trim()} onClick={() => run({ text, relationship })}>
          Decode tone
        </button>
        <button className="btn-ghost" onClick={() => setText(DECODE_EXAMPLE)}>
          Try an example
        </button>
        {loading && <Spinner />}
      </div>

      {error && <div className="mt-4"><ErrorNote message={error} /></div>}

      {data && (
        <ResultBlock className="mt-4 space-y-3">
          <div className="rounded-2xl border border-border bg-secondary/50 p-3">
            <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Literal meaning
            </div>
            <p className="text-[15px]">{data.literal}</p>
          </div>
          <div className="rounded-2xl border border-primary/30 bg-primary/5 p-3">
            <div className="mb-1 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wide text-primary">Likely implied tone</span>
              <div className="flex items-center gap-1.5">
                <Pill tint={ConfidenceTint(data.confidence)}>Confidence: {data.confidence}</Pill>
                <SpeakButton text={data.impliedTone} />
              </div>
            </div>
            <p className="text-[15px]">{data.impliedTone}</p>
            <div className="mt-2">
              <Pill tint="bg-card text-primary border border-primary/20">Emotion: {data.emotion}</Pill>
            </div>
          </div>
          {data.suggestedReplies?.length > 0 && (
            <div>
              <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Safe replies you could send
              </div>
              <div className="space-y-2">
                {data.suggestedReplies.map((r, i) => (
                  <div key={i} className="flex items-start justify-between gap-2 rounded-xl bg-secondary p-2.5">
                    <span className="text-sm">{r}</span>
                    <CopyButton text={r} />
                  </div>
                ))}
              </div>
            </div>
          )}
          {data.note && (
            <p className="flex items-start gap-1.5 text-xs italic text-muted-foreground">
              <Lightbulb className="size-3.5 shrink-0 translate-y-0.5" /> {data.note}
            </p>
          )}
        </ResultBlock>
      )}
    </FeatureCard>
  );
}

function OverwhelmSummarizer() {
  const [text, setText] = useState("");
  const { data, loading, error, run } = useApi<SummaryResult>("/api/summarize");

  return (
    <FeatureCard
      icon={ListChecks}
      title="Overwhelm Summarizer"
      subtitle="Turn a wall of text into a 2-line TL;DR, the vibe, and clear action items."
    >
      <textarea
        className="field min-h-[96px]"
        placeholder="Paste a long email or group-chat dump…"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button className="btn-primary" disabled={loading || !text.trim()} onClick={() => run({ text })}>
          Summarize
        </button>
        <button className="btn-ghost" onClick={() => setText(SUMMARY_EXAMPLE)}>
          Try an example
        </button>
        {loading && <Spinner />}
      </div>

      {error && <div className="mt-4"><ErrorNote message={error} /></div>}

      {data && (
        <ResultBlock className="mt-4 space-y-3">
          <div className="rounded-2xl border border-border bg-secondary/50 p-3">
            <div className="mb-1 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">TL;DR</span>
              <SpeakButton text={data.summary} />
            </div>
            <p className="text-[15px]">{data.summary}</p>
          </div>
          <Pill tint="bg-accent text-accent-foreground">Vibe: {data.vibe}</Pill>
          {data.actionItems?.length > 0 && (
            <div>
              <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Action items
              </div>
              <ul className="space-y-1.5">
                {data.actionItems.map((a, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <Square className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </ResultBlock>
      )}
    </FeatureCard>
  );
}

function IdiomCatcher() {
  const [text, setText] = useState("");
  const { data, loading, error, run } = useApi<IdiomResult>("/api/idioms");

  function highlighted() {
    if (!data?.idioms?.length || !text) return text;
    let html = escapeHtml(text);
    for (const { phrase, meaning } of data.idioms) {
      const re = new RegExp(`(${escapeRegExp(escapeHtml(phrase))})`, "gi");
      html = html.replace(re, `<mark class="idiom" title="${escapeHtml(meaning)}">$1</mark>`);
    }
    return html;
  }

  return (
    <FeatureCard
      icon={MessageSquareQuote}
      title="Idiom Catcher"
      subtitle="Spot idioms, sarcasm, and figures of speech — with their plain meaning on hover."
    >
      <textarea
        className="field min-h-[80px]"
        placeholder="Paste text with idioms like “bite the bullet” or “circle back”…"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button className="btn-primary" disabled={loading || !text.trim()} onClick={() => run({ text })}>
          Catch idioms
        </button>
        <button className="btn-ghost" onClick={() => setText(IDIOM_EXAMPLE)}>
          Try an example
        </button>
        {loading && <Spinner />}
      </div>

      {error && <div className="mt-4"><ErrorNote message={error} /></div>}

      {data && (
        <ResultBlock className="mt-4 space-y-3">
          {data.idioms.length === 0 ? (
            <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Check className="size-4 text-success" /> No idioms or figurative language detected. This text reads
              literally.
            </p>
          ) : (
            <>
              <div
                className="rounded-2xl border border-border bg-secondary/50 p-3 text-[15px] leading-relaxed"
                dangerouslySetInnerHTML={{ __html: highlighted() }}
              />
              <div className="grid gap-2 sm:grid-cols-2">
                {data.idioms.map((it, i) => (
                  <div key={i} className="rounded-xl bg-secondary p-2.5">
                    <div className="text-sm font-semibold text-foreground">“{it.phrase}”</div>
                    <div className="text-sm text-muted-foreground">{it.meaning}</div>
                  </div>
                ))}
              </div>
            </>
          )}
        </ResultBlock>
      )}
    </FeatureCard>
  );
}

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
function escapeRegExp(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
