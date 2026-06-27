# Bridge AI — Pitch Deck

**Track 03 · AI That Actually Helps People** — supporting the Akhil Autism Foundation.

10 slides, ~5–6 minutes. Speaker notes in *italics* under each slide.

---

## Slide 1 — Title

# 🌉 Bridge AI
### The Neurodivergent Communication Copilot

*Decode the world · Express yourself · Protect your peace*

---

*Open warm: "Hi, we're [team]. We built Bridge AI. And we want to start by showing you something real."*

*[Show the 3D hero on screen — two glowing orbs connected by particles flowing across an arc.]*

*"This is what it feels like to bridge two different ways of thinking. Let's talk about why that matters."*

---

## Slide 2 — The Problem

### Digital communication wasn't built for every brain.

- **1 in ~36 people is autistic; millions more have ADHD.** Most digital communication is full of idioms, sarcasm, passive-aggression, and **implied tone**.
- For neurodivergent people, decoding this hidden subtext is **constant, exhausting cognitive work** → social friction, anxiety, **communication burnout**.
- **Double bind:** when they reply honestly and directly, it gets misread as "rude."
- **Result:** they avoid communication. They second-guess every sentence. They burn out.

---

*"This isn't a small problem. It's a daily tax on millions of people — at work, at school, with family."*

*[Pause.]*

*"And the tools that exist treat it as a grammar problem. We saw it as a translation problem."*

---

## Slide 3 — The Insight

### LLMs are exceptionally good at the *exact* thing that's hard here.

**Tone. Subtext. Context. Empathy. Translation.**

**So what if AI became a real-time translation layer between neurodivergent and neurotypical communication styles?**

**And what if we made the tool itself accessible to the people it serves?**

---

*"We're not using AI to write faster. We're using it to carry the cognitive load that the world unfairly puts on neurodivergent people."*

*"And we're not stopping there. We built in voice input, read-aloud, dyslexia-friendly fonts, and crisis support — because accessibility isn't one feature. It's everything."*

---

## Slide 4 — The Solution: Three Modes

### Bridge AI — web app + Chrome extension, **13 working features**

#### 🔍 **Decode** — Understand the world
- **Tone Decoder:** confusing message → literal meaning + implied tone + safe replies *(with read-aloud)*
- **Idiom Catcher:** highlights sarcasm + idioms inline with plain meanings
- **Overwhelm Summarizer:** wall of text → TL;DR + vibe + action items *(readable aloud)*

#### ✍️ **Express** — Interact with the world
- **Response Co-Pilot:** blunt thought → warm, honest reply *(+ Tone Dial to adjust register)*
- **Brain Dump Organizer:** **voice input** or type chaotic thoughts → clear, prioritized email
- **Clarity Checker:** flags where directness reads cold → softened version

#### 🛡️ **Prepare** — Protect your peace
- **Scenario Simulator:** rehearse hard conversations; AI role-plays + coaches
- **Social Battery Tracker:** Green/Yellow/Red check-in; Burnout Mode has 1-tap replies

#### ♿ **Built-in Accessibility**
- **Accessibility panel:** dyslexia-friendly font (Lexend), 3 text sizes, spacious reading, high contrast — saved to browser
- **Read Aloud everywhere:** every result has a button to hear it read at a calm pace
- **Voice input:** speak your brain dump; the app transcribes in real-time
- **Crisis support:** "Need help?" button → direct links to iCall, Vandrevala Foundation, AASRA, Akhil Autism Foundation

---

*"All 13 features work. None of them are mockups."*

*[Quick demo beat: show the Accessibility panel opening, the Tone Dial sliding, the mic button recording, a result being read aloud.]*

*"That's not because we cut corners. It's because we knew accessibility had to be core, not bolted on."*

---

## Slide 5 — Live Demo: Decode (The Hook)

### "Take your time, I guess. It's not like this was due yesterday or anything."

**[LIVE DEMO — switch to the app or extension]**

→ Paste message  
→ Instant breakdown:
- **Literal:** you may take more time
- **Implied tone:** frustrated; wants it sooner *(confidence + emotion)*
- **Safe replies** you can copy (or hear read aloud)

---

*"This is what happens in 300ms. No spinning. No thinking noises."*

*[Click the Read button to hear the implied tone spoken aloud.]*

*"And if the user is overwhelmed, one setting makes the text bigger, spaced out, and easier to read."*

---

## Slide 6 — Live Demo: Express & Accessibility

### From understanding → to confidence (+ agency)

**[LIVE DEMO]**

- **Brain Dump:** tap the mic, say chaotic thoughts, hit stop → organized email with subject + bullets
- **Response Co-Pilot:** "I can't come, it's too loud" → warm reply; slide the Tone Dial left (very gentle) or right (brief & direct) → regenerate with one tap
- **Tone Dial:** lets users stay in control. AI suggests; *they decide.*
- **Clarity Checker:** flags misread risk before send; shows softened version you can copy

*"Look — the user has agency. The AI is a copilot, not an autopilot."*

*[Show the accessibility panel.]*

*"And if reading is hard, they switch to Lexend, bump the text size, get spacious spacing. All saved. Works on every page they visit in the app."*

---

## Slide 7 — Why It's Novel

### Productivity tools optimize *speed*. Bridge AI optimizes *accessibility & mental health*.

| Existing | Bridge AI |
|----------|-----------|
| Grammarly: "make this more professional" | Bridge AI: "will this be misunderstood? Here's why." |
| Generic chatbot + neurodivergent framing | Built *with* neurodivergent framing (spoons, sensory load, burnout) |
| One more dashboard to check | Chrome extension: meets people inside Gmail, Discord, WhatsApp |
| Text only | Voice input + read-aloud + dyslexia font + high contrast |
| "Your data is encrypted" | No account. No analytics. Preferences stay in your browser. |

---

*"Other tools make you sound professional. Bridge AI makes the social world legible and less frightening."*

*"And it's built on a principle: the neurodivergent person decides. Not us. Not the AI. Them."*

---

## Slide 8 — How It's Built

### Real engineering, designed to ship (and never hard-fail)

**Frontend & AI:**
- Next.js 14 (App Router), TypeScript, Tailwind CSS
- Grok (xAI) for nuanced tone analysis; OpenAI-compatible so we can swap providers anytime
- Strict JSON parsing + per-feature tuned prompts = reliable structured output

**Accessibility as infrastructure:**
- React Three Fiber 3D hero (two minds, glowing bridge) — lazy-loaded, never hits main bundle
- Web Speech API for voice input (graceful degrade on unsupported browsers)
- `speechSynthesis` API for read-aloud at 0.92× rate
- CSS custom property overrides for font, spacing, contrast — applied before first paint

**Privacy & reliability:**
- **Local-first:** all preferences + settings in `localStorage`
- **Zero-config demo mode:** with no API key, every feature returns deterministic heuristic responses → never shows a dead spinner in a live demo
- **Chrome Extension (MV3):** all network calls in service worker to dodge page CSP/CORS

---

*"It compiles. It runs. The demo works with no internet. That was a deliberate choice, not an accident."*

---

## Slide 9 — Impact & Mission

### Built for the people this hackathon supports.

**This hackathon's funds go to the Akhil Autism Foundation. We wanted to honor that — not as a theme, but as a usable tool.**

**Immediate impact:**
- Reduces daily communication anxiety for autistic + ADHD people
- Works offline; free to use forever (no paywall)
- Chrome extension brings it directly into Gmail, Discord, etc.
- One-tap access to crisis support + helplines

**Roadmap (in priority order):**
1. **Supabase accounts** → saved communication profiles ("with my boss" vs "with my friend")
2. **Screenshot decode (multimodal)** — upload a chat screenshot, Grok Vision reads it
3. **Self-advocacy card generator** — AI helps write a "How I communicate best" card to share
4. **Spoon/energy journal** — lightweight daily check-in + weekly patterns
5. **Mobile PWA + keyboard** — works in any app, not just the browser

---

*"We didn't build this to be a unicorn exit. We built it to be used by the community it serves."*

*"And we're shipping it tomorrow if we can."*

---

## Slide 10 — Close

# Technology shouldn't just make us faster.
# It should make the digital world accessible to everyone.

### 🌉 Bridge AI — AI that actually helps people.

**Try it online · [GitHub] · [Demo video]**

**Crisis support built in · Offline-first · Privacy by default · Voice input · Read-aloud · Accessible UI**

---

*Land the plane:*

*"Thank you. We'd love to put this in the hands of the Akhil Autism Foundation's community tomorrow. Because neurodivergent people don't need a faster way to communicate. They need a way that doesn't exhaust them."*

*[Pause.]*

*"We think we built that. And if you see it, we'd be grateful."*

---

## 🧭 Delivery Tips

**Opening:**
- Lead with the *problem*, not the architecture. Show the email ("Take your time, I guess") and let judges feel the frustration. *Then* show the decode.
- Humanize it: mention a friend or family member with ADHD/autism if it's true for you.

**Demo allocation (~40% of time):**
- Decode demo (the hook) — 1 min
- Voice input + Tone Dial (the wow) — 1 min
- Accessibility panel (the care) — 30 sec
- Crisis support (the mission) — 15 sec

**Messaging:**
- **Not:** "AI for productivity"
- **Yes:** "AI for accessibility and mental health"
- **Not:** "We added voice and read-aloud"
- **Yes:** "We made the tool itself accessible to the people it serves"

**Handling common questions:**
- *"What about privacy?"* → "Text goes to the AI provider on click; all preferences stay in your browser; no account, no analytics, no data mining."
- *"Why Grok?"* → "OpenAI-compatible API = we can swap providers in one file if needed. Plus it's strong on tone and nuance."
- *"How do you avoid hallucinations?"* → "Tuned prompts + strict JSON parsing + deterministic demo mode. It never shows a dead spinner."
- *"Will this work on mobile?"* → "PWA is on the roadmap. For now, the Chrome extension works on mobile Chrome."

**60-second cut (if you're rushed):**
1. Problem (15s): "Neurodivergent people decode social subtext constantly — exhausting. And when *they're* direct, it's misread as rude."
2. Solution (15s): Show Decode demo live.
3. Accessibility (15s): Show Tone Dial, voice input, accessibility panel, crisis support.
4. Close (15s): "Technology should make the world accessible. This does."

**Energy/tone:**
- Warm, not pitying. You're showing a *tool*, not a *charity case*.
- Confident about the build; humble about what's left to learn from the community.
- Let the demo speak. Don't over-narrate it.

---

**Final thought:**

*"Judge, imagine if every app had a 'Tone Decoder' button. Imagine if you could talk to your brain dump and it wrote the email for you. Imagine crisis support in the corner of every app you use."*

*"Bridge AI does that. And it respects your privacy, your sensory needs, and your right to decide how the AI helps you."*

*"That's why we built it. And why we're here."*
