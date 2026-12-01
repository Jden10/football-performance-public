/* Схематичный человечек из линий. Углы в градусах: 0 = вниз, 90 = вперёд (вправо), 180 = вверх.
   Это схема, а не анатомия. */

const FIG = (function () {
  const L = { torso: 54, head: 12, thigh: 46, shin: 46, upper: 34, fore: 32, foot: 14 };
  const GROUND = 208;

  function pt(p0, len, deg) {
    const r = (deg * Math.PI) / 180;
    return { x: p0.x + len * Math.sin(r), y: p0.y + len * Math.cos(r) };
  }

  function line(a, b, cls) {
    return `<line class="${cls || "seg"}" x1="${a.x.toFixed(1)}" y1="${a.y.toFixed(1)}" x2="${b.x.toFixed(1)}" y2="${b.y.toFixed(1)}"/>`;
  }

  function draw(p) {
    const hip0 = { x: 100, y: 110 };
    const torso = p.torso != null ? p.torso : 180;
    const footF0 = p.footF != null ? p.footF : 90;
    const footB0 = p.footB != null ? p.footB : footF0;

    const kneeF0 = pt(hip0, L.thigh, p.thighF || 0);
    const ankleF0 = pt(kneeF0, L.shin, p.shinF || 0);
    const toeF0 = pt(ankleF0, L.foot, footF0);
    const kneeB0 = pt(hip0, L.thigh, p.thighB != null ? p.thighB : (p.thighF || 0));
    const ankleB0 = pt(kneeB0, L.shin, p.shinB != null ? p.shinB : (p.shinF || 0));
    const toeB0 = pt(ankleB0, L.foot, footB0);

    const shoulder0 = pt(hip0, L.torso, torso);
    const neck0 = pt(shoulder0, 8, torso);
    const head0 = pt(neck0, L.head + 4, torso);

    const upF = p.upF != null ? p.upF : 14;
    const foreF = p.foreF != null ? p.foreF : 9;
    const upB = p.upB != null ? p.upB : 10;
    const foreB = p.foreB != null ? p.foreB : 5;
    const elbowF0 = pt(shoulder0, L.upper, upF);
    const handF0 = pt(elbowF0, L.fore, foreF);
    const elbowB0 = pt(shoulder0, L.upper, upB);
    const handB0 = pt(elbowB0, L.fore, foreB);

    const raw = {
      hip: hip0, shoulder: shoulder0, neck: neck0, head: head0,
      kneeF: kneeF0, ankleF: ankleF0, toeF: toeF0,
      kneeB: kneeB0, ankleB: ankleB0, toeB: toeB0,
      elbowF: elbowF0, handF: handF0, elbowB: elbowB0, handB: handB0
    };

    const contact = p.contact || ["toeF", "toeB"];
    const lowest = Math.max.apply(null, contact.map(k => (raw[k] || raw.toeF).y));
    const shift = GROUND - lowest - (p.lift || 0);
    const dx = p.dx || 0;

    const P = {};
    Object.keys(raw).forEach(k => { P[k] = { x: raw[k].x + dx, y: raw[k].y + shift }; });

    const back = "seg back";
    let extra = "";

    if (p.wall) {
      const x = P.handF.x;
      extra += `<line class="wall" x1="${x.toFixed(1)}" y1="20" x2="${x.toFixed(1)}" y2="${GROUND}"/>`;
    }
    if (p.hurdle) {
      const hx = P.hip.x - 12, h = 26, w = 42;
      extra += `<line class="hurdle" x1="${hx}" y1="${GROUND}" x2="${hx}" y2="${GROUND - h}"/>`;
      extra += `<line class="hurdle" x1="${hx + w}" y1="${GROUND}" x2="${hx + w}" y2="${GROUND - h}"/>`;
      extra += `<line class="hurdle" x1="${hx}" y1="${GROUND - h}" x2="${hx + w}" y2="${GROUND - h}"/>`;
    }
    if (p.box) {
      const bx = P.toeF.x - 30, bw = 56, bh = 34;
      extra += `<rect class="box" x="${bx.toFixed(1)}" y="${(GROUND - bh).toFixed(1)}" width="${bw}" height="${bh}" rx="2"/>`;
    }
    if (p.bar === "shoulder") {
      const anchor = pt(P.shoulder, 10, torso + 180);
      extra += line(pt(anchor, 30, torso + 90), pt(anchor, 30, torso - 90), "bar");
    }
    if (p.bar === "hands") {
      extra += line(
        { x: P.handF.x - 27, y: P.handF.y },
        { x: P.handF.x + 27, y: P.handF.y },
        "bar"
      );
    }

    const arms = p.bar === "shoulder" ? "" :
      `${line(P.shoulder, P.elbowB, back)}${line(P.elbowB, P.handB, back)}${line(P.shoulder, P.elbowF)}${line(P.elbowF, P.handF)}`;

    return `<svg class="fig" viewBox="0 0 200 220" role="img">
      <line class="ground" x1="14" y1="${GROUND}" x2="186" y2="${GROUND}"/>
      ${extra}
      ${arms}
      ${line(P.hip, P.kneeB, back)}${line(P.kneeB, P.ankleB, back)}${line(P.ankleB, P.toeB, back)}
      ${line(P.hip, P.shoulder)}${line(P.shoulder, P.neck)}
      ${line(P.hip, P.kneeF)}${line(P.kneeF, P.ankleF)}${line(P.ankleF, P.toeF)}
      <line class="joint-line" x1="${(P.hip.x - 7).toFixed(1)}" y1="${P.hip.y.toFixed(1)}" x2="${(P.hip.x + 7).toFixed(1)}" y2="${P.hip.y.toFixed(1)}"/>
      <circle class="head" cx="${P.head.x.toFixed(1)}" cy="${P.head.y.toFixed(1)}" r="${L.head}"/>
      <circle class="joint" cx="${P.hip.x.toFixed(1)}" cy="${P.hip.y.toFixed(1)}" r="3"/>
      <circle class="joint" cx="${P.shoulder.x.toFixed(1)}" cy="${P.shoulder.y.toFixed(1)}" r="3"/>
      <circle class="joint" cx="${P.kneeF.x.toFixed(1)}" cy="${P.kneeF.y.toFixed(1)}" r="3"/>
    </svg>`;
  }

  return { draw };
})();

/* --- вид сверху: траектория, стопы, разворот корпуса --- */
const FIG_TOP = (function () {
  const S = 200;

  function arrow(x1, y1, x2, y2) {
    const a = Math.atan2(y2 - y1, x2 - x1);
    const len = 9;
    const p1 = { x: x2 - len * Math.cos(a - 0.4), y: y2 - len * Math.sin(a - 0.4) };
    const p2 = { x: x2 - len * Math.cos(a + 0.4), y: y2 - len * Math.sin(a + 0.4) };
    return `<line class="path-arrow" x1="${p1.x.toFixed(1)}" y1="${p1.y.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/>` +
      `<line class="path-arrow" x1="${p2.x.toFixed(1)}" y1="${p2.y.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/>`;
  }

  function draw(p) {
    const plan = p.plan || [];
    const path = plan.map((q, i) => `${i ? "L" : "M"}${q.x},${q.y}`).join(" ");
    let extra = "";

    if (plan.length > 1) {
      extra += `<path class="path" d="${path}"/>`;
      const first = plan[0], second = plan[1], last = plan[plan.length - 1], prev = plan[plan.length - 2];
      const ux = second.x - first.x, uy = second.y - first.y;
      const ul = Math.hypot(ux, uy) || 1;
      extra += arrow(first.x, first.y, first.x + (ux / ul) * 3, first.y + (uy / ul) * 3);
      extra += arrow(prev.x, prev.y, last.x, last.y);
    }

    if (p.turn && p.angle) {
      const r = 30;
      const a0 = (p.hIn != null ? p.hIn : 0) * Math.PI / 180;
      const a1 = (p.hOut != null ? p.hOut : 45) * Math.PI / 180;
      const s1 = { x: p.turn.x + r * Math.sin(a0), y: p.turn.y - r * Math.cos(a0) };
      const s2 = { x: p.turn.x + r * Math.sin(a1), y: p.turn.y - r * Math.cos(a1) };
      extra += `<path class="arc" d="M${s1.x.toFixed(1)},${s1.y.toFixed(1)} A${r},${r} 0 0 1 ${s2.x.toFixed(1)},${s2.y.toFixed(1)}"/>`;
      const mid = (a0 + a1) / 2;
      const lx = p.turn.x + (r + 16) * Math.sin(mid);
      const ly = p.turn.y - (r + 16) * Math.cos(mid);
      extra += `<text class="arc-label" x="${lx.toFixed(1)}" y="${ly.toFixed(1)}">${p.angle}°</text>`;
    }

    const h = p.h || 0;
    return `<svg class="fig fig-top" viewBox="0 0 ${S} ${S}" role="img">
      <rect class="pitch" x="4" y="4" width="${S - 8}" height="${S - 8}" rx="10"/>
      ${extra}
      <g transform="translate(${p.x.toFixed(1)},${p.y.toFixed(1)}) rotate(${h.toFixed(1)})">
        <line class="shoulders" x1="-16" y1="-1" x2="16" y2="-1"/>
        <line class="body" x1="0" y1="8" x2="0" y2="-4"/>
        <circle class="head-top" cx="0" cy="4.5" r="7.5"/>
        <line class="foot" x1="-8" y1="10" x2="-5" y2="15"/>
        <line class="foot" x1="8" y1="10" x2="5" y2="15"/>
        <line class="heading" x1="0" y1="-8" x2="0" y2="-18"/>
      </g>
    </svg>`;
  }

  return { draw };
})();


/* --- анимация: интерполяция поз --- */
const FIG_ANIM = (function () {
  const HOLD = 600;
  const MOVE = 900;

  function ease(t) { return t * t * (3 - 2 * t); }

  function interp(a, b, t) {
    const out = { c: t < 0.5 ? a.c : b.c };
    const skip = { contact: 1 };
    const keys = new Set(Object.keys(a).concat(Object.keys(b)));
    keys.forEach(k => {
      if (skip[k]) return;
      const x = a[k], y = b[k];
      if (typeof x === "number" || typeof y === "number") {
        const from = x != null ? x : (typeof y === "number" ? y : 0);
        const to = y != null ? y : (typeof x === "number" ? x : 0);
        out[k] = from + (to - from) * t;
      } else {
        out[k] = t < 0.5 ? x : y;
      }
    });
    out.contact = b.contact || a.contact;
    return out;
  }

  function mount(el, poses, labelEl, drawFn) {
    if (!el || !poses || !poses.length) return null;
    const render = drawFn || FIG.draw;
    let index = 0;
    let started = performance.now();
    let playing = true;
    let speed = 1;
    let timer = 0;

    function drawOne(pose) {
      el.innerHTML = render(pose);
      if (labelEl) labelEl.textContent = pose.c || "";
    }

    function tick() {
      if (document.hidden) return;
      const now = performance.now();
      const elapsed = (now - started) * speed;
      const current = poses[index];
      const next = poses[(index + 1) % poses.length];
      let pose;

      if (elapsed < HOLD) pose = current;
      else if (elapsed < HOLD + MOVE) pose = interp(current, next, ease((elapsed - HOLD) / MOVE));
      else {
        index = (index + 1) % poses.length;
        started = now;
        pose = poses[index];
      }

      drawOne(pose);
    }

    drawOne(poses[0]);
    timer = setInterval(tick, 33);

    return {
      toggle() {
        playing = !playing;
        if (playing) {
          started = performance.now();
          clearInterval(timer);
          timer = setInterval(tick, 33);
        } else {
          clearInterval(timer);
          timer = 0;
        }
        return playing;
      },
      stop() {
        playing = false;
        clearInterval(timer);
        timer = 0;
      },
      setSpeed(v) { speed = v; },
      get playing() { return playing; }
    };
  }

  return { mount, interp };
})();
