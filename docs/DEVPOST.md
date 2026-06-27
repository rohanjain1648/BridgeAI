# Bridge AI — The Neurodivergent Communication Copilot

> **Track 03 · AI That Actually Helps People** — built to support the **Akhil Autism Foundation**.

*Decode the world · Express yourself · Protect your peace.*

---

## Inspiration

Digital communication wasn't designed for every brain. Neurotypical messages are full
of idioms, sarcasm, passive-aggression, and implied tone — and for autistic and ADHD
people, decoding that hidden subtext is constant, exhausting cognitive work. It leads to
anxiety, social friction, and **communication burnout**. And there's a cruel double bind:
when neurodivergent people reply honestly and directly, they're often misread as "rude."

When we learned this hackathon's funds support the **Akhil Autism Foundation**, we didn't
want to build a theme — we wanted to build a tool that community could actually use
tomorrow. So we built a real-time **translation layer** between neurodivergent and
neurotypical communication styles — and then kept going until the tool itself was
genuinely accessible to the people it serves.

## What it does

Bridge AI is a **web app + Chrome extension** organized into three calm, sensory-friendly
modes, with **13 working features** total:

**Decode — understand the world**
- **Tone Decoder** — splits a confusing message into *literal meaning* vs *implied tone*, with the sender's likely emotion, a confidence level, and safe ready-to-send replies. Each result has a **Read Aloud** button so you can hear the decoded meaning instead of re-reading it.
- **Idiom Catcher** — highlights idioms and sarcasm inline with plain meanings on hover.
- **Overwhelm Summarizer** — collapses a wall of text into a TL;DR, the "vibe," and concrete action items. The TL;DR is readable aloud with one tap.

**Express — interact with the world**
- **Response Co-Pilot** — turns a blunt, honest thought into a warm message that keeps your meaning and boundaries. Includes a **Tone Dial** (Gentle & Warm ↔ Brief & Direct) so you can nudge the register and regenerate without retyping anything.
- **Brain Dump Organizer** — speak or type your chaotic thoughts; Bridge AI untangles them into a clear, prioritized email. The **voice input** (Web Speech API) is built directly into the textarea — tap the mic, talk, tap stop.
- **Outbound Clarity Checker** — flags where your directness might read as cold *before* you hit send, and offers a softened version you can copy or hear read aloud.

**Prepare — protect your peace**
- **Scenario Simulator** — a safe space to rehearse hard conversations; the AI role-plays the other person and coaches you after each exchange.
- **Social Battery Tracker** — a Green/Yellow/Red check-in; on "Burnout Mode" it hands you 1-tap, boundary-protecting replies so you don't have to compose anything.

**Accessibility (built-in, not bolted on)**
- **Accessibility settings panel** — a persistent panel in the header on every page with four toggles: dyslexia-friendly font (Lexend), text size (three levels), spacious reading (extra line-height + letter-spacing), and high contrast. All settings save to `localStorage` and survive refreshes.
- **Read Aloud everywhere** — every key result across all three tabs has a Read/Stop button using the browser's `speechSynthesis` API at a calm 0.92× rate.
- **Voice input** — Web Speech API mic button on the Brain Dump textarea; degrades gracefully on unsupported browsers.

**Support**
- **Crisis & support panel** — a calm "Need support?" button floats in the corner of the app. One tap opens a panel with direct phone links to iCall (TISS), Vandrevala Foundation 24/7, AASRA, and the Akhil Autism Foundation website.

The **Chrome extension** brings Decode, Idioms, and TL;DR to any page — highlight a message
in Gmail, Discord, or WhatsApp Web and a floating panel breaks it down instantly.

## How we built it

- **Frontend & app:** Next.js 14 (App Router), TypeScript, Tailwind CSS — a tabbed dashboard with a sensory-friendly palette, generous spacing, and `prefers-reduced-motion` gates throughout.
- **3D hero:** React Three Fiber + drei — two "mind orbs" connected by a glowing particle bridge, lazy-loaded via `next/dynamic` so three.js never hits the main bundle. Reduced-motion users get a clean static SVG fallback and never download it.
- **AI engine:** **Grok (xAI)** via an OpenAI-compatible API, behind a provider-agnostic layer (`lib/ai.ts`) with strict-JSON parsing and per-feature tuned system prompts (`lib/prompts.ts`).
- **API:** one Next.js route per feature (`/api/decode`, `/api/respond`, `/api/simulate`, …) returning structured JSON. The `tonePref` field on `/api/respond` drives the Tone Dial — no new endpoint needed.
- **Voice input:** Web Speech API (`SpeechRecognition` / `webkitSpeechRecognition`), continuous + interimResults mode, streaming directly into the Brain Dump textarea. Detected post-mount so it never breaks SSR or Firefox.
- **Read aloud:** Browser `speechSynthesis` with cleanup on component unmount, rate 0.92× for comfort. Detected client-side only; renders null on unsupported browsers with no flash.
- **Accessibility overrides:** CSS custom property overrides on `<html>` via class toggles (`a11y-dyslexic`, `a11y-large`, `a11y-larger`, `a11y-spacious`, `a11y-hc`). Settings persisted in `localStorage` and applied before first paint.
- **Extension:** Chrome Manifest V3 (vanilla JS). A content script detects text selections; the service worker owns all network calls to dodge page CSP/CORS — reusing the exact same API routes as the web app.
- **State & privacy:** local-first. Preferences, social battery, and accessibility settings all live in `localStorage`. No account, no analytics, no data leaves the device.
- **Zero-config demo mode:** with no API key, every feature returns deterministic heuristic responses, so the app is fully clickable offline — critical for a live hackathon demo.

## Challenges we ran into

- **Nuance without condescension.** The hardest part wasn't code — it was the prompts. Early versions sounded patronizing or robotic. We rewrote them to be warm, honest about uncertainty, and to *never put words in the user's mouth* they wouldn't actually say.
- **Getting reliable structured output.** LLMs sometimes wrap JSON in prose or code fences. We built a tolerant parser (strip fences → parse → extract first JSON block) plus JSON-mode requests so the UI never breaks on a malformed response.
- **Extension network restrictions.** Fetching the API directly from a content script hit page CSP/CORS walls. We moved all network calls into the MV3 service worker, which holds the host permissions.
- **Tone Dial without a new endpoint.** The dial needed to change the AI's output register without a new API route. The existing `tonePref` string field in `/api/respond` was already passed to the prompt — mapping slider value to a tone phrase string kept the architecture clean.
- **Voice input + SSR.** `SpeechRecognition` doesn't exist on the server. We used a `useEffect` detection pattern so the mic button appears only after hydration and disappears silently on unsupported browsers.
- **Accessibility without visual noise.** Adding a11y settings to an already-calm UI risked cluttering it. We put everything behind a single header icon that opens a focused panel — the feature is there when you need it and invisible when you don't.
- **Demo reliability.** Live AI can be slow or flaky on stage. We made demo mode a first-class fallback so the product *never shows a dead spinner* in front of judges.

## Accomplishments we're proud of

- All **13 planned features actually work** — not mockups, not stubs.
- A genuinely **accessible tool**, not just an accessible pitch. The a11y panel, read-aloud, and voice input are built for the people Bridge AI is about.
- The **Crisis support panel** directly links to the Akhil Autism Foundation and real Indian helplines — the first thing we added after the core features because it felt like the right thing to do.
- **Tone Dial** lets users stay in control of the AI's output — a principle, not just a feature. The app suggests; the user decides.
- The **3D hero** visualizes the product metaphor in real-time WebGL — two minds, two arcs, glowing particles crossing the bridge in both directions — and it fully respects `prefers-reduced-motion`.
- A genuinely **shippable** build: clean compile, one-command local run, Chrome extension loads as-is.
- Built **with** neurodivergent framing (spoons, sensory load, burnout) rather than a generic chatbot bolted onto a problem.
- The **demo never hard-fails** — a deliberate engineering choice, not an accident.

## What we learned

- For accessibility tools, **tone and respect are features**, and they live almost entirely in prompt design.
- Meeting users *inside the apps they already use* (via the extension) matters more than another dashboard to check.
- **Accessibility isn't one feature** — it's read-aloud, font choice, spacing, contrast, voice input, and crisis support, all working together. We underestimated how much of this we could ship in a hackathon.
- Graceful degradation (demo mode, SSR-safe speech APIs, reduced-motion fallbacks) is worth building early — it de-risked both development and the live demo.
- The **Tone Dial** came from realizing users wanted *agency* over the AI's output, not just a result. That framing unlocked a whole design principle: Bridge AI is a copilot, not an autopilot.

## What's next

- **Supabase accounts** → saved communication profiles ("talking to my boss" vs "talking to a friend") that travel across devices.
- **Screenshot decode (multimodal)** — upload a screenshot of any chat and Grok Vision decodes the tone, removing copy-paste friction entirely.
- **Self-advocacy card generator** — AI helps the user write a shareable "How I communicate best" card to send to colleagues or teachers.
- **Spoon / energy journal** — a lightweight daily check-in with a weekly AI reflection on patterns.
- **Mobile PWA + keyboard extension** so Bridge AI works in any app, not just the browser.
- Co-design and user testing with the **Akhil Autism Foundation** community.

## Built with

`next.js` · `typescript` · `tailwindcss` · `grok` · `xai` · `react-three-fiber` · `framer-motion` · `chrome-extension` · `manifest-v3` · `web-speech-api` · `speech-synthesis` · `react`

## Links

- **Repo:** _add your GitHub URL_
- **Live demo:** _add your Vercel URL_
- **Demo video:** _add your video URL_

### Try it locally
```bash
npm install
npm run dev          # → http://localhost:3000 (works instantly in demo mode)
# add XAI_API_KEY to .env.local for full Grok-powered nuance
```
