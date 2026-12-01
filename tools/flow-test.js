// Проверка пользовательского сценария и PWA через CDP.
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
  await send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });

  const url = BASE + "?ts=" + Date.now() + "#/intake";
  await send("Page.navigate", { url });
  await sleep(1200);

  const set = await send("Runtime.evaluate", {
    expression: `localStorage.setItem('fp_profile', JSON.stringify({
      weight:74, height:181, squat5:90, bench5:85, rdl5:95,
      squat1rm:105, bench1rm:99.2, rdl1rm:110.8, hopL:190, hopR:200
    })); 'ok'`
  });

  const dayUrl = BASE + "?ts=" + Date.now() + "#/day/2/0";
  await send("Page.navigate", { url: dayUrl });
  await sleep(1400);

  const check = await send("Runtime.evaluate", {
    expression: `JSON.stringify({
      items: [...document.querySelectorAll('.item')].slice(0, 4).map(i => i.innerText.replace(/\\n/g, ' | ')),
      kgCount: (document.body.innerText.match(/\\d+(\\.\\d+)? кг/g) || []).length,
      hasStats: document.body.innerText.includes('105 кг')
    })`
  });

  const pwa = await send("Runtime.evaluate", {
    expression: `new Promise(async res => {
      const m = await fetch('manifest.webmanifest').then(r => r.status).catch(() => 0);
      let sw = 'none';
      try { const reg = await navigator.serviceWorker.getRegistration(); sw = reg ? (reg.active ? 'active' : 'registered') : 'none'; } catch (e) { sw = 'error'; }
      res(JSON.stringify({ manifest: m, sw }));
    })`,
    awaitPromise: true
  });

  console.log(JSON.stringify({ set: set.result.value, day: JSON.parse(check.result.value), pwa: JSON.parse(pwa.result.value) }, null, 2));
  ws.close();
  await fetch(`http://127.0.0.1:${PORT}/json/close/${target.id}`);
})().catch(e => { console.error("FAIL", e.message); process.exit(1); });
