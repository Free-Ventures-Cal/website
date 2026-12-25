import React, { useEffect, useRef, useState } from "react";

// The pixel rocket beside the Fellowship title. It builds itself block by block, like the
// skyline on the Incubations page, then lifts off and leaves the page. It plays once.
const DELAY = 1; // seconds before it starts, so the title is read first
const LENGTH = 10;
const BUILT = 5.6; // the last block has landed
const IGNITE = 6.4;
const LIFTOFF = 7.3;
const GONE = 9.4;
const SIZE = 6; // one block, including the gap after it

const NEW = [176, 77, 232]; // each block lands in this purple, then settles to its own color
const COLORS = {
  W: [240, 230, 249],
  w: [205, 184, 225],
  s: [148, 118, 176],
  d: [93, 62, 122],
  P: [176, 77, 232],
  p: [125, 63, 176],
  q: [74, 34, 108],
  n: [74, 43, 104],
  t: [50, 27, 74],
};
const FIRE = ["#ffffff", "#ffe9b0", "#fdb515", "#e8791c", "#a83a1c", "#5c1f24"];
const SMOKE = ["#36204a", "#573a70", "#8a6aa8"];

const times = (n, row) => Array(n).fill(row);
const BODY = "....wWWwwsd....";
const ROCKET = [
  ".......W.......",
  "......wWs......",
  "......wWs......",
  ".....wWWws.....",
  ".....wWWws.....",
  "....wWWwwsd....",
  "....wWWwwsd....",
  ...times(5, "...wwWWwwssd..."),
  ...times(7, BODY),
  ...times(3, "....pPPppqq...."),
  ...times(3, BODY),
  "....wWWWwwd....",
  "....wqWWWqd....", // the V
  "....wqWWWqd....",
  "....wWqWqwd....",
  "....wWqWqwd....",
  "....wWWqwwd....",
  "....wWWWwwd....",
  ...times(8, BODY),
  "...qwWWwwsdq...",
  "..pqwWWwwsdqq..",
  "..pqpPPppqqqq..",
  ".ppqpPPppqqqqq.",
  ".ppqpPPppqqqqq.",
  ".pp.pPPppqq.qq.",
  "....nnnnnnn....",
  "....n..n..n....",
];
const TALL = ROCKET.length;
const HALF = 7; // columns either side of the middle

const clamp = (n) => Math.max(0, Math.min(1, n));
// The same "random" number for the same input every time.
const noise = (a, b) => {
  const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return n - Math.floor(n);
};

// Every block with its place, counted from the middle and up from the ground, and when it lands.
const block = (x, y, c, top) => ({ x, y, c, at: 0.1 + (y / top) * (BUILT - 1.4) + noise(x, y) * 0.9 });
const BLOCKS = ROCKET.flatMap((row, r) =>
  [...row].flatMap((c, i) => (c === "." ? [] : [block(i - HALF, TALL - r, c, TALL)]))
);
const TOWER = [];
for (let y = 1; y <= 42; y++) {
  TOWER.push(block(11, y, "t", 42), block(15, y, "t", 42));
  const step = y % 8;
  TOWER.push(block(step < 4 ? 11 + step : 19 - step, y, "t", 42));
}
const ARMS = [14, 27, 38].flatMap((y) => [6, 7, 8, 9, 10].map((x) => block(x, y, "t", 42)));

function draw(g, width, height, time) {
  const cols = Math.floor(width / SIZE);
  const middle = Math.floor(cols / 2);
  const ground = Math.floor(height / SIZE) - 2; // the row the pad is on
  const put = (x, up, color) => {
    g.fillStyle = color;
    g.fillRect((middle + x) * SIZE, (ground - up) * SIZE, SIZE - 1, SIZE - 1);
  };
  const settle = ({ c, at }) => {
    const t = clamp((time - at) / 0.9);
    return `rgb(${COLORS[c].map((v, i) => Math.round(NEW[i] + (v - NEW[i]) * t)).join(",")})`;
  };
  // At the end, blocks vanish one by one instead of fading
  const leaving = clamp((time - 9) / 0.9);
  const stays = (x, y) => noise(x + 40, y + 7) >= leaving;

  const lift = Math.round(clamp((time - LIFTOFF) / (GONE - LIFTOFF)) ** 2.2 * (ground + 34));
  const beat = Math.floor(time * 18); // fire changes shape this many times a second
  const power = clamp((time - IGNITE) / 0.6);

  // The pad and the launch tower, whose arms pull back before liftoff
  for (let x = -14; x <= 18; x++) {
    if (time > noise(x, 2) * 0.5 && stays(x, 0)) put(x, 0, "#4a2b68");
  }
  TOWER.forEach((b) => time > b.at && stays(b.x, b.y) && put(b.x, b.y, settle(b)));
  const back = Math.floor(clamp((time - 5.9) / 0.5) * 5);
  ARMS.forEach((b) => time > b.at && b.x >= 6 + back && put(b.x, b.y, settle(b)));

  if (power > 0) {
    // Smoke: round puffs roll outward and rise. Where they overlap it is thicker and lighter.
    const puffs = new Map();
    const puff = (px, py, r) => {
      for (let y = Math.max(1, Math.ceil(py - r)); y <= py + r; y++) {
        for (let x = Math.ceil(px - r); x <= px + r; x++) {
          if (Math.abs(x) >= middle - 1) continue;
          const near = 1 - Math.hypot(x - px, y - py) / r;
          if (near > 0) puffs.set(y * 1000 + x, (puffs.get(y * 1000 + x) || 0) + near);
        }
      }
    };
    for (let i = 0; i < 44; i++) {
      const age = time - IGNITE - 0.1 - i * 0.045;
      if (age <= 0) continue;
      const side = i % 2 ? 1 : -1;
      const reach = (6 + noise(i, 3) * (middle - 12)) * (1 - Math.exp(-age * 1.8));
      const r = Math.min(5.5, 1.5 + age * 3.5) * (1 - clamp((age - 1.3) / 1.4));
      puff(side * (3 + reach), 1 + noise(i, 4) * 3 + age * (1 + noise(i, 5) * 3.5), r);
    }
    for (let i = 0; i < 26; i++) {
      const born = LIFTOFF + 0.45 + i * 0.05;
      const age = time - born;
      if (age <= 0.15) continue;
      const from = clamp((born - LIFTOFF) / (GONE - LIFTOFF)) ** 2.2 * (ground + 34) - 9;
      if (from > 0) puff((noise(i, 6) - 0.5) * (3 + age * 4), from, 1.6 + age * 2.2 - Math.max(0, age - 0.7) * 5);
    }
    puffs.forEach((thick, key) => {
      const y = Math.round(key / 1000);
      const x = key - y * 1000;
      const level = thick + (noise(x, y) - 0.5) * 0.35;
      if (level > 0.18 && stays(x, y)) put(x, y, SMOKE[level > 1.15 ? 2 : level > 0.55 ? 1 : 0]);
    });

    // Fire: hottest in the middle and by the engines, cooling through gold and orange to red
    const flame = (x, up, heat) => {
      const h = heat + (noise(x * 1.7, up + beat * 3) - 0.5) * 0.34;
      if (h > 0) put(x, up, FIRE[Math.min(5, Math.floor((1 - Math.min(0.999, h)) * 6))]);
    };
    const long = (9 + clamp((time - LIFTOFF) / 1.2) * 17) * power;
    for (let down = 0; down < long + 3 && lift - down > 0; down++) {
      const along = down / long;
      const wide = 3.6 + Math.sin(Math.min(1, along * 1.6) * Math.PI) * 1.3 - along * 1.6;
      for (let x = -5; x <= 5; x++) {
        const across = Math.abs(x) / wide;
        if (across < 1.15) flame(x, lift - down, 1.28 - along * 1.05 - across ** 2 * 0.6);
      }
    }
    // Where it hits the pad it splits and runs along the ground
    const hits = power * clamp(1.25 - lift / long);
    if (hits > 0) {
      const reach = 21 * hits;
      for (let x = -Math.ceil(reach); x <= reach; x++) {
        const out = Math.abs(x) / reach;
        for (let up = 1; up <= 5; up++) flame(x, up, 1.2 * hits - out * 0.95 - (up - 1) * (0.2 + out * 0.12));
      }
    }
  }

  const shake = power > 0 && lift < 6 ? (beat % 4 === 0 ? 1 : 0) * (SIZE / 6) : 0;
  g.save();
  g.translate(shake, 0);
  BLOCKS.forEach((b) => {
    if (time <= b.at) return;
    const lit = power > 0 && b.c === "n"; // the engines glow
    put(b.x, b.y + lift, lit ? FIRE[2 + (noise(b.x, beat) > 0.6 ? 1 : 0)] : settle(b));
  });
  g.restore();
}

export default function Rocket() {
  const canvas = useRef(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const el = canvas.current;
    const g = el && el.getContext("2d");
    if (!g) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDone(true);
      return undefined;
    }
    let time = -DELAY;
    let last = null;
    let frame;
    const tick = (now) => {
      time += last === null ? 0 : Math.min(0.05, (now - last) / 1000);
      last = now;
      if (time >= LENGTH) {
        setDone(true);
        return;
      }
      const ratio = window.devicePixelRatio || 1;
      const { clientWidth: width, clientHeight: height } = el;
      const [w, h] = [Math.round(width * ratio), Math.round(height * ratio)];
      if (el.width !== w || el.height !== h) {
        el.width = w;
        el.height = h;
      }
      g.setTransform(ratio, 0, 0, ratio, 0, 0);
      g.clearRect(0, 0, width, height);
      if (time > 0 && width) draw(g, width, height, time);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return done ? null : <canvas ref={canvas} className="rocket" aria-hidden="true" />;
}
