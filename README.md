<div align="center">

# 🌉 Bridge AI
### The Neurodivergent Communication Copilot

**Decode the world · Express yourself · Protect your peace**

*Built for **Track 03 — AI That Actually Helps People**, in support of the **Akhil Autism Foundation**.*

`Next.js 14` · `TypeScript` · `Tailwind CSS` · `Grok (xAI)` · `Chrome Extension (MV3)`

</div>

---

## 📖 Table of contents

1. [What is Bridge AI? (in plain words)](#-what-is-bridge-ai-in-plain-words)
2. [The problem we're solving](#-the-problem-were-solving)
3. [Who it's for](#-who-its-for)
4. [The 8 features, explained with examples](#-the-8-features-explained-with-examples)
5. [How it all fits together (architecture)](#-how-it-all-fits-together-architecture)
6. [What happens when you click a button (request lifecycle)](#-what-happens-when-you-click-a-button-request-lifecycle)
7. [The AI layer & "demo mode"](#-the-ai-layer--demo-mode)
8. [The Chrome extension architecture](#-the-chrome-extension-architecture)
9. [Project structure](#-project-structure)
10. [Quick start](#-quick-start)
11. [Configuration](#-configuration)
12. [Privacy & accessibility choices](#-privacy--accessibility-choices)
13. [Plan vs. implementation (verification)](#-plan-vs-implementation-verification)
14. [Roadmap](#-roadmap)
15. [FAQ](#-faq)

---

## 🌍 What is Bridge AI? (in plain words)

Imagine a friend who sits next to you while you read your emails and messages. When
someone sends something confusing — *"Take your time, I guess..."* — this friend leans
over and quietly says: *"Heads up, they sound a bit annoyed. They probably want it
sooner than they're letting on."*

And when **you** need to reply but you're worried you'll sound rude or you just can't find
the words, the same friend helps you write something kind and clear — without changing
what you actually mean.

**Bridge AI is that friend, built as software.** It's a calm, private web app (plus a
Chrome extension) that uses AI to translate between two communication styles:

- **Neurotypical** communication — full of hints, sarcasm, idioms, and "reading between the lines."
- **Neurodivergent** communication — often literal, direct, and honest.

It's not about "fixing" anyone. It's about **carrying the exhausting mental work** of
decoding subtext and softening tone, so communication costs less energy and causes
less anxiety.

---

## 😰 The problem we're solving

```
A neurotypical sender writes:           A neurodivergent reader experiences:
┌─────────────────────────────┐         ┌──────────────────────────────────────┐
│ "No worries if not!"         │  ─────► │ Do they mean it? Are they annoyed?     │
│ "Take your time 🙂"          │         │ Is this sarcasm? What's the REAL ask?  │
│ "Interesting choice..."      │         │ → minutes of anxious re-reading        │
└─────────────────────────────┘         │ → second-guessing, social burnout      │
                                         └──────────────────────────────────────┘
```

For many autistic and ADHD people, decoding hidden meaning is **constant, draining
work**. Three things make digital communication especially hard:

1. **Decoding subtext** — idioms, sarcasm, passive-aggression, and implied tone aren't literal, so they take conscious effort to interpret.
2. **Producing "acceptable" replies** — being direct and honest is often *misread as rude or cold*, creating a double bind.
3. **Cognitive overload** — a wall of text or a high-stakes conversation can cause a shutdown.

Bridge AI attacks all three: **Decode** (understand), **Express** (reply well), and
**Prepare** (rehearse + protect energy).

---

## 👥 Who it's for

- **Autistic and ADHD individuals** navigating email, chat, and group messages daily.
- Anyone who finds **social subtext exhausting** or gets told they "come across as blunt."
- People having a **low-energy / burnout day** who still need to stay connected.
- Honestly — *everyone*. The Overwhelm Summarizer and Clarity Checker help any human.

---

## ✨ The 8 features, explained with examples

The app is organized into **three modes**, each a tab in the dashboard:

```
┌──────────────────────┬───────────────────────┬─────────────────────────┐
│   🔍  DECODE          │   ✍️  EXPRESS          │   🛡️  PREPARE            │
│  Understand the world │  Interact with world   │  Protect your peace     │
├──────────────────────┼───────────────────────┼─────────────────────────┤
│ 1. Tone Decoder       │ 4. Response Co-Pilot   │ 7. Scenario Simulator   │
│ 2. Idiom Catcher      │ 5. Brain Dump Organizer│ 8. Social Battery       │
│ 3. Overwhelm Summary  │ 6. Clarity Checker     │    + Preferences        │
└──────────────────────┴───────────────────────┴─────────────────────────┘
```

### 🔍 Decode — *understand the world*

| # | Feature | What you give it | What you get back |
|---|---------|------------------|-------------------|
| 1 | **Tone Decoder** | *"Take your time, I guess."* | **Literal:** you may take longer · **Implied tone:** likely frustrated, wants it sooner · **Emotion:** masked frustration · **Confidence:** Medium · + 2 safe replies |
| 2 | **Idiom Catcher** | *"Circle back after you bite the bullet."* | Highlights **"circle back"** and **"bite the bullet"** with plain meanings on hover |
| 3 | **Overwhelm Summarizer** | A 200-word rambling email | **TL;DR** (2 lines) · **Vibe** (urgent under a polite surface) · **Action items** (a clean checklist) |

### ✍️ Express — *interact with the world*

| # | Feature | What you give it | What you get back |
|---|---------|------------------|-------------------|
| 4 | **Response Co-Pilot** | *"I can't come, it's too loud."* | A warm, socially-smooth message that **keeps your boundary** + 2 alternatives (warmer / briefer) |
| 5 | **Brain Dump Organizer** | A chaotic, unordered ramble | A clean message: subject, greeting, **prioritized bullets**, closing — copy-paste ready |
| 6 | **Outbound Clarity Checker** | A blunt message you're about to send | **Misread-risk** badge (low/med/high) · exact phrases that read as cold · a **softened version** |

### 🛡️ Prepare — *protect your peace*

| # | Feature | What it does |
|---|---------|--------------|
| 7 | **Scenario Simulator** | A safe practice chat. Pick a scenario ("telling my boss I'm overwhelmed"); the AI **role-plays the other person** and gives you a 🧭 coaching note after each message. |
| 8 | **Social Battery Tracker** | A Green / Yellow / Red check-in. On **Burnout Mode (red)** it hands you 1-tap, kind, boundary-protecting replies so you can stay connected without the cost. Plus **Preferences** (who you usually talk to + preferred tone) that personalize every feature. |

---

## 🏗️ How it all fits together (architecture)

At the highest level, there are **three pieces**: the things you touch (web app +
extension), the brain (API + AI layer), and the AI provider (Grok).

```mermaid
graph TD
    subgraph YOU["🧑 What you touch"]
        WEB["🖥️ Web App<br/>(Decode / Express / Prepare tabs)"]
        EXT["🧩 Chrome Extension<br/>(works inside Gmail, Discord, etc.)"]
    end

    subgraph SERVER["⚙️ Bridge AI server (Next.js)"]
        API["API routes<br/>/api/decode, /api/respond, ..."]
        AILAYER["🧠 AI layer (lib/ai.ts)<br/>prompts + JSON parsing"]
        DEMO["🪄 Demo fallback (lib/demo.ts)<br/>works with no key"]
    end

    GROK["☁️ Grok (xAI)<br/>nuanced tone & empathy"]
    LOCAL["🔒 Your browser's localStorage<br/>preferences + battery (never leaves device)"]

    WEB -->|"HTTPS POST { text }"| API
    EXT -->|"via service worker"| API
    API --> AILAYER
    AILAYER -->|"if API key set"| GROK
    AILAYER -->|"if NO key"| DEMO
    GROK -->|"structured JSON"| AILAYER
    AILAYER -->|"clean result"| API
    API -->|"JSON"| WEB
    WEB <-->|"read / write"| LOCAL

    style YOU fill:#dbeafe,stroke:#2d6798,stroke-width:1.5px,color:#0f172a
    style SERVER fill:#d1fae5,stroke:#3d6f68,stroke-width:1.5px,color:#0f172a
    style GROK fill:#fef3c7,stroke:#b8860b,stroke-width:1.5px,color:#0f172a
    style LOCAL fill:#fee2e2,stroke:#b03a3a,stroke-width:1.5px,color:#0f172a
```

**Plain-language version:** You type in the web app (or highlight text on any page with
the extension). That text goes to a Bridge AI server route, which wraps it in a carefully
written instruction ("prompt") and sends it to Grok. Grok replies with structured data,
the server cleans it up, and the UI shows it as a tidy card. Your *preferences* never
go to a server — they live only in your browser.

### Component hierarchy (the web app's building blocks)

```mermaid
graph TD
    L["layout.tsx<br/>(fonts, global CSS)"] --> P["page.tsx<br/>(header, tab switcher, demo banner)"]
    P --> D["DecodeTab"]
    P --> E["ExpressTab"]
    P --> R["PrepareTab"]

    D --> D1["Tone Decoder"]
    D --> D2["Idiom Catcher"]
    D --> D3["Overwhelm Summarizer"]
    E --> E1["Response Co-Pilot"]
    E --> E2["Brain Dump Organizer"]
    E --> E3["Clarity Checker"]
    R --> R1["Scenario Simulator"]
    R --> R2["Battery Tracker"]
    R --> R3["Preferences"]

    D1 & D2 & D3 & E1 & E2 & E3 & R1 -.->|"shared hook"| UI["useApi() + UI kit<br/>(components/ui.tsx)"]
    R2 & R3 -.->|"reads/writes"| ST["usePrefs()<br/>(lib/store.ts)"]
    P -.-> ST

    style L fill:#dbeafe,stroke:#2d6798,stroke-width:1.5px,color:#0f172a
    style P fill:#dbeafe,stroke:#2d6798,stroke-width:1.5px,color:#0f172a
    style UI fill:#d1fae5,stroke:#3d6f68,stroke-width:1.5px,color:#0f172a
    style ST fill:#fee2e2,stroke:#b03a3a,stroke-width:1.5px,color:#0f172a
```

Every feature is a small, self-contained component. They all share **one networking
hook** (`useApi`) so loading/error states behave identically, and the two stateful
features (Battery + Preferences) share **one local store** (`usePrefs`).

---

## 🔄 What happens when you click a button (request lifecycle)

Here's the exact journey of a single "Decode tone" click, step by step:

```mermaid
sequenceDiagram
    actor U as 🧑 User
    participant C as Tone Decoder<br/>(component)
    participant H as useApi() hook
    participant A as /api/decode<br/>(route)
    participant AI as lib/ai.ts
    participant G as Grok (xAI)

    U->>C: Pastes message, clicks "Decode tone"
    C->>H: run({ text, relationship })
    H->>H: setLoading(true) → shows spinner
    H->>A: POST /api/decode
    A->>AI: chatJSON(prompts.decode, text)
    alt API key is set
        AI->>G: POST /chat/completions (JSON mode)
        G-->>AI: { literal, impliedTone, emotion, ... }
    else No API key (demo mode)
        AI->>AI: demoFor("decode", text) — instant, offline
    end
    AI-->>A: parsed, validated JSON
    A-->>H: 200 OK { result }
    H->>H: setLoading(false), setData(result)
    H-->>C: re-render with result
    C-->>U: Shows Literal / Implied tone / replies
```

**Why this design is robust for a live demo:** the `alt` branch means the app behaves
*identically* whether or not a key is present. If Grok is slow or your Wi-Fi drops on
stage, you remove the key and every feature still responds instantly. **No dead spinners
in front of judges.**

---

## 🧠 The AI layer & "demo mode"

The single most important file is [`lib/ai.ts`](lib/ai.ts). It's the only place that
talks to the outside world, which keeps the rest of the app simple.

```mermaid
flowchart TD
    START(["Feature calls chatJSON()"]) --> Q{"Is XAI_API_KEY<br/>set in .env.local?"}
    Q -->|"❌ No"| DEMO["demoFor(feature, input)<br/>📦 deterministic heuristics<br/>(lib/demo.ts)"]
    Q -->|"✅ Yes"| BUILD["Build request:<br/>system prompt + user text<br/>+ response_format: json"]
    BUILD --> SEND["POST to Grok<br/>(OpenAI-compatible endpoint)"]
    SEND --> OK{"HTTP 200?"}
    OK -->|"No"| ERR["throw → UI shows<br/>friendly error note"]
    OK -->|"Yes"| RAW["raw model text"]
    DEMO --> PARSE
    RAW --> PARSE["parseJSON()<br/>strips ``` fences,<br/>extracts first JSON block"]
    PARSE --> OUT(["clean typed object → UI"])

    style DEMO fill:#fef3c7,stroke:#b8860b,stroke-width:1.5px,color:#0f172a
    style SEND fill:#dbeafe,stroke:#2d6798,stroke-width:1.5px,color:#0f172a
    style ERR fill:#fee2e2,stroke:#b03a3a,stroke-width:1.5px,color:#0f172a
    style OUT fill:#d1fae5,stroke:#3d6f68,stroke-width:1.5px,color:#0f172a
```

**Three things this layer guarantees:**

1. **It always works.** No key → demo mode. This is a *feature*, not a limitation — you can develop offline and demo with zero risk.
2. **It never returns garbage.** `parseJSON()` tolerates models that wrap answers in ```` ```json ```` fences or add stray prose. It strips and extracts so the UI always gets valid data.
3. **It's provider-flexible.** Grok uses an OpenAI-compatible API, so switching to OpenAI/another provider later is a one-line base-URL change.

**Where the "personality" lives:** [`lib/prompts.ts`](lib/prompts.ts) holds one carefully
tuned instruction per feature. Every prompt shares core rules: *respect the user, never
be condescending, be honest about uncertainty, never put words in their mouth, always
return strict JSON.* This is where most of the product's empathy actually comes from.

---

## 🧩 The Chrome extension architecture

The extension brings Decode / Idioms / TL;DR to **any webpage** (Gmail, Discord,
WhatsApp Web…). It's plain JavaScript (Manifest V3) and reuses the **exact same API
routes** as the web app.

```mermaid
graph LR
    subgraph PAGE["📄 Any webpage (e.g. Gmail)"]
        SEL["You highlight text"]
        FAB["🌉 Floating 'Decode' button<br/>(content.js)"]
        PANEL["Result panel<br/>Tone / Idioms / TL;DR"]
    end

    SW["⚙️ Service worker<br/>(background.js)<br/>owns all network calls"]
    POPUP["🪟 Popup<br/>(set app URL)"]
    API["Bridge AI API<br/>/api/decode etc."]

    SEL --> FAB
    FAB -->|"click"| PANEL
    PANEL -->|"chrome.runtime.sendMessage"| SW
    POPUP -->|"saves endpoint"| SW
    SW -->|"fetch()"| API
    API -->|"JSON"| SW
    SW -->|"sendResponse"| PANEL

    style PAGE fill:#dbeafe,stroke:#2d6798,stroke-width:1.5px,color:#0f172a
    style SW fill:#d1fae5,stroke:#3d6f68,stroke-width:1.5px,color:#0f172a
    style API fill:#fef3c7,stroke:#b8860b,stroke-width:1.5px,color:#0f172a
```

**Why the service worker does the networking:** content scripts run *inside* the host
page and are blocked by that page's security policy (CSP/CORS). The MV3 service worker
holds the host permissions and can call the API freely, then passes the result back to
the panel. This is the standard, correct MV3 pattern.

---

## 📁 Project structure

```
bridge-ai/
├── app/                          # Next.js App Router
│   ├── layout.tsx                #   Root layout: fonts, global styles, metadata
│   ├── globals.css               #   Sensory-friendly theme + reusable .card/.btn classes
│   ├── page.tsx                  #   Dashboard: header, tab switcher, demo-mode banner
│   └── api/                      #   One server route per feature
│       ├── decode/route.ts       #     🔍 Tone Decoder
│       ├── idioms/route.ts       #     🔍 Idiom Catcher
│       ├── summarize/route.ts    #     🔍 Overwhelm Summarizer
│       ├── respond/route.ts      #     ✍️ Response Co-Pilot
│       ├── braindump/route.ts    #     ✍️ Brain Dump Organizer
│       ├── clarity/route.ts      #     ✍️ Outbound Clarity Checker
│       ├── simulate/route.ts     #     🛡️ Scenario Simulator (multi-turn chat)
│       └── health/route.ts       #     status check (is it demo mode?)
│
├── components/
│   ├── ui.tsx                    # Shared kit: useApi() hook, Spinner, CopyButton, cards
│   ├── DecodeTab.tsx             # Features 1–3
│   ├── ExpressTab.tsx            # Features 4–6
│   └── PrepareTab.tsx            # Features 7–8 + Preferences
│
├── lib/                          # The "brain" — no UI here
│   ├── ai.ts                     # Grok client + demo fallback + JSON parsing
│   ├── prompts.ts                # One tuned system prompt per feature
│   ├── demo.ts                   # Offline heuristic responses (no key needed)
│   ├── idioms.ts                 # Shared idiom dictionary (~40 phrases)
│   ├── route.ts                  # Tiny helper: consistent API error handling
│   └── store.ts                  # Local-first prefs + battery (localStorage)
│
├── extension/                    # Chrome extension (Manifest V3, vanilla JS)
│   ├── manifest.json             #   Permissions, content script & service worker
│   ├── content.js                #   Floating button + result panel injected into pages
│   ├── content.css               #   Namespaced styles (won't clash with host page)
│   ├── background.js             #   Service worker: networking + right-click menu
│   ├── popup.html / popup.js     #   Toolbar popup: paste text + set app URL
│   └── README.md                 #   Extension-specific setup
│
├── docs/                         # Hackathon submission kit
│   ├── DEMO_SCRIPT.md            #   Timed video script
│   ├── PITCH_DECK.md             #   10-slide deck with speaker notes
│   └── DEVPOST.md                #   Devpost-style writeup
│
├── .env.local.example            # Copy → .env.local, add your Grok key
├── README.md                     # You are here
└── (configs) next.config.mjs · tailwind.config.ts · tsconfig.json · postcss.config.mjs
```

---

## 🚀 Quick start

> **Prerequisites:** Node.js 18+ (tested on v22) and npm.

```bash
# 1. Install dependencies
npm install

# 2. (Optional) add a Grok key for real AI — skip to run in demo mode
cp .env.local.example .env.local
#    then paste your key:  XAI_API_KEY=xai-...

# 3. Run the app
npm run dev
#    → open http://localhost:3000
```

That's it. **With no key, the app runs in demo mode** (instant heuristic responses) so you
can click through everything immediately. Add a key for full Grok-powered nuance.

**Other commands:**
```bash
npm run build   # production build (also type-checks the whole project)
npm run start   # serve the production build
npm run lint    # lint
```

### Get a Grok (xAI) API key
1. Go to <https://console.x.ai> → **API Keys** → create one.
2. Paste it into `.env.local` as `XAI_API_KEY=...`
3. Restart `npm run dev`. The amber "Demo mode" banner disappears when a key is active.

### Load the Chrome extension
1. Make sure the web app is running (`npm run dev`).
2. Open `chrome://extensions` → toggle **Developer mode** (top right).
3. Click **Load unpacked** → select the [`extension/`](extension/) folder.
4. On any page, **highlight text** → click the floating **🌉 Decode** button (or right-click → *Decode tone with Bridge AI*).

---

## ⚙️ Configuration

All configuration is via `.env.local` (none of it is required for demo mode):

| Variable | Default | What it does |
|----------|---------|--------------|
| `XAI_API_KEY` | *(empty)* | Your Grok key. Empty = demo mode. Also accepts `GROK_API_KEY`. |
| `XAI_MODEL` | `grok-3` | Which model to call (e.g. `grok-3`, `grok-3-mini`, `grok-2-1212`, `grok-4`). |
| `XAI_BASE_URL` | `https://api.x.ai/v1` | Override to point at any OpenAI-compatible endpoint. |

---

## 🔒 Privacy & accessibility choices

These weren't afterthoughts — they're core to a tool for this audience:

- **Local-first, no account.** Your preferences and social-battery level live only in your browser's `localStorage`. There's no login, no database, no tracking.
- **Text leaves your device only when you click.** Nothing is sent in the background. A button press sends only that one message to your configured AI provider.
- **Sensory-friendly UI.** Soft, low-saturation blue/green palette; generous spacing and line-height to reduce visual crowding; calm, predictable layout.
- **Reduced motion respected.** The app honors the OS `prefers-reduced-motion` setting and disables animations for users who need that.
- **Graceful degradation.** Errors show a kind, plain-language note — never a stack trace or a frozen screen.

---

## ✅ Plan vs. implementation (verification)

Re-checked against the original plan. **Every planned feature is implemented, builds
cleanly (`next build` → exit 0), and was smoke-tested end-to-end.**

| Planned item | Status | Where it lives |
|--------------|:------:|----------------|
| Tone Decoder | ✅ Done | `app/api/decode` · `components/DecodeTab.tsx` |
| Idiom Catcher | ✅ Done | `app/api/idioms` · `lib/idioms.ts` · `DecodeTab.tsx` |
| Overwhelm Summarizer | ✅ Done | `app/api/summarize` · `DecodeTab.tsx` |
| Response Co-Pilot | ✅ Done | `app/api/respond` · `components/ExpressTab.tsx` |
| Brain Dump Organizer | ✅ Done | `app/api/braindump` · `ExpressTab.tsx` |
| Outbound Clarity Checker | ✅ Done | `app/api/clarity` · `ExpressTab.tsx` |
| Scenario Simulator | ✅ Done | `app/api/simulate` · `components/PrepareTab.tsx` |
| Social Battery / Spoon Tracker | ✅ Done | `lib/store.ts` · `PrepareTab.tsx` |
| Three-tab structure (Decode/Express/Prepare) | ✅ Done | `app/page.tsx` |
| Chrome extension (highlight → decode + idioms) | ✅ Done | `extension/` |
| Next.js + TypeScript + Tailwind | ✅ Done | project root |
| AI engine (Grok / xAI) | ✅ Done | `lib/ai.ts` |
| Sensory-friendly UI | ✅ Done | `globals.css` · `tailwind.config.ts` |
| Communication preferences (boss vs friend, etc.) | ✅ Done | `PrepareTab.tsx` · `lib/store.ts` |
| Demo script / pitch deck / Devpost | ✅ Done | `docs/` |

**Deliberate deviation from the original sketch:**
- The early plan mentioned **Supabase** for auth + saving preferences. We intentionally
  shipped **local-first** storage (`localStorage`) instead. Why: it removes a login wall
  and external dependency, makes the demo zero-config, and is *more privacy-respecting*
  for this audience. The store interface in `lib/store.ts` is isolated, so swapping in
  Supabase later requires **no UI changes** — it's on the roadmap, not a gap.

---

## 🛣️ Roadmap

- **Accounts & sync (Supabase)** → save multiple communication profiles ("work voice" vs "friend voice") across devices.
- **Voice input** for the Brain Dump Organizer (speak the ramble, get the clean message).
- **Caregiver/therapist presets** that can be set up alongside the user.
- **Mobile keyboard** so Bridge AI works in any app, not just the browser.
- **Co-design & user testing** with the Akhil Autism Foundation community.

---

## ❓ FAQ

**Do I need an API key to try it?**
No. It runs fully in demo mode with built-in responses. The key just upgrades the quality.

**Is my data safe?**
Yes. Preferences never leave your browser. Message text is sent only on a button click,
only to the AI provider you configured. No analytics, no account.

**Why Grok?**
Grok is strong at nuanced tone and empathy — the core of this product — and its
OpenAI-compatible API made the provider layer simple and swappable.

**Does the extension need the web app running?**
Yes — the extension calls the same API. Point it at `http://localhost:3000` during
development, or your deployed URL via the popup.

**Is this a medical or diagnostic tool?**
No. It's a communication *aid*. It doesn't diagnose anything and isn't a substitute for
professional support.

---

<div align="center">

**Technology shouldn't just make us faster. It should make the digital world accessible to everyone.**

🌉 *Bridge AI — AI that actually helps people.*

</div>
