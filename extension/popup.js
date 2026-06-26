const DEFAULT_ENDPOINT = "http://localhost:3000";

const $ = (id) => document.getElementById(id);

// Load saved endpoint.
chrome.storage.sync.get("endpoint").then(({ endpoint }) => {
  const url = endpoint || DEFAULT_ENDPOINT;
  $("endpoint").value = url;
  $("open-app").href = url;
});

// Persist endpoint as it's typed.
$("endpoint").addEventListener("input", (e) => {
  const url = e.target.value.trim().replace(/\/$/, "") || DEFAULT_ENDPOINT;
  chrome.storage.sync.set({ endpoint: url });
  $("open-app").href = url;
  $("save-note").textContent = "Saved";
  setTimeout(() => ($("save-note").textContent = ""), 1200);
});

function call(route, body) {
  return new Promise((resolve) => {
    chrome.runtime.sendMessage({ type: "bridge:call", route, body }, (resp) =>
      resolve(resp || { ok: false, error: "No response." }),
    );
  });
}

function esc(s) {
  return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

async function run(route) {
  const text = $("text").value.trim();
  if (!text) {
    $("out").innerHTML = `<div class="block">Type or paste something first.</div>`;
    return;
  }
  $("out").innerHTML = `<div class="block">Thinking…</div>`;
  const resp = await call(route, { text });
  if (!resp.ok) {
    $("out").innerHTML = `<div class="block">${esc(resp.error)}<br><span class="label">Is the app running at the URL below?</span></div>`;
    return;
  }
  const d = resp.data;
  if (route === "decode") {
    $("out").innerHTML =
      `<div class="block"><div class="label">Literal</div>${esc(d.literal)}</div>` +
      `<div class="block"><div class="label">Implied tone</div>${esc(d.impliedTone)} <em>(${esc(d.emotion)}, ${esc(d.confidence)})</em></div>`;
  } else if (route === "idioms") {
    $("out").innerHTML = (d.idioms || []).length
      ? d.idioms.map((i) => `<div class="block"><strong>“${esc(i.phrase)}”</strong><br>${esc(i.meaning)}</div>`).join("")
      : `<div class="block">No idioms found.</div>`;
  } else if (route === "summarize") {
    $("out").innerHTML =
      `<div class="block"><div class="label">TL;DR</div>${esc(d.summary)}</div>` +
      (d.actionItems || []).map((a) => `<div class="block">• ${esc(a)}</div>`).join("");
  }
}

$("btn-decode").addEventListener("click", () => run("decode"));
$("btn-idioms").addEventListener("click", () => run("idioms"));
$("btn-summary").addEventListener("click", () => run("summarize"));
