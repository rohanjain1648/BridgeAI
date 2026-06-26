// Bridge AI — content script.
// Shows a floating button when text is selected, and a result panel that
// decodes tone / catches idioms via the background service worker.

(function () {
  if (window.__bridgeAiLoaded) return;
  window.__bridgeAiLoaded = true;

  // Minimal lucide-style "connected nodes" mark, inherits currentColor.
  const ICON =
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="5" r="2.5"/><path d="M7 17 17 7"/></svg>';

  let lastSelection = "";

  const fab = document.createElement("button");
  fab.id = "bridge-ai-fab";
  fab.innerHTML = ICON + "<span>Decode</span>";
  document.body.appendChild(fab);

  const panel = document.createElement("div");
  panel.id = "bridge-ai-panel";
  document.body.appendChild(panel);

  function hide(el) {
    el.style.display = "none";
  }

  // Show the floating button near the selection.
  document.addEventListener("mouseup", (e) => {
    if (panel.contains(e.target) || e.target === fab) return;
    setTimeout(() => {
      const sel = window.getSelection();
      const text = sel ? sel.toString().trim() : "";
      if (text.length > 1) {
        lastSelection = text;
        const range = sel.getRangeAt(0).getBoundingClientRect();
        fab.style.top = `${window.scrollY + range.bottom + 6}px`;
        fab.style.left = `${window.scrollX + range.left}px`;
        fab.style.display = "inline-flex";
      } else {
        hide(fab);
      }
    }, 10);
  });

  document.addEventListener("mousedown", (e) => {
    if (e.target !== fab && !panel.contains(e.target)) hide(panel);
  });

  fab.addEventListener("click", (e) => {
    e.stopPropagation();
    openPanel(lastSelection, fab.getBoundingClientRect());
  });

  // From the right-click context menu.
  chrome.runtime.onMessage.addListener((msg) => {
    if (msg?.type === "bridge:decode-selection" && msg.text) {
      lastSelection = msg.text;
      openPanel(msg.text, { top: 80, left: window.innerWidth - 380 });
    }
  });

  function positionPanel(anchor) {
    const top = (anchor.top || 0) + window.scrollY + 30;
    const left = Math.min((anchor.left || 0) + window.scrollX, window.scrollX + window.innerWidth - 360);
    panel.style.top = `${Math.max(window.scrollY + 8, top)}px`;
    panel.style.left = `${Math.max(window.scrollX + 8, left)}px`;
  }

  function openPanel(text, anchor) {
    hide(fab);
    positionPanel(anchor);
    panel.style.display = "block";
    renderShell(text);
    loadTab("decode", text);
  }

  let activeTab = "decode";

  function renderShell(text) {
    panel.innerHTML = `
      <div class="bai-head">
        <span class="bai-title">${ICON} Bridge AI</span>
        <button class="bai-close" aria-label="Close">×</button>
      </div>
      <div class="bai-tabs">
        <button class="bai-tab ${activeTab === "decode" ? "active" : ""}" data-tab="decode">Tone</button>
        <button class="bai-tab ${activeTab === "idioms" ? "active" : ""}" data-tab="idioms">Idioms</button>
        <button class="bai-tab ${activeTab === "summarize" ? "active" : ""}" data-tab="summarize">TL;DR</button>
      </div>
      <div id="bai-body"><div class="bai-muted">Loading…</div></div>
    `;
    panel.querySelector(".bai-close").addEventListener("click", () => hide(panel));
    panel.querySelectorAll(".bai-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTab = btn.dataset.tab;
        renderShell(text);
        loadTab(activeTab, text);
      });
    });
  }

  function body() {
    return panel.querySelector("#bai-body");
  }

  function call(route, payload) {
    return new Promise((resolve) => {
      chrome.runtime.sendMessage({ type: "bridge:call", route, body: payload }, (resp) => {
        resolve(resp || { ok: false, error: "No response from extension." });
      });
    });
  }

  async function loadTab(tab, text) {
    body().innerHTML = `<div class="bai-muted">Thinking…</div>`;
    const route = tab;
    const resp = await call(route, { text });
    if (!resp.ok) {
      body().innerHTML = `<div class="bai-block">${esc(resp.error)}<div class="bai-muted" style="margin-top:6px">Is the Bridge AI app running? Set its URL in the extension popup.</div></div>`;
      return;
    }
    const d = resp.data;
    if (tab === "decode") body().innerHTML = renderDecode(d);
    else if (tab === "idioms") body().innerHTML = renderIdioms(d);
    else if (tab === "summarize") body().innerHTML = renderSummary(d);
  }

  function renderDecode(d) {
    const replies = (d.suggestedReplies || [])
      .map((r) => `<div class="bai-block">${esc(r)}</div>`)
      .join("");
    return `
      <div class="bai-block"><div class="bai-label">Literal</div>${esc(d.literal)}</div>
      <div class="bai-block sky"><div class="bai-label">Implied tone</div>${esc(d.impliedTone)}
        <div><span class="bai-chip">Emotion: ${esc(d.emotion)}</span> <span class="bai-chip">Confidence: ${esc(d.confidence)}</span></div>
      </div>
      ${replies ? `<div class="bai-label">Safe replies</div>${replies}` : ""}
    `;
  }

  function renderIdioms(d) {
    if (!d.idioms || d.idioms.length === 0) return `<div class="bai-block">No idioms found — this reads literally.</div>`;
    return d.idioms
      .map((it) => `<div class="bai-block"><strong>“${esc(it.phrase)}”</strong><br>${esc(it.meaning)}</div>`)
      .join("");
  }

  function renderSummary(d) {
    const items = (d.actionItems || []).map((a) => `<div class="bai-block">• ${esc(a)}</div>`).join("");
    return `
      <div class="bai-block"><div class="bai-label">TL;DR</div>${esc(d.summary)}</div>
      <div><span class="bai-chip">Vibe: ${esc(d.vibe)}</span></div>
      ${items ? `<div class="bai-label" style="margin-top:8px">Action items</div>${items}` : ""}
    `;
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }
})();
