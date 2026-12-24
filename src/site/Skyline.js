import React, { useEffect, useRef } from "react";

// A pixel-block Berkeley that builds itself, from the hills to the top of the Campanile.
// x counts blocks from the middle of the screen and y counts blocks up from the ground.
const COLORS = {
  hill: [20, 11, 30],
  far: [44, 25, 62],
  dark: [16, 8, 24],
  wall: [50, 27, 74],
  light: [74, 43, 104],
  roof: [35, 18, 53],
  gold: [214, 165, 70],
};
const NEW = [176, 77, 232]; // each block lands in this purple, then settles to its own color
const SETTLE = 0.9; // seconds

// The same "random" number for the same block every time.
const noise = (x, y) => {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return n - Math.floor(n);
};

function buildScene() {
  const blocks = [];
  let start = 0;
  let speed = 0; // seconds per row
  const put = (x, y, color, extra = 0) =>
    blocks.push({ x, y, color: COLORS[color], at: start + y * speed + noise(x, y) * 1.6 + extra });
  const box = (x, y, w, h, color, extra) => {
    for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) put(x + i, y + j, color, extra);
  };
  const from = (seconds, perRow) => {
    start = seconds;
    speed = perRow;
  };

  // Berkeley hills
  from(0, 0.2);
  for (let x = -150; x <= 150; x++) {
    const h = 15 + 5 * Math.sin(x / 23 + 1) + 3 * Math.sin(x / 9) + 1.5 * Math.sin(x / 4);
    box(x, 0, 1, Math.round(h), "hill");
  }

  // Golden Gate Bridge, far off to the left
  from(7, 0.2);
  box(-150, 6, 88, 1, "far");
  [-94, -74].forEach((x) => {
    box(x, 0, 1, 27, "far");
    box(x + 3, 0, 1, 27, "far");
    [11, 16, 21, 26].forEach((y) => box(x + 1, y, 2, 1, "far"));
  });
  for (let x = -120; x <= -62; x++) {
    const towers = [-92.5, -72.5];
    const sag = x > -91 && x < -74 ? 8 + ((x + 82.5) / 10) ** 2 * 18 : null;
    const away = Math.min(...towers.map((t) => Math.abs(x - t)));
    const y = Math.round(sag === null ? 26 - away * 1.15 : sag);
    if (y > 6 && away > 1.5) {
      put(x, y, "far");
      if (x % 3 === 0) box(x, 7, 1, y - 7, "roof");
    }
  }

  // Doe Library
  from(10, 0.5);
  box(-60, 0, 40, 2, "light");
  box(-59, 2, 38, 11, "wall");
  for (let x = -57; x < -22; x += 4) {
    box(x, 4, 2, 7, "dark");
    if (noise(x, 1) > 0.35) box(x, 4, 2, 6, "gold", 15 + noise(x, 2) * 5);
  }
  box(-60, 13, 40, 1, "light");
  for (let i = 0; i < 5; i++) box(-58 + i * 2, 14 + i, 36 - i * 4, 1, "roof");

  // Sather Gate
  from(15, 0.5);
  [-10, -5, 4, 9].forEach((x) => {
    box(x, 0, 2, 11, "light");
    put(x, 12, "gold", 9);
    put(x + 1, 12, "gold", 9);
    box(x, 11, 2, 1, "wall");
  });
  box(-8, 8, 3, 1, "wall");
  box(6, 8, 3, 1, "wall");
  [[-3, 11], [-2, 12], [-1, 13], [0, 13], [1, 13], [2, 12], [3, 11]].forEach(([x, y]) => {
    put(x, y, "light");
    put(x, y - 2, "wall");
  });
  put(0, 14, "gold", 9);

  // South Hall
  from(17, 0.5);
  box(43, 0, 20, 11, "wall");
  box(43, 11, 20, 1, "light");
  box(44, 12, 18, 4, "roof");
  box(45, 16, 16, 1, "light");
  [45, 50, 55, 60].forEach((x) => box(x, 17, 1, 4, "wall"));
  for (let x = 45; x < 62; x += 3) {
    [2, 7].forEach((y) => {
      const lit = noise(x, y) > 0.45;
      box(x, y, 1, 3, lit ? "gold" : "dark", lit ? 9 + noise(x, y) * 5 : 0.5);
    });
  }

  // Wheeler Hall
  from(13, 0.5);
  box(68, 0, 32, 3, "light");
  box(69, 3, 30, 11, "roof");
  for (let x = 70; x < 98; x += 3) box(x, 3, 1, 9, "light");
  for (let x = 71; x < 97; x += 3) if (noise(x, 5) > 0.6) box(x, 4, 2, 3, "gold", 14);
  box(68, 14, 32, 1, "light");
  box(72, 15, 24, 2, "wall");

  // Trees
  from(20, 0.6);
  [-66, -17, 15, 20, 39, 65, 103].forEach((x) => {
    box(x, 0, 1, 2, "wall");
    box(x - 2, 2, 5, 3, "roof");
    box(x - 1, 5, 3, 1, "roof");
  });

  // The Campanile, last
  from(18, 0.34);
  box(25, 0, 11, 3, "light");
  box(27, 3, 7, 33, "wall");
  box(27, 3, 1, 33, "light");
  box(33, 3, 1, 33, "roof");
  for (let y = 6; y < 27; y += 5) box(30, y, 1, 3, "dark");
  box(29, 30, 3, 3, "gold", 4);
  put(30, 31, "dark", 4.5);
  box(26, 36, 9, 1, "light");
  box(27, 37, 7, 6, "wall");
  [28, 30, 32].forEach((x) => box(x, 37, 1, 5, "gold", 4));
  box(26, 43, 9, 1, "light");
  box(26, 44, 1, 3, "light");
  box(34, 44, 1, 3, "light");
  for (let i = 0; i < 4; i++) box(27 + i, 44 + i * 3, 7 - i * 2, 3, i % 2 ? "light" : "wall");
  put(30, 56, "gold", 3);

  return blocks.sort((a, b) => a.at - b.at);
}

export default function Skyline() {
  const canvas = useRef(null);

  useEffect(() => {
    const el = canvas.current;
    const g = el.getContext("2d");
    if (!g) return undefined;
    const blocks = buildScene();
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const began = performance.now();
    let settled = 0; // blocks before this one are finished and never need drawing again
    let frame;

    const draw = () => {
      const time = still ? Infinity : (performance.now() - began) / 1000;
      const fits = Math.min(el.clientWidth / 200, el.clientHeight / 58, 10);
      const size = Math.max(4, Math.floor(fits));
      const middle = Math.round(el.clientWidth / 2);
      for (let i = settled; i < blocks.length && blocks[i].at <= time; i++) {
        const { x, y, color, at } = blocks[i];
        const age = Math.min(1, (time - at) / SETTLE);
        const rgb = color.map((c, k) => Math.round(NEW[k] + (c - NEW[k]) * age));
        g.fillStyle = `rgb(${rgb.join(",")})`;
        g.fillRect(middle + x * size, el.clientHeight - (y + 1) * size, size - 1, size - 1);
        if (age === 1 && i === settled) settled++;
      }
      if (settled < blocks.length) frame = requestAnimationFrame(draw);
    };
    const fit = () => {
      const ratio = window.devicePixelRatio || 1;
      el.width = Math.round(el.clientWidth * ratio);
      el.height = Math.round(el.clientHeight * ratio);
      g.setTransform(ratio, 0, 0, ratio, 0, 0);
      settled = 0;
      cancelAnimationFrame(frame);
      draw();
    };

    fit();
    window.addEventListener("resize", fit);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", fit);
    };
  }, []);

  return <canvas ref={canvas} className="skyline" aria-hidden="true" />;
}
