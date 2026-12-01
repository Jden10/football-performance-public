// Итоговый план для тренера: генерируется из app/program.js и app/data.js.
// Запуск: node tools/export-plan.js
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.resolve(__dirname, "..");
const app = path.join(root, "app");

function load() {
  const src = ["data.js", "loads.js", "program.js"]
    .map(f => fs.readFileSync(path.join(app, f), "utf8"))
    .join("\n");
  return vm.runInNewContext(src + "\n;({EX, SOURCES, LOADS, WEEKS, TEMPLATES, PHASES, QUALITIES, META, RULES})", {});
}
const D = load();
Object.keys(D.LOADS).forEach(id => { if (D.EX[id]) D.EX[id].load = D.LOADS[id]; });

const DAY = { Пн: "понедельник", Вт: "вторник", Ср: "среда", Чт: "четверг", Пт: "пятница", Сб: "суббота", Вс: "воскресенье" };

function dose(item, ex) {
  const reps = item.reps != null ? item.reps : "—";
  const base = `${item.sets}×${reps}`;
  if (item.pct && ex && ex.metric) return `${base} @${item.pct}%`;
  return base;
}

function dayLine(week, day) {
  const t = D.TEMPLATES[day.tpl];
  if (!t) return null;
  if (day.tpl === "rest") return "отдых";

  const parts = [];
  t.blocks.forEach(b => {
    const items = b.items
      .map(it => Object.assign({}, it, (day.over && day.over[it.ex]) || {}))
      .filter(it => it.sets !== 0);
    if (!items.length) return;

    const names = items.filter(item => item.ex !== "mobility").map(item => {
      const exId = (day.swap && day.swap[item.ex]) || item.ex;
      const ex = D.EX[exId] || { n: exId };
      return `${ex.n} ${dose(item, ex)}`;
    });

    if (b.pair && names.length > 1) parts.push(`суперсет (${names.join(" + ")})`);
    else parts.push(...names);
  });

  let line = parts.join(", ");
  if (day.test) line = `${parts.length ? line + ". " : ""}тест: ${day.test.title}`;
  return line;
}

const out = [];
const add = s => out.push(s);

add("# Программа: 6 недель");
add("");
add("## Цикл 6 недель");
add("");
add("1 — сила 1");
add("2 — сила 2");
add("3 — сила 3 + прикидка 5RM");
add("4 — мощность");
add("5 — скорость");
add("6 — подводка и итоговые тесты");
add("");
add("## Построение недели");
add("");
add("понедельник — сила ног");
add("вторник — верх 1: жим и подтягивания");
add("среда — манеж: скорость, торможение, смена направления");
add("четверг — отдых");
add("пятница — мощность и ноги");
add("суббота — верх 2: жим стоя и тяга, кор");
add("воскресенье — отдых");
add("");
add("## Как читать запись");
add("");
add("- **4×5 @80%** — четыре подхода по пять повторов с весом 80% от расчётного максимума.");
add("- **1RM** считается из 5RM по формуле Эпли: вес × (1 + 5/30). 80% от него — рабочий вес, а не разовый максимум.");
add("- **Прикидка 5RM** (неделя 3) — вместо последнего рабочего подхода: добавь 2,5–5 кг и сделай 5 чистых повторов. Новый 5RM пересчитывает все проценты ниже.");
add("- **Суперсет** — упражнения идут подряд без паузы, отдых после пары. Первым всегда идёт жим, вторым тяга.");
add("- **Пауза** — отдых между подходами. В контрасте «присед → прыжок» она 3 минуты: это окно потенцирования, а не отдых ради отдыха.");
add("");
add("## Разминка и паузы");
add("");
add("- Разминка: 6–8 минут мобильности в начале каждой сессии.");
add("- Манеж дополнительно: 3×40 м прогрессивного бега, 2×10 с у стены, 2×20 м A-skip, 2 прохода лестницы, 3 старта по сигналу.");
add("- Зал, день мощности: 2×8 подскоков и 3×3 технических торможения на дорожке 10–12 м.");
add("- Сила ног: 3 мин на присед, 2 мин на румынскую, 90 с на Nordic, 60 с на Copenhagen.");
add("- Верх: 90 с внутри суперсета, 45 с на плечи и руки.");
add("- Манеж: 90 с–3 мин на ускорения и спринт, 4 мин между блоками, 60–90 с на торможения, 2 мин на углы 90°.");
add("- Мощность: 90 с на прыжки, 2 мин на прыжки с тумбы, 90 с на работу одной ногой.");
add("");

D.WEEKS.forEach(week => {
  add(`## Неделя ${week.n}. ${week.focus}`);
  add("");
  week.days.forEach(day => {
    const line = dayLine(week, day);
    if (!line) return;
    const t = D.TEMPLATES[day.tpl];
    add(`**${DAY[day.dow]} (${t.name.toLowerCase()}):** ${line}`);
    add("");
  });
});

const md = out.join("\n");
fs.writeFileSync(path.join(root, "program", "program.md"), md, "utf8");

/* ---------- html для печати ---------- */
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const html = [];
out.forEach(l => {
  if (/^## /.test(l)) html.push(`<h3>${esc(l.slice(3))}</h3>`);
  else if (/^# /.test(l)) html.push(`<h1>${esc(l.slice(2))}</h1>`);
  else if (l.trim() === "") html.push("");
  else {
    const m = l.match(/^\*\*(.+?)\*\*(.*)$/);
    if (m) html.push(`<p><b>${esc(m[1])}</b>${esc(m[2])}</p>`);
    else html.push(`<p>${esc(l)}</p>`);
  }
});

const doc = `<!doctype html>
<html lang="ru"><head><meta charset="utf-8"><title>Программа: 6 недель</title>
<style>
  @page { size: A4; margin: 16mm 14mm; }
  body { font-family: -apple-system, "Segoe UI", Roboto, Arial, sans-serif; color: #16211b;
         font-size: 9.6pt; line-height: 1.42; max-width: 190mm; margin: 0 auto; padding: 14px; }
  h1 { font-size: 19pt; margin: 0 0 8px; }
  h3 { font-size: 12pt; margin: 14px 0 5px; color: #0b6b3a; border-bottom: 1px solid #dfe5e0; padding-bottom: 3px; page-break-after: avoid; }
  p { margin: 0 0 4px; }
  @media print { body { padding: 0; } h3 { page-break-after: avoid; } }
</style></head><body>
${html.join("\n")}
</body></html>`;

fs.writeFileSync(path.join(root, "program", "program.html"), doc, "utf8");

/* ---------- правила ---------- */
let rules = "# Правила программы\n\nСформировано из `app/data.js`.\n\n";
D.RULES.forEach(r => {
  rules += `## ${r.id}. ${r.t}\n\n- **Значение:** ${r.v}\n`;
  if (r.src && r.src.length) {
    rules += "- **Источники:** " + r.src.map(id => D.SOURCES && D.SOURCES[id] ? `${D.SOURCES[id].a} ${D.SOURCES[id].y} (${D.SOURCES[id].doi})` : id).join("; ") + "\n";
  }
  if (r.note) rules += `- **Примечание:** ${r.note}\n`;
  rules += "\n";
});
fs.writeFileSync(path.join(root, "research", "rules.md"), rules, "utf8");

console.log("plan", md.length, "chars");
