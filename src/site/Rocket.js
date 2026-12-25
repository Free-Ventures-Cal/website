import React, { useEffect, useRef, useState } from "react";
import { OUTLINE } from "./data/logoOutline";

// The rocket beside the Fellowship title. Six sections are stacked, one for each week of
// the program, then it lifts off and leaves the page. It plays once, for LENGTH seconds.
const DELAY = 1; // seconds before it starts, so the title is read first
const LENGTH = 10;
const STEP = 1.1; // seconds between sections
const IGNITE = 6.7;
const LIFTOFF = 7.5;
const GONE = 9.7;

const R = 15; // half the rocket's width
const NOZZLE = 13; // height of the engine bells
const TALL = 300;

const clamp = (n) => Math.max(0, Math.min(1, n));
// The same "random" number for the same input every time.
const noise = (a, b) => {
  const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return n - Math.floor(n);
};
const spread = (a, b) => noise(a, b) * 2 - 1;

// ---- Soft round images that the fire and smoke are made of ----

function sprite(paint) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 96;
  paint(canvas.getContext("2d"));
  return canvas;
}

function glow(g, x, y, r, rgb, alpha) {
  const fill = g.createRadialGradient(x, y, 0, x, y, r);
  fill.addColorStop(0, `rgba(${rgb},${alpha})`);
  fill.addColorStop(0.45, `rgba(${rgb},${alpha * 0.45})`);
  fill.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = fill;
  g.fillRect(x - r, y - r, r * 2, r * 2);
}

const makeSprites = () => ({
  // From the hottest part of the flame to the coolest
  fire: ["255,246,222", "255,214,120", "255,158,46", "240,92,20", "150,40,16"].map((rgb) =>
    sprite((g) => glow(g, 48, 48, 48, rgb, 0.9))
  ),
  // Lumpy clouds, lit from above
  smoke: [1, 2, 3].map((seed) =>
    sprite((g) => {
      for (let i = 0; i < 16; i++) {
        const a = noise(i, seed) * 6.28;
        const d = noise(i, seed + 9) * 24;
        const [x, y] = [48 + Math.cos(a) * d, 48 + Math.sin(a) * d];
        const shade = Math.round(150 - (y - 48) * 2);
        glow(g, x, y, 14 + noise(i, seed + 20) * 9, `${shade},${shade - 14},${shade + 12}`, 0.34);
      }
    })
  ),
});

function stamp(g, image, x, y, size, alpha) {
  g.globalAlpha = Math.max(0, alpha);
  g.drawImage(image, x - size / 2, y - size / 2, size, size);
}

// ---- The rocket, measured upward from the bottom of the engines ----

function metal(g, r, dark) {
  const fill = g.createLinearGradient(-r, 0, r, 0);
  const tones = dark
    ? ["#2b1140", "#6f33a0", "#a765dc", "#5b2885", "#210c33"]
    : ["#57505f", "#cfc9d6", "#fbfafc", "#b4adbd", "#494250"];
  [0, 0.22, 0.4, 0.72, 1].forEach((stop, i) => fill.addColorStop(stop, tones[i]));
  return fill;
}

function tube(g, from, to, dark) {
  g.fillStyle = metal(g, R, dark);
  g.fillRect(-R, -to, R * 2, to - from);
  g.fillStyle = "rgba(30,20,40,0.35)"; // the seam where sections meet
  g.fillRect(-R, -to, R * 2, 1);
}

const SECTIONS = [
  function engines(g) {
    [-9.5, 9.5, 0].forEach((x) => {
      const bell = g.createLinearGradient(x - 5, 0, x + 5, 0);
      ["#17121c", "#8d8496", "#241c2b"].forEach((c, i) => bell.addColorStop(i / 2, c));
      g.fillStyle = bell;
      g.beginPath();
      g.moveTo(x - 2.2, -NOZZLE);
      g.quadraticCurveTo(x - 4.4, -7, x - 4.8, 0);
      g.lineTo(x + 4.8, 0);
      g.quadraticCurveTo(x + 4.4, -7, x + 2.2, -NOZZLE);
      g.fill();
    });
    [-1, 1].forEach((side) => {
      const fin = g.createLinearGradient(side * R, 0, side * (R + 15), 0);
      fin.addColorStop(0, "#8a45c2");
      fin.addColorStop(1, "#3b1758");
      g.fillStyle = fin;
      g.beginPath();
      g.moveTo(side * R, -50);
      g.lineTo(side * (R + 14), -18);
      g.lineTo(side * (R + 14), -5);
      g.lineTo(side * R, -14);
      g.fill();
    });
    tube(g, NOZZLE - 1, 34, true);
  },
  (g) => tube(g, 34, 104),
  function markedTank(g) {
    tube(g, 104, 176);
    g.save();
    g.translate(0.5, -140);
    g.scale(0.088, 0.088);
    g.fillStyle = "#7d2fb8";
    g.beginPath();
    OUTLINE.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
    g.fill();
    g.restore();
  },
  (g) => tube(g, 176, 194, true),
  (g) => tube(g, 194, 238),
  function noseCone(g) {
    const r = R + 3.5;
    g.fillStyle = metal(g, r);
    g.beginPath();
    g.moveTo(-R, -238);
    g.lineTo(-r, -245);
    g.lineTo(-r, -266);
    g.bezierCurveTo(-r, -282, -7, -294, 0, -TALL);
    g.bezierCurveTo(7, -294, r, -282, r, -266);
    g.lineTo(r, -245);
    g.lineTo(R, -238);
    g.fill();
    g.fillStyle = "rgba(30,20,40,0.28)";
    g.fillRect(-0.5, -TALL + 5, 1, 57);
    g.fillRect(-r, -246, r * 2, 1);
  },
];

// The launch tower beside it, which swings its arms away before liftoff.
function drawTower(g, x, ground, away) {
  g.strokeStyle = "#4b2468";
  g.lineWidth = 1.2;
  const [left, right, top] = [x + 46, x + 62, ground - 262];
  g.beginPath();
  [left, right].forEach((side) => {
    g.moveTo(side, ground);
    g.lineTo(side, top);
  });
  for (let y = ground, i = 0; y > top + 1; y -= 262 / 14, i++) {
    g.moveTo(i % 2 ? left : right, y);
    g.lineTo(i % 2 ? right : left, y - 262 / 14);
    g.moveTo(left, y - 262 / 14);
    g.lineTo(right, y - 262 / 14);
  }
  [92, 184, 226].forEach((h) => {
    g.moveTo(left, ground - h);
    g.lineTo(left - (28 - away * 24), ground - h - away * 10);
  });
  g.stroke();
}

// ---- One moment of the animation ----

function draw(g, sprites, width, height, time) {
  const x = width / 2;
  const ground = height - 14;
  const rise = (t) => clamp((t - LIFTOFF) / (GONE - LIFTOFF)) ** 2.3 * (ground + 210);
  const bottom = (t) => ground - 6 - rise(t); // where the engines are
  const burning = time > IGNITE;
  const heat = clamp((time - IGNITE) / 0.5);
  const ending = 1 - clamp((time - (LENGTH - 1.1)) / 1.1);
  const showing = clamp(time * 1.6) * ending;

  g.globalAlpha = showing;
  drawTower(g, x, ground, clamp((time - 6.3) / 0.7));
  g.fillStyle = "#4b2468";
  g.fillRect(x - 78, ground, 156, 2);

  // Nothing burns or billows below the ground.
  g.save();
  g.beginPath();
  g.rect(0, 0, width, ground);
  g.clip();

  if (burning) {
    // Clouds roll out along the ground, and a thinner trail hangs behind the rocket
    for (let i = 0; i < 90; i++) {
      const born = IGNITE + i * 0.022;
      const age = time - born;
      if (age <= 0) continue;
      const side = i % 2 ? 1 : -1;
      const reach = side * (12 + (50 + noise(i, 3) * 150) * (1 - Math.exp(-age * 1.5)));
      const y = ground - 8 - noise(i, 4) * 20 - age * (6 + noise(i, 5) * 22);
      const fade = clamp(age * 5) * clamp(1.15 - age / 2.6) * ending;
      stamp(g, sprites.smoke[i % 3], x + reach, y, 44 + age * 46, 0.62 * fade);
    }
    for (let i = 0; i < 60; i++) {
      const born = LIFTOFF + i * 0.035;
      const age = time - born;
      if (age <= 0.12) continue;
      const y = Math.min(ground - 12, bottom(born) + 70 + age * 30);
      stamp(g, sprites.smoke[i % 3], x + spread(i, 6) * (8 + age * 16), y, 30 + age * 46, 0.4 * clamp(1 - age / 1.6) * ending);
    }
  }

  const shake = burning ? spread(Math.floor(time * 40), 1) * 0.9 * heat : 0;
  const base = bottom(time);

  if (burning) {
    g.globalCompositeOperation = "lighter";
    const flicker = 0.88 + noise(Math.floor(time * 24), 2) * 0.24;
    // Light thrown on the smoke and the ground
    const near = clamp(1 - rise(time) / 260);
    stamp(g, sprites.fire[2], x, Math.min(ground, base + 40), 300 * flicker, 0.24 * heat);
    stamp(g, sprites.fire[3], x, ground, 360, 0.2 * heat * near);

    // Hot gas leaves the engines, slows, spreads and cools from white to red
    const every = 0.002;
    const life = 0.42;
    const latest = Math.floor((time - IGNITE) / every);
    const first = Math.max(0, latest - Math.floor(life / every));
    for (let i = first; i <= latest; i++) {
      const born = IGNITE + i * every;
      const age = (time - born) / (life * (0.6 + noise(i, 8) * 0.4));
      if (age < 0 || age > 1) continue;
      const power = clamp((born - IGNITE) / 0.5);
      let y = bottom(born) + (30 + 190 * age - 40 * age * age) * age ** 0.55 * (0.35 + 0.65 * power);
      let px = x + spread(i, 9) * (9 + age * 20) + shake;
      if (y > ground - 4) {
        px += (spread(i, 9) > 0 ? 1 : -1) * (y - ground + 4) * 0.95; // turned aside by the ground
        y = ground - 4 - noise(i, 10) * 10;
      }
      const cool = Math.min(4, Math.floor(age * 4.6 + Math.abs(spread(i, 9)) * 0.9));
      const size = (20 + age * 32) * (0.8 + noise(i, 11) * 0.5) * (0.5 + power * 0.5);
      stamp(g, sprites.fire[cool], px, y, size, 0.3 * (1 - age) ** 0.7);
    }

    // The white-hot core, with the bright diamonds real engines make
    const core = Math.min(ground - base, 92 * heat * flicker);
    if (core > 2) {
      const fill = g.createLinearGradient(0, base, 0, base + core);
      fill.addColorStop(0, "rgba(255,250,235,0.95)");
      fill.addColorStop(0.5, "rgba(255,214,130,0.6)");
      fill.addColorStop(1, "rgba(255,150,50,0)");
      g.globalAlpha = heat;
      g.fillStyle = fill;
      g.beginPath();
      g.moveTo(x - 11 + shake, base - 1);
      g.quadraticCurveTo(x - 9, base + core * 0.55, x, base + core);
      g.quadraticCurveTo(x + 9, base + core * 0.55, x + 11 + shake, base - 1);
      g.fill();
      for (let i = 0; i < 4; i++) {
        const y = base + 10 + i * 17 * flicker;
        if (y < base + core) stamp(g, sprites.fire[0], x + shake, y, 21 - i * 3, 0.75 * heat);
      }
    }
    g.globalCompositeOperation = "source-over";
  }

  // Each section is lowered into place, then they fly as one
  SECTIONS.forEach((section, i) => {
    const age = clamp((time - i * STEP) / 0.85);
    if (!age) return;
    g.save();
    g.globalAlpha = clamp(age * 2);
    g.translate(x + shake, base - (1 - age) ** 3 * 60);
    section(g);
    g.restore();
  });

  // Firelight on the engines
  if (burning) {
    g.globalCompositeOperation = "lighter";
    stamp(g, sprites.fire[2], x, base - 2, 74, 0.5 * heat);
    g.globalCompositeOperation = "source-over";
  }
  g.restore();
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
    const sprites = makeSprites();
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
      if (time > 0 && width) draw(g, sprites, width, height, time);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return done ? null : <canvas ref={canvas} className="rocket" aria-hidden="true" />;
}
