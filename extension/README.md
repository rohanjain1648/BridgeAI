# Bridge AI — Chrome Extension

Decode tone, catch idioms, and summarize walls of text **anywhere** — Gmail,
Discord, WhatsApp Web, Slack, any webpage.

## Install (developer mode)

1. Make sure the Bridge AI web app is running (`npm run dev` in the project root)
   so the API is reachable at `http://localhost:3000`.
2. Open **`chrome://extensions`**.
3. Toggle **Developer mode** (top-right) ON.
4. Click **Load unpacked** → select this `extension/` folder.
5. Pin the **Bridge AI** extension for easy access.

## How to use

- **Highlight any text** on a page → a floating **Decode** button appears →
  click it. A calm panel shows three tabs: **Tone**, **Idioms**, **TL;DR**.
- Or **right-click** selected text → *Decode tone with Bridge AI*.
- Or click the toolbar icon to **paste** text manually.

## Configuration

Open the extension popup and set **Bridge AI app URL** if your app isn't at
`http://localhost:3000` (e.g. after deploying to Vercel). It's saved automatically.

## How it works

- `content.js` detects selections and renders the floating button + result panel.
- `background.js` (service worker) makes the API calls — this avoids page CSP/CORS
  restrictions, since the worker holds the host permissions.
- The extension calls the same `/api/decode`, `/api/idioms`, `/api/summarize` routes
  as the web app, so it inherits demo mode and your Grok key automatically.

## Note on icons
This unpacked build uses Chrome's default action icon to keep the repo dependency-free.
Drop `icon16/48/128.png` into the folder and add an `"icons"` block to `manifest.json`
before publishing to the Web Store.
