/* Позы для схем. Вынесены отдельно, чтобы не трогать библиотеку упражнений.
   Углы: 0 = вниз, 90 = вперёд, 180 = вверх. contact — какие точки стоят на земле. */

const POSE_VIEW = { cod45: "top", cod90: "top", cod180: "top" };

const POSES = {
  wallDrill: [
    { c: "Колено вверх", dx: -40, torso: 130, thighF: 95, shinF: 30, thighB: 10, shinB: 0,
      upF: 95, foreF: 95, upB: 95, foreB: 95, footF: 60, footB: 60, wall: true },
    { c: "Смена ног", dx: -40, torso: 130, thighF: 45, shinF: 5, thighB: 75, shinB: 35,
      upF: 95, foreF: 95, upB: 95, foreB: 95, footF: 60, footB: 60, wall: true }
  ],
  aSkip: [
    { c: "Колено вверх", torso: 168, thighF: 105, shinF: 45, thighB: -20, shinB: -10,
      upF: 125, foreF: 115, upB: 45, foreB: 35, footF: 120, footB: 70 },
    { c: "Смена ног", torso: 168, thighF: 50, shinF: 5, thighB: 80, shinB: 35,
      upF: 45, foreF: 35, upB: 125, foreB: 115, footF: 70, footB: 120 }
  ],
  pogo: [
    { c: "Стойка на носках", torso: 182, thighF: 0, shinF: 0, footF: 85, footB: 85 },
    { c: "Подскок", torso: 182, thighF: -4, shinF: -6, footF: 35, footB: 35, lift: 26 }
  ],
  decel3: [
    { c: "Разгон", torso: 155, thighF: 70, shinF: 25, thighB: -25, shinB: -5,
      upF: 40, foreF: 25, upB: 150, foreB: 140 },
    { c: "Остановка", torso: 200, thighF: 58, shinF: -28, thighB: 32, shinB: 12,
      upF: 70, foreF: 45, upB: 200, foreB: 190 }
  ],
  decel5: [
    { c: "Разгон", torso: 150, thighF: 72, shinF: 28, thighB: -28, shinB: -8,
      upF: 35, foreF: 20, upB: 155, foreB: 145 },
    { c: "Остановка", torso: 205, thighF: 62, shinF: -35, thighB: 26, shinB: 6,
      upF: 65, foreF: 40, upB: 205, foreB: 195 }
  ],
  cod45: [
    { c: "Подход", x: 100, y: 150, h: 0, plan: [{ x: 100, y: 178 }, { x: 100, y: 100 }, { x: 152, y: 48 }],
      turn: { x: 100, y: 100 }, angle: 45, hIn: 0, hOut: 45 },
    { c: "Постановка", x: 100, y: 104, h: 20, plan: [{ x: 100, y: 178 }, { x: 100, y: 100 }, { x: 152, y: 48 }],
      turn: { x: 100, y: 100 }, angle: 45, hIn: 0, hOut: 45 },
    { c: "Выход", x: 126, y: 74, h: 45, plan: [{ x: 100, y: 178 }, { x: 100, y: 100 }, { x: 152, y: 48 }],
      turn: { x: 100, y: 100 }, angle: 45, hIn: 0, hOut: 45 }
  ],
  cod90: [
    { c: "Подход", x: 100, y: 150, h: 0, plan: [{ x: 100, y: 178 }, { x: 100, y: 100 }, { x: 168, y: 100 }],
      turn: { x: 100, y: 100 }, angle: 90, hIn: 0, hOut: 90 },
    { c: "Постановка", x: 100, y: 104, h: 35, plan: [{ x: 100, y: 178 }, { x: 100, y: 100 }, { x: 168, y: 100 }],
      turn: { x: 100, y: 100 }, angle: 90, hIn: 0, hOut: 90 },
    { c: "Выход", x: 132, y: 100, h: 90, plan: [{ x: 100, y: 178 }, { x: 100, y: 100 }, { x: 168, y: 100 }],
      turn: { x: 100, y: 100 }, angle: 90, hIn: 0, hOut: 90 }
  ],
  cod180: [
    { c: "Подход", x: 100, y: 150, h: 0, plan: [{ x: 100, y: 178 }, { x: 100, y: 110 }, { x: 100, y: 40 }],
      turn: { x: 100, y: 110 }, angle: 180, hIn: 0, hOut: 180 },
    { c: "Разворот", x: 100, y: 112, h: 70, plan: [{ x: 100, y: 178 }, { x: 100, y: 110 }, { x: 100, y: 40 }],
      turn: { x: 100, y: 110 }, angle: 180, hIn: 0, hOut: 180 },
    { c: "Выход", x: 100, y: 84, h: 180, plan: [{ x: 100, y: 178 }, { x: 100, y: 110 }, { x: 100, y: 40 }],
      turn: { x: 100, y: 110 }, angle: 180, hIn: 0, hOut: 180 }
  ],
  squatJump: [
    { c: "Стойка", torso: 180, thighF: 0, shinF: 0, footF: 90 },
    { c: "Полуприсед", torso: 150, thighF: 58, shinF: -25, upF: 200, foreF: 190, footF: 90 },
    { c: "В прыжке", torso: 180, thighF: -8, shinF: -30, upF: 165, foreF: 165, lift: 36, footF: 80 }
  ],
  hurdleHop: [
    { c: "Замах", torso: 158, thighF: 55, shinF: -22, upF: 200, foreF: 190 },
    { c: "Над барьером", torso: 172, thighF: 62, shinF: 22, thighB: 34, shinB: 14,
      upF: 150, foreF: 140, lift: 34, footF: 70, hurdle: true }
  ],
  depthJump: [
    { c: "На тумбе", torso: 180, thighF: 0, shinF: 0, lift: 34, box: true },
    { c: "Приземление", torso: 148, thighF: 58, shinF: -28, upF: 60, foreF: 40 }
  ],
  calfRaise: [
    { c: "Стойка", torso: 182, thighF: 0, shinF: 0, footF: 90, footB: 90 },
    { c: "На носках", torso: 182, thighF: 0, shinF: 0, footF: 28, footB: 28, lift: 4 }
  ],
  ohp: [
    { c: "Снаряд у плеча", torso: 180, upF: 25, foreF: 115, upB: 25, foreB: 115, bar: "hands" },
    { c: "Над головой", torso: 180, upF: 150, foreF: 162, upB: 150, foreB: 162, bar: "hands" }
  ],
  row: [
    { c: "Наклон", torso: 120, thighF: 10, shinF: 2, upF: 0, foreF: 0, upB: 0, foreB: 0, bar: "hands" },
    { c: "Тяга", torso: 125, upF: 25, foreF: 105, upB: 25, foreB: 105, bar: "hands" }
  ],
  facePull: [
    { c: "Руки вперёд", torso: 178, upF: 85, foreF: 80, upB: 85, foreB: 80 },
    { c: "К лицу", torso: 178, upF: 25, foreF: 170, upB: 25, foreB: 170 }
  ],
  pallof: [
    { c: "Руки вперёд", torso: 178, upF: 90, foreF: 90, upB: 90, foreB: 90 },
    { c: "Держит корпус", torso: 176, upF: 15, foreF: 155, upB: 15, foreB: 155 }
  ],
  carry: [
    { c: "Шаг левой", torso: 178, thighF: 25, shinF: 10, thighB: -20, shinB: -5,
      upF: 2, foreF: 2, upB: 12, foreB: 8 },
    { c: "Шаг правой", torso: 178, thighF: -20, shinF: -5, thighB: 25, shinB: 10,
      upF: 2, foreF: 2, upB: 12, foreB: 8 }
  ],

  /* горизонтальные положения — проверены отдельно */
  sidePlank: [
    { c: "Планка", torso: 248, thighB: 78, shinB: 78, upF: 10, foreF: 90,
      upB: 10, foreB: 90, contact: ["ankleB", "elbowF"], footB: 60 },
    { c: "Подъём таза", torso: 252, thighB: 72, shinB: 72, upF: 8, foreF: 90,
      upB: 8, foreB: 90, contact: ["ankleB", "elbowF"], footB: 60 }
  ],
  copenhagen: [
    { c: "Старт", torso: 248, thighB: 78, shinB: 78, thighF: 70, shinF: 70,
      upF: 10, foreF: 90, upB: 10, foreB: 90, contact: ["ankleB", "elbowF"], footB: 60 },
    { c: "Подъём", torso: 252, thighB: 72, shinB: 72, thighF: 55, shinF: 55,
      upF: 8, foreF: 90, upB: 8, foreB: 90, contact: ["ankleB", "elbowF"], footB: 60 }
  ],
  deadBug: [
    { c: "Исходное", torso: 268, thighF: 160, shinF: 100, thighB: 150, shinB: 110,
      upF: 200, foreF: 190, upB: 190, foreB: 200, contact: ["hip", "shoulder"] },
    { c: "Вытяжение", torso: 268, thighF: 95, shinF: 90, thighB: 150, shinB: 110,
      upF: 240, foreF: 240, upB: 190, foreB: 200, contact: ["hip", "shoulder"] }
  ]
};
