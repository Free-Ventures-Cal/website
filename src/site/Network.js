import React, { useEffect, useRef, useState } from "react";
import { OUTLINE } from "./data/logoOutline";

// The pixel neural network beside the Fellowship title. It builds itself, signals run through
// it, then its blocks regroup into the V and break apart. It plays once, for LENGTH seconds.
const DELAY = 1; // seconds before it starts, so the title is read first
const LENGTH = 10;
const SIGNALS = 2.8; // signals start running
const REGROUP = 6.8; // the blocks fly to the V
const FORMED = 8.0;
const BREAK = 8.9; // the V comes apart
const SIZE = 6; // one block, including the gap after it

const NEW = [176, 77, 232];
const NODE = [96, 52, 138];
const LIT = [226, 196, 246];
const GOLD = [253, 181, 21];
const LOGO = [160, 66, 224];

const LAYERS = [3, 5, 5, 4, 2]; // nodes in each column
const ACROSS = 14; // blocks between columns
const DOWN = 9; // blocks between nodes
const DISC = [".###.", "#####", "#####", "#####", ".###."];

const clamp = (n) => Math.max(0, Math.min(1, n));
const ease = (t) => t * t * (3 - 2 * t);
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const css = (c) => `rgb(${c.map(Math.round).join(",")})`;
// The same "random" number for the same input every time.
const noise = (a, b) => {
  const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return n - Math.floor(n);
};

// Everything is placed in blocks, measured from the middle of the drawing.
const nodes = LAYERS.flatMap((count, layer) =>
  Array.from({ length: count }, (_, i) => ({
    layer,
    x: (layer - (LAYERS.length - 1) / 2) * ACROSS,
    y: Math.round((i - (count - 1) / 2) * DOWN),
  }))
);

// Each node links to the closest few in the next column.
const links = nodes.flatMap((from, a) =>
  nodes
    .map((to, b) => ({ from, to, b }))
    .filter(({ to }) => to.layer === from.layer + 1)
    .sort((p, q) => Math.abs(p.to.y - from.y) - Math.abs(q.to.y - from.y))
    .slice(0, 3)
    .map(({ to, b }) => ({ from, to, a, b }))
);

// The V, filled in with blocks.
const inside = (x, y) =>
  OUTLINE.reduce((hit, [x1, y1], i) => {
    const [x2, y2] = OUTLINE[(i + 1) % OUTLINE.length];
    return y1 > y !== y2 > y && x < ((x2 - x1) * (y - y1)) / (y2 - y1) + x1 ? !hit : hit;
  }, false);
const V = [];
for (let y = -20; y <= 20; y++) {
  for (let x = -24; x <= 24; x++) if (inside(x * 5.4, y * 5.4 - 3)) V.push({ x, y });
}

// Every block of every node, and the place in the V it moves to.
const blocks = nodes.flatMap((node, n) =>
  DISC.flatMap((row, r) =>
    [...row].flatMap((c, i) => (c === "." ? [] : [{ n, node, x: node.x + i - 2, y: node.y + r - 2 }]))
  )
);
const count = Math.max(blocks.length, V.length);
const order = V.map((cell, i) => ({ cell, key: noise(i, 9) })).sort((a, b) => a.key - b.key);
const pieces = Array.from({ length: count }, (_, i) => ({
  ...blocks[i % blocks.length],
  spare: i >= blocks.length, // only needed once the V forms
  goal: order[i % order.length].cell,
  seed: i,
}));

function draw(g, width, height, time) {
  const [cx, cy] = [Math.round(width / 2), Math.round(height / 2)];
  const put = (x, y, color, size = SIZE - 1) => {
    g.fillStyle = color;
    const inset = (SIZE - size) / 2;
    g.fillRect(cx + x * SIZE + inset, cy + y * SIZE + inset, size, size);
  };

  // Signals: a wave leaves the first column over and over, and each node flashes as it arrives
  const crossing = 0.52; // seconds from one column to the next
  const waves = [0, 1.05, 2.1].map((t) => SIGNALS + t);
  const flash = (n) => {
    const { layer } = nodes[n];
    return Math.max(
      0,
      ...waves.map((start, w) => {
        const age = time - start - layer * crossing;
        return age < 0 || noise(n, w) < 0.2 ? 0 : 1 - age / 0.55;
      })
    );
  };

  // The links, drawn as small dots, brighter each time a wave has been through
  const linksGone = clamp((time - REGROUP) / 0.5);
  links.forEach(({ from, to, a, b }, i) => {
    const start = 0.9 + from.layer * 0.35 + noise(i, 1) * 0.3;
    if (time < start) return;
    const drawn = clamp((time - start) / 0.6);
    const [x1, x2] = [from.x + 4, to.x - 4];
    const learned = waves.filter((t) => time > t + from.layer * crossing).length / 3;
    for (let x = x1; x <= x2; x++) {
      const t = (x - x1) / (x2 - x1);
      if (t > drawn || noise(x, i) < linksGone) continue;
      put(x, Math.round(from.y + (to.y - from.y) * t), css(mix([74, 43, 104], [146, 88, 196], learned)), 3);
    }
    waves.forEach((w, k) => {
      if (noise(a * 7 + b, k) < 0.35) return;
      const t = (time - w - from.layer * crossing) / crossing;
      if (t < 0 || t > 1 || time > REGROUP) return;
      for (let tail = 0; tail < 3; tail++) {
        const x = Math.round(x1 + (x2 - x1) * t) - tail;
        if (x < x1) continue;
        const y = Math.round(from.y + ((to.y - from.y) * (x - x1)) / (x2 - x1));
        put(x, y, css(mix(LIT, NEW, tail / 2)), SIZE - 1 - tail);
      }
    });
  });

  // The nodes land block by block, then their blocks regroup into the V
  pieces.forEach((p) => {
    const lands = 0.1 + p.node.layer * 0.4 + noise(p.seed, 2) * 0.7;
    const move = ease(clamp((time - REGROUP - noise(p.seed, 3) * 0.35) / (FORMED - REGROUP - 0.35)));
    if (time < lands || (p.spare && move === 0)) return;
    if (time > BREAK + noise(p.seed, 4) * 0.95) return;
    const output = p.node.layer === LAYERS.length - 1;
    const settled = mix(NEW, NODE, clamp((time - lands) / 0.8));
    const color = mix(mix(settled, output ? GOLD : LIT, clamp(flash(p.n))), LOGO, move);
    const drift = Math.sin(move * Math.PI) * (noise(p.seed, 5) - 0.5) * 8;
    put(p.x + (p.goal.x - p.x) * move, p.y + (p.goal.y - p.y) * move + drift, css(color));
  });
}

export default function Network() {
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
      const fit = Math.min(1, width / 400); // shrinks to fit narrower windows
      g.scale(fit, fit);
      if (time > 0 && width) draw(g, width / fit, height / fit, time);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return done ? null : <canvas ref={canvas} className="network" aria-hidden="true" />;
}
