/**
 * Demo-mode response generator.
 *
 * When no Grok API key is configured, Bridge AI uses these deterministic,
 * heuristic responses so every feature is fully clickable offline. They are
 * intentionally decent-but-clearly-templated — add a real key for nuanced AI.
 */
import { findIdioms } from "./idioms";

function text(input: unknown): string {
  if (typeof input === "string") return input;
  if (input && typeof input === "object" && "text" in (input as any)) {
    return String((input as any).text ?? "");
  }
  return String(input ?? "");
}

const PASSIVE_MARKERS = [
  "i guess",
  "whatever you think",
  "it's fine",
  "no worries",
  "if you want",
  "take your time",
  "no rush",
  "sure...",
  "k.",
  "fine.",
  "as you wish",
  "do what you want",
];

const BLUNT_MARKERS = ["no.", "wrong", "that's incorrect", "i didn't", "you should have", "obviously", "just", "actually,"];

export function demoFor(key: string, input: unknown): unknown {
  const t = text(input);
  const lower = t.toLowerCase();
  const seemsPassive = PASSIVE_MARKERS.some((m) => lower.includes(m));

  switch (key) {
    case "decode": {
      return {
        literal: t
          ? `Word-for-word, they are saying: "${t.trim()}". On the surface this reads as a neutral, factual statement.`
          : "There's no clear literal request here — it's mostly social signaling.",
        impliedTone: seemsPassive
          ? "There's likely some hidden frustration or disappointment. Phrases like this often mean the opposite of their literal wording."
          : "The tone reads as fairly genuine and neutral. There isn't strong evidence of hidden sarcasm here.",
        emotion: seemsPassive ? "Frustrated / disappointed (masked as polite)" : "Neutral / sincere",
        confidence: seemsPassive ? "Medium" : "Medium-High",
        suggestedReplies: [
          "Thanks for flagging this — I want to make sure I've got it right. Did you mean you'd like this sooner?",
          "Got it. Just to confirm so I don't misread: is there a deadline you have in mind?",
        ],
        note: "Demo mode: add a Grok API key for a deeper, context-aware read.",
      };
    }

    case "idioms": {
      const hits = findIdioms(t);
      const seen = new Set<string>();
      const idioms = hits
        .filter((h) => (seen.has(h.phrase) ? false : (seen.add(h.phrase), true)))
        .map((h) => ({ phrase: h.phrase, meaning: h.meaning }));
      return { idioms };
    }

    case "summarize": {
      const sentences = t.split(/[.!?]\s+/).filter(Boolean);
      return {
        summary:
          sentences.slice(0, 2).join(". ").slice(0, 240) ||
          "This message is mostly context with one underlying request.",
        vibe: seemsPassive ? "Slightly tense / urgent under a polite surface" : "Informational and calm",
        actionItems: [
          "Reply to confirm you've read it",
          sentences.length > 3 ? "Identify the one true deadline buried in the text" : "Decide yes/no on the main ask",
          "Note anything you need from them before you can act",
        ],
      };
    }

    case "respond": {
      return {
        rewrite: t
          ? `I really appreciate you reaching out. ${capitalize(
              softEnding(t),
            )} I'd love to find a way that works for both of us — could we figure out the timing together?`
          : "Thanks so much for thinking of me! I'd love to stay connected. Could we find a time that feels comfortable for both of us?",
        note: "Softened for warmth and clarity while keeping your meaning. (Demo mode template.)",
        alternatives: [
          "Warmer: I'd genuinely love to — I'm just low on energy right now, so could we aim for later this week?",
          "Briefer: Thanks! I can't make this one, but I'd love a raincheck soon.",
        ],
      };
    }

    case "braindump": {
      const bits = t
        .split(/[,.\n;]+/)
        .map((s) => s.trim())
        .filter((s) => s.length > 3)
        .slice(0, 5);
      return {
        subject: bits[0] ? capitalize(bits[0]).slice(0, 60) : "Quick update",
        greeting: "Hi there,",
        body:
          "I wanted to share a few things in an organized way so nothing gets lost:",
        bullets: bits.length
          ? bits.map((b) => capitalize(b))
          : ["First point", "Second point", "What I need from you"],
        closing: "Thanks so much for your patience — let me know if anything needs clarifying!",
        signoff: "Best,",
      };
    }

    case "clarity": {
      const risky = BLUNT_MARKERS.filter((m) => lower.includes(m));
      const riskLevel = risky.length >= 2 ? "high" : risky.length === 1 ? "medium" : "low";
      return {
        riskLevel,
        summary:
          riskLevel === "low"
            ? "This reads clearly and shouldn't be misread as rude."
            : "This is efficient and direct — a neurotypical reader might perceive it as blunt or cold.",
        flags: risky.map((m) => ({
          quote: m,
          issue: "Can read as abrupt or critical without softening.",
          fix: "Add a brief acknowledgement or a softener like 'just to check' before this.",
        })),
        softenedVersion: t
          ? `Thanks for this! ${capitalize(softEnding(t))} Let me know if I've misunderstood anything.`
          : "",
      };
    }

    case "simulate": {
      return {
        reply: seemsPassive
          ? "Okay... I mean, if that's what works for you. I just thought we'd agreed on something sooner."
          : "Thanks for telling me — I appreciate you being upfront. What would help right now?",
        feedback:
          "You were clear and honest, which is great. To land even softer, you could name a feeling ('I'm feeling overwhelmed') before the ask.",
      };
    }

    default:
      return { message: "Demo mode response.", input: t };
  }
}

function capitalize(s: string): string {
  if (!s) return s;
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function softEnding(s: string): string {
  const trimmed = s.trim().replace(/[.!]+$/, "");
  return trimmed.endsWith("?") ? trimmed : trimmed + ".";
}
