// Bridge AI — service worker.
// Owns the network calls (avoids page CSP/CORS issues) and the context menu.

const DEFAULT_ENDPOINT = "http://localhost:3000";

async function getEndpoint() {
  const { endpoint } = await chrome.storage.sync.get("endpoint");
  return (endpoint || DEFAULT_ENDPOINT).replace(/\/$/, "");
}

// Call a Bridge AI API route. Returns parsed JSON or throws.
async function callApi(route, body) {
  const endpoint = await getEndpoint();
  const res = await fetch(`${endpoint}/api/${route}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json?.error || `Request failed (${res.status})`);
  return json;
}

// Messages from content script and popup.
chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (msg?.type === "bridge:call") {
    callApi(msg.route, msg.body)
      .then((data) => sendResponse({ ok: true, data }))
      .catch((err) => sendResponse({ ok: false, error: String(err.message || err) }));
    return true; // keep the message channel open for async response
  }
});

// Right-click → "Decode with Bridge AI".
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "bridge-decode",
    title: "Decode tone with Bridge AI",
    contexts: ["selection"],
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "bridge-decode" && tab?.id) {
    chrome.tabs.sendMessage(tab.id, { type: "bridge:decode-selection", text: info.selectionText });
  }
});
