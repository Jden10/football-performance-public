// Проверка шторки упражнения: открытие, содержимое, закрытие.
const PORT = 9222;
const BASE = process.argv[2] || "http://127.0.0.1:8766/index.html";

async function newTarget(url) {
  const res = await fetch(`http://127.0.0.1:${PORT}/json/new?${encodeURIComponent(url)}`, { method: "PUT" });
  return res.json();
}
function cdp(ws) {
  let id = 0; const pending = new Map();
  ws.addEventListener("message", ev => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) {
      const p = pending.get(m.id); pending.delete(m.id);
      m.error ? p.reject(new Error(m.error.message)) : p.resolve(m.result);
    }
  });
  return (method, params) => new Promise((resolve, reject) => {
    const mid = ++id; pending.set(mid, { resolve, reject });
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
  await send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });

  await send("Page.navigate", { url: BASE + "?ts=" + Date.now() + "#/day/2/0" });
  await sleep(1200);

  const before = await send("Runtime.evaluate", {
    expression: "JSON.stringify({ rows: document.querySelectorAll('.row-item').length, sheet: !!document.getElementById('sheet') })"
  });

  await send("Runtime.evaluate", { expression: "document.querySelector('.row-item').click()" });
  await sleep(500);

  const opened = await send("Runtime.evaluate", {
    expression: `JSON.stringify({
      sheet: !!document.getElementById('sheet'),
      title: document.querySelector('#sheet h3') ? document.querySelector('#sheet h3').textContent : '',
      steps: document.querySelectorAll('#sheet .sheet-steps li').length,
      svg: document.querySelectorAll('#sheet svg').length,
      bodyLocked: document.body.classList.contains('sheet-open')
    })`
  });

  const shot = await send("Page.captureScreenshot", { format: "png" });
  const fs = require("fs");
  fs.writeFileSync(process.argv[3] || "sheet.png", Buffer.from(shot.data, "base64"));

  await send("Runtime.evaluate", { expression: "document.getElementById('sheetClose').click()" });
  await sleep(300);
  const closed = await send("Runtime.evaluate", {
    expression: "JSON.stringify({ sheet: !!document.getElementById('sheet'), bodyLocked: document.body.classList.contains('sheet-open') })"
  });

  console.log(JSON.stringify({
    before: JSON.parse(before.result.value),
    opened: JSON.parse(opened.result.value),
    closed: JSON.parse(closed.result.value)
  }, null, 2));

  ws.close();
  await fetch(`http://127.0.0.1:${PORT}/json/close/${target.id}`);
})().catch(e => { console.error("FAIL", e.message); process.exit(1); });
