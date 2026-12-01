/* Football Performance — мобильное приложение */

const $app = document.getElementById("app");
const $nav = document.getElementById("nav");
const $back = document.getElementById("backBtn");

/* ---------- данные поверх библиотеки ---------- */
if (typeof POSES !== "undefined") {
  Object.keys(POSES).forEach(id => {
    if (!EX[id]) return;
    EX[id].poses = POSES[id];
    if (typeof POSE_VIEW !== "undefined" && POSE_VIEW[id]) EX[id].view = POSE_VIEW[id];
  });
}
if (typeof LOADS !== "undefined") {
  Object.keys(LOADS).forEach(id => { if (EX[id]) EX[id].load = LOADS[id]; });
}

/* ---------- профиль ---------- */
function loadProfile() {
  try { return JSON.parse(localStorage.getItem("fp_profile") || "null"); }
  catch (e) { return null; }
}
function saveProfile(p) {
  localStorage.setItem("fp_profile", JSON.stringify(p));
  profile = p;
}
let profile = loadProfile();

function e1rm(weight, reps) {
  if (!weight || !reps) return null;
  return Math.round(weight * (1 + reps / 30) * 10) / 10;
}
function metric1rm(m) { return profile && profile[m + "1rm"] ? profile[m + "1rm"] : null; }
function roundLoad(kg) { return Math.round(kg / 2.5) * 2.5; }

function loadCell(item, ex) {
  if (item.pct && ex && ex.metric) {
    const one = metric1rm(ex.metric);
    if (!one) return '<span class="load-tag">нет 5RM</span>';
    return `<b>${roundLoad((one * item.pct) / 100)} кг</b>`;
  }
  if (ex && ex.load) return `<span class="load-tag">${esc(ex.load)}</span>`;
  if (ex && ex.metric) return '<span class="load-tag">по 5RM</span>';
  return "";
}

/* ---------- утилиты ---------- */
function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function pill(text, kind) { return `<span class="pill ${kind || ""}">${esc(text)}</span>`; }
function mergedItem(item, over) {
  const o = (over && over[item.ex]) || {};
  return Object.assign({}, item, o);
}
function dosage(item) {
  const reps = item.reps != null ? item.reps : "—";
  return `${item.sets}×${esc(reps)}`;
}

/* ---------- навигация ---------- */
const TABS = [
  { href: "#/info", label: "Инфо", d: "M12 8h.01M11 12h1v5h1M12 3a9 9 0 100 18 9 9 0 000-18z" },
  { href: "#/program", label: "Программа", d: "M4 6h16M4 12h16M4 18h10" },
  { href: "#/exercises", label: "Упражнения", d: "M4 7h7v7H4zM13 10h7v7h-7zM4 17h7v3H4z" },
  { href: "#/research", label: "Наука", d: "M5 5h6a3 3 0 013 3v11a3 3 0 00-3-3H5zM19 5h-3a3 3 0 00-3 3v11a3 3 0 013-3h3z" }
];

function renderNav(active) {
  $nav.innerHTML = TABS.map(t => `<a href="${t.href}" class="${active === t.href ? "active" : ""}">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${t.d}" fill="none"
      stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
    <span>${t.label}</span></a>`).join("");
}

/* ---------- Инфо ---------- */
function screenInfo() {
  const has = profile && (profile.squat1rm || profile.bench1rm);
  return `
  <section class="hero">
    <div class="kicker">6 недель · межсезонье</div>
    <h1>Подготовка к сезону</h1>
    <p class="lead">Программа про силу первого шага и общую физическую подготовку.</p>
    <a class="btn primary wide" href="#/program">Открыть программу</a>
    ${has ? "" : `<p class="muted small center">Данных пока нет — веса не рассчитаны. <a href="#/tests">Пройти тесты</a></p>`}
  </section>

  <section class="card">
    <h2>Как устроен блок</h2>
    ${PHASES.map(p => `<div class="phase">
      <div class="phase-head"><span class="phase-n">${p.n}</span> <b>${esc(p.name)}</b> <span class="muted small">${esc(p.weeks)}</span></div>
      <p class="small">${esc(p.text)}</p>
    </div>`).join("")}
  </section>

  <section class="card">
    <h2>Что развивает программа</h2>
    <ul class="quality-list compact">
      ${QUALITIES.map(q => `<li><b>${esc(q.q)}</b><span>${esc(q.how)}</span></li>`).join("")}
    </ul>
  </section>

  <section class="card links-card">
    <a class="link-row" href="#/rules"><span>Правила корректировки</span><span class="chev">›</span></a>
    <a class="link-row" href="#/research"><span>Научное обоснование</span><span class="chev">›</span></a>
  </section>`;
}

/* ---------- Программа ---------- */
function currentWeek() {
  const saved = parseInt(localStorage.getItem("fp_week") || "1", 10);
  return WEEKS.some(w => w.n === saved) ? saved : 1;
}

function screenProgram(weekNo) {
  const n = weekNo || currentWeek();
  const w = WEEKS.find(x => x.n === n) || WEEKS[0];
  const has = profile && (profile.squat1rm || profile.bench1rm);

  return `
  <div class="carousel" id="wkCar">
    <a class="wk-chip ${!weekNo ? "" : ""}" href="#/tests">
      <span class="wk-top">Тесты</span>
      <span class="wk-sub">до старта</span>
    </a>
    ${WEEKS.map(x => `<a class="wk-chip ${x.n === n ? "on" : ""}" href="#/week/${x.n}" data-week="${x.n}">
      <span class="wk-top">${x.n}</span>
      <span class="wk-sub">${esc(PHASES[x.phase].name)}</span>
    </a>`).join("")}
  </div>

  <section class="card">
    <div class="kicker">Неделя ${w.n} · ${esc(PHASES[w.phase].name)}</div>
    <h2>${esc(w.focus)}</h2>
    <p class="lead small">${esc(w.note)}</p>
    ${has ? "" : `<p class="notice">Веса не рассчитаны: введите результаты тестов.</p>`}
    <details class="acc">
      <summary>Почему неделя построена так</summary>
      <div><p class="small">${esc(w.why)}</p></div>
    </details>
  </section>

  <div class="weeks">
    ${w.days.map((d, i) => {
      const t = TEMPLATES[d.tpl];
      return `<a class="day-row" href="#/day/${w.n}/${i}">
        <div class="dow">${esc(d.dow)}</div>
        <div class="day-main">
          <div class="day-title">${esc(t.name)}</div>
          <div class="muted small">${d.tpl === "rest" ? "полный отдых" : esc(t.place) + " · " + esc(t.dur)}${d.test ? " · тест" : ""}</div>
        </div>
        <div class="arrow">›</div>
      </a>`;
    }).join("")}
  </div>`;
}

function scrollWeekIntoView() {
  const el = document.querySelector(".wk-chip.on");
  if (el && el.scrollIntoView) {
    el.scrollIntoView({ block: "nearest", inline: "center", behavior: "auto" });
  }
}

/* ---------- День ---------- */
function screenDay(wn, di) {
  const w = WEEKS.find(x => x.n === Number(wn));
  if (!w) return `<section class="card"><h2>Неделя не найдена</h2></section>`;
  const d = w.days[Number(di)];
  const t = TEMPLATES[d.tpl];
  if (!t) return `<section class="card"><h2>День не найден</h2></section>`;

  const blocks = t.blocks.map(b => {
    const items = b.items.map(it => mergedItem(it, d.over)).filter(it => it.sets !== 0);
    if (!items.length) return "";
    const head = b.pair
      ? `${esc(b.t)} <span class="pair-note">пара, без отдыха</span>`
      : esc(b.t);
    return `<section class="block">
      <div class="block-head">
        <h4>${head}</h4>
        ${b.pauseBefore
          ? `<span class="block-hint">пауза ${esc(b.pauseBefore)}</span>`
          : (!b.pair && t.defaultAfter && t.defaultAfter !== "—" ? `<span class="block-hint">переход ${esc(t.defaultAfter)}</span>` : "")}
      </div>
      <div class="rows">
        ${items.map((item, idx) => {
          const exId = (d.swap && d.swap[item.ex]) || item.ex;
          const ex = EX[exId] || { n: exId };
          const isLast = idx === items.length - 1;
          const rest = b.pair
            ? (isLast ? `отдых ${esc(b.restAfter || "60 с")} после пары` : "сразу следующее")
            : (item.rest && item.sets > 1 ? `между ${esc(item.rest)}` : "");
          const meta = [dosage(item), rest].filter(Boolean).join(" · ");
          return `<button class="row-item" data-ex="${exId}">
            <span class="ri-main">
              <span class="ri-name">${esc(ex.n)}</span>
              <span class="ri-meta">${meta}</span>
            </span>
            <span class="ri-load">${loadCell(item, ex)}</span>
            <span class="ri-arrow">›</span>
          </button>`;
        }).join("")}
      </div>
    </section>`;
  }).filter(Boolean).join("");

  return `
  <section class="hero tight">
    <div class="kicker">Неделя ${w.n} · ${esc(d.dow)}</div>
    <h1 class="h-day">${esc(t.name)}</h1>
    <p class="muted small">${d.tpl === "rest" ? "полный отдых" : esc(t.place) + " · " + esc(t.dur)}</p>
  </section>

  ${d.test ? `<section class="card test-card">
    <div class="kicker">Тест недели</div>
    <h3>${esc(d.test.title)}</h3>
    <ul class="tight">${(d.test.lines || []).map(l => `<li>${esc(l)}</li>`).join("")}</ul>
    <a class="btn small-btn" href="#/intake">Внести результат</a>
  </section>` : ""}

  ${blocks}

  <section class="card notes-card">
    <details class="acc">
      <summary>Обозначения нагрузки</summary>
      <div><ul class="tight">
        <li><b>Килограммы</b> — вес от вашего 5RM.</li>
        <li><b>«Без веса»</b> — упражнение без отягощения.</li>
        <li><b>«Свой вес»</b> — нагрузка — масса тела.</li>
        <li><b>«Подобрать вес»</b> — последние 1–2 повтора тяжёлые, но техника цела.</li>
      </ul></div>
    </details>
    <details class="acc">
      <summary>Как читать отдых</summary>
      <div>
        <ul class="tight">
          <li><b>Между</b> — пауза внутри упражнения.</li>
          <li><b>После</b> — пауза перед следующим упражнением.</li>
          <li><b>Пара</b> — упражнения идут подряд, отдых после обоих.</li>
        </ul>
        ${t.restWhy ? `<p class="muted small">${esc(t.restWhy)}</p>` : ""}
      </div>
    </details>
    <a class="link-row minor" href="#/rules"><span>Что делать, если…</span><span class="chev">›</span></a>
  </section>`;
}

/* ---------- шторка упражнения ---------- */
function openSheet(exId) {
  const ex = EX[exId];
  if (!ex) return;
  const existing = document.getElementById("sheet");
  if (existing) existing.remove();

  const isTop = ex.view === "top";
  const overlay = document.createElement("div");
  overlay.id = "sheet";
  overlay.className = "sheet-overlay";
  overlay.innerHTML = `
    <div class="sheet" role="dialog" aria-modal="true">
      <div class="sheet-grab"></div>
      <div class="sheet-head">
        <div>
          <div class="kicker small">${esc(ex.pat)}</div>
          <h3>${esc(ex.n)}</h3>
        </div>
        <button class="icon-btn" id="sheetClose" aria-label="Закрыть">✕</button>
      </div>

      ${ex.poses && ex.poses.length ? `<div class="sheet-anim" id="sheetAnim"></div>` : ""}

      <ol class="tight sheet-steps">${(ex.how || []).map(c => `<li>${esc(c)}</li>`).join("")}</ol>

      <div class="sheet-cols">
        <div>
          <h4>Ошибки</h4>
          <ul class="tight">${(ex.err || []).map(c => `<li>${esc(c)}</li>`).join("")}</ul>
        </div>
        <div>
          <h4>Нагрузка</h4>
          <p class="small">${esc(ex.load || (ex.metric ? "по 5RM" : "без веса"))}</p>
        </div>
      </div>

      ${ex.alt && ex.alt.length ? `<div class="sheet-alts">${ex.alt.map(a => `<span class="chip">${esc(a)}</span>`).join("")}</div>` : ""}

      <div class="row">
        <a class="btn primary small-btn" href="#/ex/${exId}" id="sheetMore">Подробнее</a>
        <button class="btn small-btn" id="sheetClose2">Закрыть</button>
      </div>
    </div>`;
  document.body.appendChild(overlay);
  document.body.classList.add("sheet-open");

  let ctl = null;
  const animBox = document.getElementById("sheetAnim");
  if (animBox && ex.poses) {
    ctl = FIG_ANIM.mount(animBox, ex.poses, null,
      isTop ? FIG_TOP.draw : FIG.draw);
  }

  function close() {
    if (ctl) ctl.stop();
    overlay.remove();
    document.body.classList.remove("sheet-open");
    document.removeEventListener("keydown", onKey);
  }
  function onKey(e) { if (e.key === "Escape") close(); }
  document.addEventListener("keydown", onKey);

  overlay.addEventListener("click", e => {
    if (e.target === overlay) close();
  });
  document.getElementById("sheetClose").addEventListener("click", close);
  document.getElementById("sheetClose2").addEventListener("click", close);
  document.getElementById("sheetMore").addEventListener("click", close);
}

/* ---------- Упражнение (полная карточка) ---------- */
function screenExercise(id) {
  const ex = EX[id];
  if (!ex) return `<section class="card"><h2>Упражнение не найдено</h2></section>`;
  const src = (ex.src || []).map(s => SOURCES[s]).filter(Boolean);
  const isTop = ex.view === "top";

  return `
  <section class="hero tight">
    <div class="kicker">${esc(ex.pat)} · ${esc(ex.eq)}</div>
    <h1>${esc(ex.n)}</h1>
    ${ex.en ? `<p class="muted small">${esc(ex.en)}</p>` : ""}
    <p class="lead small">${esc(ex.desc)}</p>
    <p class="small"><b>Нагрузка:</b> ${esc(ex.load || (ex.metric ? "по 5RM" : "без веса"))}</p>
  </section>

  ${ex.poses && ex.poses.length ? `<section class="card">
    <h4>Схема</h4>
    <div class="anim-wrap">
      <div class="anim" id="animFig"></div>
      <div class="anim-side">
        <div class="anim-label" id="animLabel"></div>
        <div class="row">
          <button class="btn small-btn" id="animPlay">Пауза</button>
          <button class="btn small-btn" id="animSpeed">×1</button>
        </div>
      </div>
    </div>
    <p class="muted small">${isTop
      ? "Вид сверху: траектория, точка постановки стопы и направление выхода."
      : "Схема показывает положение тела и суставов, а не внешний вид."}</p>
  </section>` : ""}

  <section class="card">
    <h4>Как выполнять</h4>
    <ol>${(ex.how || []).map(c => `<li>${esc(c)}</li>`).join("")}</ol>
  </section>

  <section class="card">
    <h4>Частые ошибки</h4>
    <ul>${(ex.err || []).map(c => `<li>${esc(c)}</li>`).join("")}</ul>
  </section>

  <section class="card">
    <h4>Зачем это в программе</h4>
    <p>${esc(ex.why)}</p>
    ${ex.note ? `<p class="notice">${esc(ex.note)}</p>` : ""}
  </section>

  ${ex.alt && ex.alt.length ? `<section class="card">
    <h4>Альтернативы</h4>
    <div class="row">${ex.alt.map(a => `<span class="chip">${esc(a)}</span>`).join("")}</div>
  </section>` : ""}

  ${src.length ? `<section class="card notes-card">
    <details class="acc">
      <summary>Научное обоснование</summary>
      <div class="sci-list">
        ${src.map(s => `<div class="sci-item">
          <div class="sci-claim">${esc(s.f)}</div>
          <div class="sci-meta">${esc(s.a)}, ${s.y} · ${esc(s.d)} · DOI ${esc(s.doi)}</div>
        </div>`).join("")}
      </div>
    </details>
  </section>` : ""}`;
}

/* ---------- Тесты ---------- */
function screenTests() {
  return `
  <section class="hero tight">
    <div class="kicker">До старта</div>
    <h1>Тесты</h1>
    <p class="lead small">Две сессии с отдыхом 48 часов. Тестирование не отнимает неделю у блока.</p>
    <a class="btn primary" href="#/intake">Ввести результаты</a>
  </section>

  <section class="card">
    <h3>T1 · зал, 60 мин</h3>
    <ol class="tight">
      <li>Вес утром натощак, обхваты: плечо, грудь, бедро, талия.</li>
      <li>Разминка 10 мин.</li>
      <li>Прыжок вверх с махом рук × 3 — лучшая попытка.</li>
      <li>Присед или гакк: 5RM.</li>
      <li>Жим лёжа: 5RM.</li>
      <li>Румынская тяга: 5RM (необязательно).</li>
    </ol>
  </section>

  <section class="card">
    <h3>T2 · манеж, 45 мин</h3>
    <ol class="tight">
      <li>Разминка + 3 прогрессивных ускорения.</li>
      <li>20 м × 3, отдых 2–3 мин, лучшая.</li>
      <li>505 × 3 каждой ногой.</li>
    </ol>
    <p class="muted small">Секундомер держит один и тот же человек. Сравнение только «до/после».</p>
  </section>

  <section class="card">
    <h3>Тесты внутри блока</h3>
    <ul class="tight">
      <li><b>Каждый понедельник</b> — прыжок вверх × 3, 3 минуты.</li>
      <li><b>Неделя 3</b> — тест 5RM приседа вместо рабочих подходов.</li>
      <li><b>Неделя 6</b> — итоговый тест: прыжок и присед.</li>
    </ul>
  </section>`;
}

/* ---------- Ввод результатов ---------- */
function screenIntake() {
  const p = profile || {};
  const f = (id, label, hint, step) => `
    <label class="field">
      <span class="label">${label}</span>
      <input id="${id}" type="number" inputmode="decimal" step="${step || "1"}"
        value="${p[id] != null ? p[id] : ""}" placeholder="—">
      <span class="hint">${hint}</span>
    </label>`;

  return `
  <section class="card">
    <h2>Результаты тестов</h2>
    <p class="muted small">Веса считаются из 5RM по формуле Эпли. После теста на 3-й неделе
    введите новые значения — веса пересчитаются сами.</p>
    <div class="form-grid">
      ${f("weight", "Вес, кг", "утром, натощак", "0.1")}
      ${f("height", "Рост, см", "", "1")}
      ${f("squat5", "Присед, 5RM", "вес на 5 повторов", "2.5")}
      ${f("bench5", "Жим, 5RM", "вес на 5 повторов", "2.5")}
      ${f("rdl5", "Румынская, 5RM", "необязательно", "2.5")}
      ${f("cmj", "Прыжок вверх, см", "необязательно", "0.5")}
    </div>
    <div class="row">
      <button class="btn primary" id="save">Сохранить</button>
      <button class="btn" id="clear">Очистить</button>
    </div>
    <p class="hint">Данные хранятся только на этом устройстве.</p>
  </section>

  <section class="card">
    <h4>Предварительный расчёт</h4>
    <div id="preview" class="preview muted small"></div>
  </section>`;
}

function bindIntake() {
  const save = document.getElementById("save");
  if (!save) return;
  const read = id => {
    const v = parseFloat(document.getElementById(id).value);
    return isNaN(v) ? null : v;
  };
  const preview = () => {
    const s = read("squat5"), b = read("bench5"), r = read("rdl5");
    const parts = [];
    if (s) parts.push(`Присед: максимум ≈ <b>${e1rm(s, 5)} кг</b>`);
    if (b) parts.push(`Жим: максимум ≈ <b>${e1rm(b, 5)} кг</b>`);
    if (r) parts.push(`Румынская: максимум ≈ <b>${e1rm(r, 5)} кг</b>`);
    document.getElementById("preview").innerHTML = parts.length ? parts.join(" · ") : "Введите хотя бы один результат.";
  };
  ["squat5", "bench5", "rdl5"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("input", preview);
  });
  preview();

  save.addEventListener("click", () => {
    const p = {
      weight: read("weight"), height: read("height"),
      squat5: read("squat5"), bench5: read("bench5"), rdl5: read("rdl5"),
      cmj: read("cmj")
    };
    p.squat1rm = p.squat5 ? e1rm(p.squat5, 5) : null;
    p.bench1rm = p.bench5 ? e1rm(p.bench5, 5) : null;
    p.rdl1rm = p.rdl5 ? e1rm(p.rdl5, 5) : null;
    saveProfile(p);
    location.hash = "#/program";
  });
  document.getElementById("clear").addEventListener("click", () => {
    localStorage.removeItem("fp_profile");
    profile = null;
    render();
  });
}

/* ---------- Упражнения (список) ---------- */
function screenExerciseList() {
  const groups = {};
  Object.keys(EX).forEach(id => {
    const key = EX[id].pat || "прочее";
    (groups[key] = groups[key] || []).push({ id, ex: EX[id] });
  });
  const order = ["техника", "координация", "ускорение", "максимальная скорость", "торможение",
    "смена направления", "перемещения", "прыжки", "сила", "задняя поверхность бедра",
    "внутренняя поверхность бедра", "голень", "жим", "тяга", "плечи", "руки", "кор",
    "восстановление", "выносливость"];
  const keys = Object.keys(groups).sort((a, b) => {
    const ia = order.indexOf(a), ib = order.indexOf(b);
    return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
  });

  return `
  <section class="hero tight">
    <div class="kicker">${Object.keys(EX).length} упражнений</div>
    <h1>Упражнения</h1>
    <p class="lead small">Техника, схемы и альтернативы.</p>
  </section>

  ${keys.map(k => `<section class="card">
    <h4>${esc(k)}</h4>
    <div class="ex-list">
      ${groups[k].map(({ id, ex }) => `<a class="ex-row" href="#/ex/${id}">
        <span class="ex-row-main">
          <span class="ex-row-name">${esc(ex.n)}
            ${ex.poses && ex.poses.length ? `<span class="pill c-high">схема</span>` : ""}
          </span>
          <span class="ex-row-desc">${esc(ex.desc)}</span>
        </span>
        <span class="ri-arrow">›</span>
      </a>`).join("")}
    </div>
  </section>`).join("")}`;
}

/* ---------- Наука / Правила ---------- */
function screenResearch(mode) {
  const isRules = mode === "rules";
  const order = { high: 0, moderate: 1, low: 2 };
  const list = Object.entries(SOURCES).sort((a, b) => order[a[1].c] - order[b[1].c]);

  return `
  <section class="hero tight">
    <div class="kicker">Доказательная база</div>
    <h1>${isRules ? "Правила" : "Наука"}</h1>
  </section>

  <div class="segmented">
    <a href="#/research" class="${isRules ? "" : "on"}">Источники</a>
    <a href="#/rules" class="${isRules ? "on" : ""}">Правила</a>
  </div>

  ${isRules ? `
    <section class="rules">
      ${RULES.map(r => `<div class="rule">
        <div class="rule-head"><span class="rule-id">${esc(r.id)}</span> <b>${esc(r.t)}</b></div>
        <p class="small">${esc(r.v)}</p>
        ${r.note ? `<p class="muted small">${esc(r.note)}</p>` : ""}
        ${r.src && r.src.length ? `<div class="muted small">Источники: ${r.src.map(s => SOURCES[s] ? SOURCES[s].a + " " + SOURCES[s].y : s).join("; ")}</div>` : ""}
      </div>`).join("")}
    </section>`
  : `
    <p class="muted small pad">Каждая ссылка проверена через Crossref. Переносимость: A — та же популяция, B — перенос, C — практика.</p>
    <section class="sources">
      ${list.map(([k, s]) => `<div class="src-card">
        <div class="src-head">
          <b>${esc(s.a)}</b> <span class="muted small">${s.y}</span>
          ${pill(s.c, "c-" + s.c)} ${pill("A/B: " + s.t, "t")}
        </div>
        <div class="muted small">${esc(s.d)}</div>
        <p class="small">${esc(s.f)}</p>
        <div class="muted small">DOI ${esc(s.doi)}</div>
      </div>`).join("")}
    </section>`}`;
}

/* ---------- анимация на странице упражнения ---------- */
let animCtl = null;
function bindAnim(id) {
  const ex = EX[id];
  const box = document.getElementById("animFig");
  if (!ex || !ex.poses || !box) return;
  animCtl = FIG_ANIM.mount(box, ex.poses, document.getElementById("animLabel"),
    ex.view === "top" ? FIG_TOP.draw : FIG.draw);

  const play = document.getElementById("animPlay");
  const speed = document.getElementById("animSpeed");
  if (play) play.addEventListener("click", () => {
    const on = animCtl.toggle();
    play.textContent = on ? "Пауза" : "Пуск";
  });
  if (speed) speed.addEventListener("click", () => {
    const next = speed.dataset.v === "0.5" ? 1 : 0.5;
    speed.dataset.v = String(next);
    speed.textContent = "×" + next;
    animCtl.setSpeed(next);
  });
}

/* ---------- маршрутизация ---------- */
function activeTabFor(p) {
  if (p[0] === "program" || p[0] === "week" || p[0] === "day" || p[0] === "tests") return "#/program";
  if (p[0] === "exercises" || p[0] === "ex") return "#/exercises";
  if (p[0] === "research" || p[0] === "rules") return "#/research";
  if (p[0] === "info" || p.length === 0) return "#/info";
  return "";
}

function render() {
  const raw = location.hash.replace(/^#\/?/, "");
  const p = raw.split("/").filter(Boolean);
  let html = "";
  const tab = activeTabFor(p);
  renderNav(tab);
  const isTabRoot = ["info", "program", "exercises", "research"].indexOf(p[0]) >= 0;
  $back.hidden = p.length === 0 || isTabRoot;

  if (p.length === 0 || p[0] === "info") html = screenInfo();
  else if (p[0] === "program") html = screenProgram();
  else if (p[0] === "week") {
    const n = Number(p[1]);
    localStorage.setItem("fp_week", String(n));
    html = screenProgram(n);
  }
  else if (p[0] === "day") html = screenDay(p[1], p[2]);
  else if (p[0] === "ex") html = screenExercise(p[1]);
  else if (p[0] === "exercises") html = screenExerciseList();
  else if (p[0] === "tests") html = screenTests();
  else if (p[0] === "intake") html = screenIntake();
  else if (p[0] === "research") html = screenResearch("sources");
  else if (p[0] === "rules") html = screenResearch("rules");
  else html = `<section class="card"><h2>Страница не найдена</h2><p><a href="#/info">На главную</a></p></section>`;

  $app.innerHTML = html;

  if (p[0] === "intake") bindIntake();
  if (p[0] === "ex") bindAnim(p[1]);
  if (p[0] === "program" || p[0] === "week") scrollWeekIntoView();
  if (p[0] === "day") {
    document.querySelectorAll(".row-item").forEach(btn => {
      btn.addEventListener("click", () => openSheet(btn.dataset.ex));
    });
  }
  window.scrollTo(0, 0);
}

$back.addEventListener("click", () => {
  if (history.length > 1) history.back();
  else location.hash = "#/info";
});

window.addEventListener("hashchange", render);
window.addEventListener("DOMContentLoaded", () => {
  if (!location.hash) location.hash = "#/info";
  render();
});
