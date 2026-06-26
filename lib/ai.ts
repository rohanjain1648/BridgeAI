/**
 * Bridge AI — AI provider layer.
 *
 * Talks to Grok (xAI), which exposes an OpenAI-compatible Chat Completions API.
 * If no API key is configured, every call falls back to DEMO MODE: fast,
 * deterministic heuristic responses so the whole app works offline (great for
 * developing on a plane and for a zero-risk live demo).
 */

import { demoFor } from "./demo";

const BASE_URL = process.env.XAI_BASE_URL || "https://api.x.ai/v1";
const MODEL = process.env.XAI_MODEL || "grok-3";

export function getApiKey(): string | undefined {
  return process.env.XAI_API_KEY || process.env.GROK_API_KEY || undefined;
}

export function isDemoMode(): boolean {
  return !getApiKey();
}

export type ChatMessage = { role: "system" | "user" | "assistant"; content: string };

type ChatOptions = {
  /** A stable id for the feature, used to pick a demo response when no key. */
  demoKey: string;
  /** Arbitrary input echoed to the demo generator. */
  demoInput?: unknown;
  temperature?: number;
  /** Ask the model to return strict JSON. */
  json?: boolean;
};

/**
 * Low-level chat call. Returns the assistant's raw string content.
 */
export async function chat(messages: ChatMessage[], opts: ChatOptions): Promise<string> {
  const apiKey = getApiKey();

  if (!apiKey) {
    // Demo mode — no network, deterministic.
    return JSON.stringify(demoFor(opts.demoKey, opts.demoInput));
  }

  const body: Record<string, unknown> = {
    model: MODEL,
    messages,
    temperature: opts.temperature ?? 0.4,
  };
  if (opts.json) {
    body.response_format = { type: "json_object" };
  }

  const res = await fetch(`${BASE_URL}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify(body),
    // Don't cache AI responses.
    cache: "no-store",
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`xAI API error ${res.status}: ${detail.slice(0, 500)}`);
  }

  const data = await res.json();
  const content: string | undefined = data?.choices?.[0]?.message?.content;
  if (!content) {
    throw new Error("xAI API returned an empty response.");
  }
  return content;
}

/**
 * Chat call that returns parsed JSON of type T. Works in both live and demo mode.
 * Tolerates models that wrap JSON in prose or code fences.
 */
export async function chatJSON<T>(
  systemPrompt: string,
  userPrompt: string,
  opts: { demoKey: string; demoInput?: unknown; temperature?: number },
): Promise<T> {
  const raw = await chat(
    [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ],
    { ...opts, json: true },
  );
  return parseJSON<T>(raw);
}

/**
 * Multi-turn chat returning plain text (used by the Scenario Simulator).
 */
export async function chatText(
  messages: ChatMessage[],
  opts: { demoKey: string; demoInput?: unknown; temperature?: number },
): Promise<string> {
  const raw = await chat(messages, opts);
  // In demo mode the simulator returns a JSON envelope; unwrap a `reply` field.
  if (isDemoMode()) {
    try {
      const obj = JSON.parse(raw);
      if (obj && typeof obj.reply === "string") return obj.reply;
    } catch {
      /* fall through */
    }
  }
  return raw;
}

export function parseJSON<T>(raw: string): T {
  // Strip code fences if present.
  let text = raw.trim();
  if (text.startsWith("```")) {
    text = text.replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/, "").trim();
  }
  try {
    return JSON.parse(text) as T;
  } catch {
    // Last resort: extract the first {...} or [...] block.
    const match = text.match(/[[{][\s\S]*[\]}]/);
    if (match) {
      return JSON.parse(match[0]) as T;
    }
    throw new Error("Could not parse AI response as JSON.");
  }
}

export const aiMeta = {
  get model() {
    return MODEL;
  },
  get baseUrl() {
    return BASE_URL;
  },
};
