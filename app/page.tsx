"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ScanSearch,
  PenLine,
  ShieldCheck,
  ArrowRight,
  Check,
  Brain,
  MessageCircle,
  Frown,
  ArrowDown,
  ArrowLeftRight,
  type LucideIcon,
} from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { Reveal } from "@/components/Reveal";

const MODES: {
  icon: LucideIcon;
  title: string;
  tag: string;
  blurb: string;
  features: string[];
}[] = [
  {
    icon: ScanSearch,
    title: "Decode",
    tag: "Understand the world",
    blurb: "See what a message literally says vs. what it really means — tone, emotion, and hidden subtext, decoded.",
    features: ["Tone Decoder", "Idiom Catcher", "Overwhelm Summarizer"],
  },
  {
    icon: PenLine,
    title: "Express",
    tag: "Interact with the world",
    blurb: "Turn blunt, honest thoughts into warm messages that keep your meaning — and catch tone risks before you send.",
    features: ["Response Co-Pilot", "Brain Dump Organizer", "Clarity Checker"],
  },
  {
    icon: ShieldCheck,
    title: "Prepare",
    tag: "Protect your peace",
    blurb: "Rehearse hard conversations in a safe space, track your social battery, and get 1-tap replies on burnout days.",
    features: ["Scenario Simulator", "Social Battery", "Preferences"],
  },
];

const STEPS = [
  { n: "01", title: "Paste or highlight", text: "Drop in a confusing message — or highlight text on any page with the browser extension." },
  { n: "02", title: "Bridge AI translates", text: "It decodes the hidden tone, or reshapes your reply, using Grok's nuanced language understanding." },
  { n: "03", title: "Communicate with calm", text: "Get a clear, kind result you can copy and send — with far less guessing and anxiety." },
];

export default function Landing() {
  return (
    <main className="relative overflow-hidden">
      <SiteHeader variant="landing" />

      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section className="container relative pb-16 pt-32 sm:pt-40">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="chip mb-5 border border-border bg-secondary/60 text-foreground/70 backdrop-blur"
            >
              <span className="h-2 w-2 rounded-full bg-success" /> Track 03 · AI that actually helps people
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="font-display text-4xl font-light leading-[1.08] tracking-tight sm:text-6xl"
            >
              The bridge between
              <br />
              <span className="text-gradient font-normal">how you think</span> and
              <br />
              how the world reads it.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="mt-6 max-w-xl text-lg text-muted-foreground"
            >
              Bridge AI is a calm communication copilot for neurodivergent minds. It decodes
              hidden tone, smooths your replies, and helps you rehearse hard conversations —
              so digital communication costs less energy and anxiety.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Link href="/app" className="btn-primary px-7 py-3 text-base">
                Try Bridge AI free <ArrowRight className="size-4" />
              </Link>
              <a href="#how" className="btn-ghost px-6 py-3 text-base">
                See how it works
              </a>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-5 flex items-center gap-1.5 text-sm text-muted-foreground"
            >
              <Check className="size-4 text-success" /> No sign-up · Works offline in demo mode · Private by design
            </motion.p>
          </div>

          <BridgeMotif />
        </div>
      </section>

      {/* ── The "magic moment" example card ───────────────────────────────── */}
      <section className="container pb-20">
        <Reveal>
          <div className="glass-card mx-auto max-w-3xl rounded-3xl p-6 sm:p-8">
            <div className="mb-4 text-center text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              The message you received
            </div>
            <div className="mx-auto max-w-md rounded-2xl bg-secondary/70 p-4 text-center text-[15px] italic">
              “Take your time, I guess. It's not like this was due yesterday or anything.”
            </div>

            <div className="my-5 flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <span className="h-px w-12 bg-border" /> Bridge AI decodes <ArrowDown className="size-4" />{" "}
              <span className="h-px w-12 bg-border" />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-border bg-card p-4">
                <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Literal meaning
                </div>
                <p className="text-[15px]">You're allowed to take more time.</p>
              </div>
              <div className="rounded-2xl border border-primary/30 bg-primary/5 p-4">
                <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-primary">
                  Implied tone
                </div>
                <p className="text-[15px]">They're frustrated and actually want it soon.</p>
                <span className="chip mt-2 bg-warm/15 text-warm-foreground/90">
                  <Frown className="size-3.5" /> Masked frustration
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── The problem ───────────────────────────────────────────────────── */}
      <section className="container py-12">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-light sm:text-4xl">
            Communication wasn't built for <span className="text-gradient font-normal">every brain.</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Neurotypical messages are full of idioms, sarcasm, and implied tone. For many autistic
            and ADHD people, decoding that subtext is constant, exhausting work — and being honest
            and direct gets misread as “rude.” Bridge AI carries that load for you.
          </p>
        </Reveal>
      </section>

      {/* ── Three modes ───────────────────────────────────────────────────── */}
      <section className="container py-12">
        <Reveal className="mb-10 text-center">
          <span className="chip bg-accent text-accent-foreground">Three calm modes</span>
          <h2 className="mt-4 font-display text-3xl font-light sm:text-4xl">One ecosystem, end to end</h2>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {MODES.map((m, i) => (
            <Reveal key={m.title} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="glass-card glass-card-hover h-full rounded-3xl p-6"
              >
                <div
                  className="mb-4 grid h-14 w-14 place-items-center rounded-2xl text-primary-foreground"
                  style={{ background: "var(--gradient-hero)" }}
                >
                  <m.icon className="size-6" strokeWidth={1.75} />
                </div>
                <div className="text-xs font-semibold uppercase tracking-wide text-primary">{m.tag}</div>
                <h3 className="mt-1 font-display text-2xl font-normal">{m.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{m.blurb}</p>
                <ul className="mt-4 space-y-1.5">
                  {m.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <Check className="size-4 shrink-0 text-primary" /> {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── How it works ──────────────────────────────────────────────────── */}
      <section id="how" className="container scroll-mt-24 py-16">
        <Reveal className="mb-10 text-center">
          <h2 className="font-display text-3xl font-light sm:text-4xl">How it works</h2>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.1}>
              <div className="card h-full">
                <div className="text-gradient font-display text-4xl font-light">{s.n}</div>
                <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Final CTA ─────────────────────────────────────────────────────── */}
      <section className="container py-16">
        <Reveal>
          <div
            className="relative overflow-hidden rounded-3xl p-10 text-center text-primary-foreground sm:p-16"
            style={{ background: "var(--gradient-aurora)" }}
          >
            <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/20 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-12 -left-8 h-48 w-48 rounded-full bg-white/10 blur-3xl" />
            <h2 className="relative font-display text-3xl font-light sm:text-4xl">
              Technology should make the digital world accessible to everyone.
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl text-white/90">
              Try Bridge AI now — it works instantly, no account needed.
            </p>
            <Link
              href="/app"
              className="relative mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-8 py-3 text-base font-semibold text-primary shadow-float transition hover:scale-[1.03] active:scale-95"
            >
              Open the app <ArrowRight className="size-4" />
            </Link>
          </div>
        </Reveal>
      </section>

      <footer className="container pb-12 text-center text-xs text-muted-foreground">
        Built for Track 03 · AI That Actually Helps People · Supporting the Akhil Autism Foundation
      </footer>
    </main>
  );
}

/* ── Animated hero motif: two minds, bridged ──────────────────────────────── */
function BridgeMotif() {
  const reduce = useReducedMotion();
  return (
    <div className="relative mx-auto aspect-square w-full max-w-md">
      {/* glow */}
      <div className="absolute inset-8 rounded-full bg-primary/20 blur-3xl" />

      <motion.div
        className="glass-card absolute inset-0 rounded-[2.5rem]"
        animate={reduce ? {} : { y: [0, -10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg viewBox="0 0 400 400" className="h-full w-full">
          <defs>
            <linearGradient id="bridge" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="hsl(var(--primary))" />
              <stop offset="100%" stopColor="hsl(var(--primary-glow))" />
            </linearGradient>
          </defs>

          {/* connecting bridge curve */}
          <motion.path
            d="M 90 250 Q 200 120 310 250"
            fill="none"
            stroke="url(#bridge)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="6 10"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.6, ease: "easeInOut" }}
          />
          {/* travelling pulse along the bridge */}
          {!reduce && (
            <motion.circle r="6" fill="hsl(var(--primary-glow))">
              <animateMotion dur="3.5s" repeatCount="indefinite" path="M 90 250 Q 200 120 310 250" />
            </motion.circle>
          )}

          {/* two "minds" */}
          <Node cx={90} cy={250} Icon={Brain} delay={0.2} reduce={reduce} />
          <Node cx={310} cy={250} Icon={MessageCircle} delay={0.4} reduce={reduce} />
        </svg>

        <div className="absolute bottom-6 left-0 right-0 flex items-center justify-center gap-2 text-muted-foreground">
          <span className="font-display text-xs tracking-widest sm:text-sm">NEURODIVERGENT</span>
          <ArrowLeftRight className="size-4" />
          <span className="font-display text-xs tracking-widest sm:text-sm">NEUROTYPICAL</span>
        </div>
      </motion.div>
    </div>
  );
}

function Node({
  cx,
  cy,
  Icon,
  delay,
  reduce,
}: {
  cx: number;
  cy: number;
  Icon: LucideIcon;
  delay: number;
  reduce: boolean | null;
}) {
  return (
    <motion.g
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay, type: "spring", stiffness: 200, damping: 16 }}
    >
      <motion.circle
        cx={cx}
        cy={cy}
        r="44"
        fill="hsl(var(--card))"
        stroke="hsl(var(--primary) / 0.4)"
        strokeWidth="2"
        animate={reduce ? {} : { r: [44, 48, 44] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay }}
      />
      <foreignObject x={cx - 18} y={cy - 18} width="36" height="36">
        <div className="flex h-9 w-9 items-center justify-center text-primary">
          <Icon className="size-7" strokeWidth={1.75} />
        </div>
      </foreignObject>
    </motion.g>
  );
}
