import React, { useEffect, useRef, useState } from "react";

// A pixel rocket beside the Fellowship title. One piece lands for each of the six weeks,
// then it lifts off and leaves the page. It plays once, for LENGTH seconds.
const DELAY = 1; // seconds before it starts, so the title is read first
const LENGTH = 10;
const WEEK = 1.1; // seconds between pieces
const IGNITE = 6.8;
const LIFTOFF = 7.6;
const GONE = 9.4;

const COLORS = {
  w: [201, 178, 220],
  p: [125, 63, 176],
  l: [158, 84, 212],
  d: [85, 38, 111],
};
const NEW = [207, 155, 242]; // blocks land in this color, then settle to their own
const GLASS = [42, 20, 58];
const GOLD = [253, 181, 21];
const FLAME = ["#fdb515", "#ffd98a", "#ffffff", "#e08a1e"];

// One piece per week, bottom to top. "at" is the row each piece starts on.
const PIECES = [
  { at: 16, rows: ["....ddddd....", "...ddddddd..."] },
  { at: 12, rows: ["...wwwwwww...", "...ppppppp...", "...wwwwwww...", "...wwwwwww..."] },
  { at: 13, rows: ["..p.......p..", ".pp.......pp.", "ppp.......ppp", "ppp.......ppp", "pp.........pp"] },
  { at: 8, rows: ["...wwdddww...", "...wdgggdw...", "...wdgggdw...", "...wwdddww..."] },
  { at: 4, rows: ["....wwwww....", "...wwwwwww...", "...wwwwwww...", "...wwwwwww..."] },
  { at: 0, rows: ["......l......", ".....lll.....", ".....lll.....", "....lllll...."] },
];
const ROWS = 18;
const COLS = 13;

const clamp = (n) => Math.max(0, Math.min(1, n));
const mix = (a, b, t) => `rgb(${a.map((c, i) => Math.round(c + (b[i] - c) * t)).join(",")})`;
// The same "random" number for the same input every time.
const noise = (a, b) => {
  const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return n - Math.floor(n);
};

const BLOCKS = PIECES.flatMap(({ at, rows }, week) =>
  rows.flatMap((row, r) =>
    [...row].flatMap((c, x) => (c === "." ? [] : [{ x, y: at + r, c, start: week * WEEK + noise(x, r) * 0.25 }]))
  )
);

function draw(g, width, height, time) {
  const size = 9;
  const block = (x, y) => g.fillRect(Math.round(x), Math.round(y), size - 1, size - 1);
  const left = Math.round((width - COLS * size) / 2);
  const ground = height - 38;
  const flight = clamp((time - LIFTOFF) / (GONE - LIFTOFF));
  const lift = flight ** 2.4 * (ground + 160);
  const burning = time > IGNITE;
  const shake = burning && flight < 0.35 ? (noise(Math.floor(time * 30), 1) - 0.5) * 3 : 0;
  const top = ground - ROWS * size - lift;
  const ending = 1 - clamp((time - (LENGTH - 1.2)) / 1.2);

  // The launch pad
  g.globalAlpha = clamp(time * 2) * ending;
  g.fillStyle = "#55266f";
  for (let i = -2; i < COLS + 2; i++) block(left + i * size, ground);

  // Smoke rolls out along the ground
  if (burning) {
    for (let i = 0; i < 46; i++) {
      const age = time - IGNITE - noise(i, 3) * 1.5;
      if (age <= 0) continue;
      const side = noise(i, 5) - 0.5;
      const reach = side * 260 * (1 - Math.exp(-age * 1.4));
      g.globalAlpha = 0.6 * clamp(1 - age / 2) * ending;
      g.fillStyle = i % 3 ? "#7d3fb0" : "#ab93bd";
      block(width / 2 + reach, ground - size - age * 16 * noise(i, 7));
    }
  }

  // The flame
  if (burning) {
    const power = 2 + clamp((time - IGNITE) / 0.8) * 3 + flight * 5;
    for (let x = 4; x < 9; x++) {
      const long = power * (1 - Math.abs(x - 6) * 0.22) * (0.7 + noise(x, Math.floor(time * 20)) * 0.6);
      for (let y = 0; y < long; y++) {
        if (top + (ROWS + y + 1) * size > ground) break; // stops at the pad
        g.globalAlpha = 1 - y / (long + 2);
        g.fillStyle = FLAME[Math.floor(noise(x + y, Math.floor(time * 16)) * FLAME.length)];
        block(left + x * size + shake, top + (ROWS + y) * size);
      }
    }
  }

  // The rocket itself
  const light = clamp((time - IGNITE) / 0.4);
  BLOCKS.forEach(({ x, y, c, start }) => {
    const age = clamp((time - start) / 0.55);
    if (!age) return;
    const drop = (1 - age) ** 3 * 70;
    g.globalAlpha = age;
    g.fillStyle = c === "g" ? mix(GLASS, GOLD, light) : mix(NEW, COLORS[c], clamp((time - start - 0.3) / 0.6));
    block(left + x * size + shake, top + y * size - drop);
  });

  // The week counter
  g.globalAlpha = clamp(time * 2) * ending;
  g.fillStyle = "#ab93bd";
  g.font = '400 15px "Geist", "Helvetica Neue", Arial, sans-serif';
  g.textAlign = "center";
  const week = Math.min(6, Math.floor(time / WEEK) + 1);
  g.fillText(burning ? "Liftoff" : `Week ${week}`, width / 2, height - 6);
  g.globalAlpha = 1;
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
      const ratio = Math.min(2, window.devicePixelRatio || 1);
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
