// Мобильный скриншот через Chrome DevTools Protocol (эмуляция 390x844).
// Запуск: node tools/mobile-shot.js <baseUrl> <outDir> <route> [route...]
const fs = require("fs");
const path = require("path");

const base = process.argv[2] || "http://127.0.0.1:8766/index.html";
const outDir = process.argv[3] || "shots";
const routes = process.argv.slice(4);
const PORT = 9222;

async function newTarget(url) {
  const res = await fetch(`http://127.0.0.1:${PORT}/json/new?${encodeURIComponent(url)}`, { method: "PUT" });
  return res.json();
}

function cdp(ws) {
  let id = 0;
  const pending = new Map();
  const events = [];
  ws.addEventListener("message", ev => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result);
    } else if (msg.method) {
      events.push(msg);
    }
  });
  return {
    send(method, params) {
      const mid = ++id;
      return new Promise((resolve, reject) => {
        pending.set(mid, { resolve, reject });
        ws.send(JSON.stringify({ id: mid, method, params: params || {} }));
      });
    },
    events
  };
}

const sleep = ms => new Promise(r => setTimeout(r, ms));

(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  const target = await newTarget("about:blank");
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.addEventListener("open", res); ws.addEventListener("error", rej); });
  const c = cdp(ws);

  await c.send("Page.enable");
  await c.send("Runtime.enable");
  await c.send("Emulation.setDeviceMetricsOverride", {
    width: 390, height: Number(process.env.MSH || 844), deviceScaleFactor: 2, mobile: true
  });
  await c.send("Emulation.setTouchEmulationEnabled", { enabled: true });

  const summary = [];
  for (const route of routes) {
    const url = base + "?ts=" + Date.now() + route;
    await c.send("Page.navigate", { url });
    await sleep(1400);

    const metrics = await c.send("Runtime.evaluate", {
      expression: `JSON.stringify({
        iw: window.innerWidth,
        sw: document.documentElement.scrollWidth,
        title: document.title,
        h1: document.querySelector('h1') ? document.querySelector('h1').textContent : '',
        appLen: document.getElementById('app') ? document.getElementById('app').innerText.length : 0,
        overflow: [...document.querySelectorAll('body *')]
          .filter(e => e.getBoundingClientRect().right > window.innerWidth + 1)
          .slice(0, 5)
          .map(e => e.tagName + '.' + (e.className || '-'))
      })`
    });
    const data = JSON.parse(metrics.result.value);

    const shot = await c.send("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
    const name = route.replace(/[^a-z0-9]+/gi, "_").replace(/^_|_$/g, "") || "home";
    const file = path.join(outDir, name + ".png");
    fs.writeFileSync(file, Buffer.from(shot.data, "base64"));

    summary.push({ route, ...data, file });
  }

  const errors = c.events
    .filter(e => e.method === "Runtime.exceptionThrown" || (e.method === "Runtime.consoleAPICalled" && e.params.type === "error"))
    .map(e => e.method === "Runtime.exceptionThrown"
      ? (e.params.exceptionDetails.exception && e.params.exceptionDetails.exception.description || e.params.exceptionDetails.text)
      : (e.params.args || []).map(a => a.value || a.description).join(" "));

  console.log(JSON.stringify({ summary, errors }, null, 2));
  ws.close();
  await fetch(`http://127.0.0.1:${PORT}/json/close/${target.id}`);
})().catch(e => { console.error("FAIL", e.message); process.exit(1); });
