# 🌉 Bridge AI — The Neurodivergent Communication Copilot

> **Track 03 · AI That Actually Helps People** — built to support the **Akhil Autism Foundation**.

*Decode the world · Express yourself · Protect your peace.*

---

## 💡 Inspiration

Digital communication wasn't designed for every brain. Neurotypical messages are full
of idioms, sarcasm, passive-aggression, and implied tone — and for autistic and ADHD
people, decoding that hidden subtext is constant, exhausting cognitive work. It leads to
anxiety, social friction, and **communication burnout**. And there's a cruel double bind:
when neurodivergent people reply honestly and directly, they're often misread as "rude."

When we learned this hackathon's funds support the **Akhil Autism Foundation**, we didn't
want to build a theme — we wanted to build a tool that community could actually use
tomorrow. So we built a real-time **translation layer** between neurodivergent and
neurotypical communication styles.

## ✅ What it does

Bridge AI is a **web app + Chrome extension** organized into three calm, sensory-friendly
modes — **8 working features** in total:

**🔍 Decode — understand the world**
- **Tone Decoder** — splits a confusing message into *literal meaning* vs *implied tone*, with the sender's likely emotion, a confidence level, and safe ready-to-send replies.
- **Idiom Catcher** — highlights idioms/sarcasm inline with plain meanings on hover.
- **Overwhelm Summarizer** — collapses a wall of text into a TL;DR, the "vibe," and concrete action items.

**✍️ Express — interact with the world**
- **Response Co-Pilot** — turns a blunt, honest thought into a warm message that keeps your meaning and boundaries.
- **Brain Dump Organizer** — untangles chaotic, rambling thoughts into a clear, prioritized message (executive-dysfunction helper).
- **Outbound Clarity Checker** — flags where your directness might read as cold *before* you hit send, and offers a softened version.

**🛡️ Prepare — protect your peace**
- **Scenario Simulator** — a safe space to rehearse hard conversations; the AI role-plays the other person and coaches you.
- **Social Battery Tracker** — a Green/Yellow/Red check-in; on "Burnout Mode" it hands you 1-tap, boundary-protecting replies.

The **Chrome extension** brings Decode, Idioms, and TL;DR to any page — highlight a message
in Gmail, Discord, or WhatsApp Web and a floating panel breaks it down instantly.

## 🛠️ How we built it

- **Frontend & app:** Next.js 14 (App Router), TypeScript, Tailwind CSS — a tabbed dashboard with a sensory-friendly palette, generous spacing, and `prefers-reduced-motion` support.
- **AI engine:** **Grok (xAI)** via an OpenAI-compatible API, behind a provider-agnostic layer (`lib/ai.ts`) with strict-JSON parsing and per-feature tuned system prompts (`lib/prompts.ts`).
- **API:** one Next.js route per feature (`/api/decode`, `/api/respond`, `/api/simulate`, …) returning structured JSON the UI renders directly.
- **Extension:** Chrome Manifest V3 (vanilla JS). A content script detects text selections and renders the panel; the service worker owns the network calls to dodge page CSP/CORS — and reuses the exact same API routes as the web app.
- **State & privacy:** local-first — preferences and social battery live in the browser's `localStorage`. No account, no analytics.
- **Zero-config demo mode:** with no API key, every feature falls back to deterministic heuristic responses, so the app is fully clickable offline.

## 🧗 Challenges we ran into

- **Nuance without condescension.** The hardest part wasn't code — it was the prompts. Early versions sounded patronizing or robotic. We rewrote them to be warm, honest about uncertainty, and to *never put words in the user's mouth* they wouldn't actually say.
- **Getting reliable structured output.** LLMs sometimes wrap JSON in prose or code fences. We built a tolerant parser (strip fences → parse → extract first JSON block) plus JSON-mode requests so the UI never breaks on a malformed response.
- **Extension network restrictions.** Fetching the API directly from a content script hit page CSP/CORS walls. We moved all network calls into the MV3 service worker, which holds the host permissions.
- **Demo reliability.** Live AI can be slow or flaky on stage. We made demo mode a first-class fallback so the product *never shows a dead spinner* in front of judges.

## 🏆 Accomplishments we're proud of

- All **8 planned features actually work** — not mockups.
- A genuinely **shippable** build: it compiles cleanly, runs locally with one command, and the Chrome extension loads as-is.
- Built **with** neurodivergent framing (spoons, sensory load, burnout) rather than a generic chatbot bolted onto a problem.
- The **demo never hard-fails** — a deliberate engineering choice, not an accident.

## 📚 What we learned

- For accessibility tools, **tone and respect are features**, and they live almost entirely in prompt design.
- Meeting users *inside the apps they already use* (via the extension) matters more than another dashboard to check.
- Graceful degradation (demo mode) is worth building early — it de-risked both development and the live demo.

## 🚀 What's next

- **Supabase accounts** → saved communication profiles (e.g. "talking to my boss" vs "talking to my friend").
- **Voice input** for the Brain Dump Organizer.
- **Shared presets** for caregivers/therapists to set up alongside the user.
- A **mobile keyboard** so Bridge AI works in any app, not just the browser.
- Co-design and user testing with the **Akhil Autism Foundation** community.

## 🧰 Built with

`next.js` · `typescript` · `tailwindcss` · `grok` · `xai` · `chrome-extension` · `manifest-v3` · `react`

## 🔗 Links

- **Repo:** _add your GitHub URL_
- **Live demo:** _add your Vercel URL_
- **Demo video:** _add your video URL_

### Try it locally
```bash
npm install
npm run dev          # → http://localhost:3000 (works instantly in demo mode)
# add XAI_API_KEY to .env.local for full Grok-powered nuance
```
