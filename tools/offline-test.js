// Проверка офлайн-режима (service worker) через CDP.
const PORT = 9222;
const BASE = process.argv[2] || "http://127.0.0.1:8766/index.html";

async function newTarget(url) {
  const res = await fetch(`http://127.0.0.1:${PORT}/json/new?${encodeURIComponent(url)}`, { method: "PUT" });
  return res.json();
}
function cdp(ws) {
  let id = 0;
  const pending = new Map();
  ws.addEventListener("message", ev => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) {
      const p = pending.get(m.id); pending.delete(m.id);
      m.error ? p.reject(new Error(m.error.message)) : p.resolve(m.result);
    }
  });
  return (method, params) => new Promise((resolve, reject) => {
    const mid = ++id;
    pending.set(mid, { resolve, reject });
    ws.send(JSON.stringify({ id: mid, method, params: params || {} }));
  });
}
const sleep = ms => new Promise(r => setTimeout(r, ms));

(async () => {
  const target = await newTarget("about:blank");
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.addEventListener("open", res); ws.addEventListener("error", rej); });
  const send = cdp(ws);
  await send("Page.enable");
  await send("Runtime.enable");
  await send("Network.enable");
  await send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });

  await send("Page.navigate", { url: BASE + "#/" });
  await sleep(2200);

  const warm = await send("Runtime.evaluate", {
    expression: `new Promise(async res => {
      try { await navigator.serviceWorker.ready; } catch (e) {}
      res(JSON.stringify({ active: !!(await navigator.serviceWorker.getRegistration()) }));
    })`,
    awaitPromise: true
  });

  await send("Network.emulateNetworkConditions", {
    offline: true, latency: 0, downloadThroughput: 0, uploadThroughput: 0
  });
  await send("Page.reload", {});
  await sleep(1800);

  const offline = await send("Runtime.evaluate", {
    expression: `JSON.stringify({
      len: document.body.innerText.length,
      h1: document.querySelector('h1') ? document.querySelector('h1').textContent : '',
      nav: document.querySelectorAll('.tabbar a').length
    })`
  });

  await send("Network.emulateNetworkConditions", {
    offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1
  });

  console.log(JSON.stringify({ warm: JSON.parse(warm.result.value), offline: JSON.parse(offline.result.value) }, null, 2));
  ws.close();
  await fetch(`http://127.0.0.1:${PORT}/json/close/${target.id}`);
})().catch(e => { console.error("FAIL", e.message); process.exit(1); });
