import React, { useEffect, useRef } from "react";

// A pixel-block Berkeley that builds itself, from the hills to the top of the Campanile.
// Then the tower zaps the logo to pieces and a plane tows a banner across the sky.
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
const PACE = 1.6; // higher builds faster
const TIP = { x: 30, y: 56 }; // the light on top of the Campanile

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
  const built = Math.max(...blocks.map((b) => b.at)) / PACE;
  blocks.forEach((b) => {
    b.at /= PACE;
  });
  blocks.push({ ...TIP, color: COLORS.gold, at: built + 0.8 });

  return blocks.sort((a, b) => a.at - b.at);
}

const BANNER = "BUILD FOR CALIFORNIA";
const LETTERS = {
  A: "01110 10001 10001 11111 10001 10001 10001",
  B: "11110 10001 10001 11110 10001 10001 11110",
  C: "01111 10000 10000 10000 10000 10000 01111",
  D: "11110 10001 10001 10001 10001 10001 11110",
  F: "11111 10000 10000 11110 10000 10000 10000",
  I: "11111 00100 00100 00100 00100 00100 11111",
  L: "10000 10000 10000 10000 10000 10000 11111",
  N: "10001 11001 10101 10101 10011 10001 10001",
  O: "01110 10001 10001 10001 10001 10001 01110",
  R: "11110 10001 10001 11110 10100 10010 10001",
  U: "10001 10001 10001 10001 10001 10001 01110",
};
const PLANE = [
  "b...............",
  "bb......www.....",
  "bbb....bwwwbb...",
  "bbbbbbbbbbbbbbb.",
  ".bbbbbbbbbbbbbb.",
  "....dddddddb....",
  "......dddd......",
];
const PLANE_COLORS = { b: "#d9c2ec", d: "#7d3fb0", w: "#d6a546" };
const CAL_BLUE = "#002676"; // UC Berkeley’s colors, for the banner
const CAL_GOLD = "#fdb515";
const ROPE = 8;
const BANNER_WIDTH = BANNER.length * 6 + 5;

// Draws the plane with its banner trailing behind. x is the plane's nose.
function drawPlane(g, x, y, px, time) {
  const dot = (cx, cy, color) => {
    g.fillStyle = color;
    g.fillRect(Math.round(x) + cx * px, Math.round(y) + cy * px, px, px);
  };
  PLANE.forEach((row, cy) =>
    [...row].forEach((c, cx) => c !== "." && dot(cx - 16, cy, PLANE_COLORS[c]))
  );
  const blade = Math.floor(time * 12) % 2;
  dot(-1, 3 - blade * 2, "#d9c2ec");
  dot(-1, 4 + blade * 2, "#d9c2ec");
  for (let i = 0; i < ROPE; i++) dot(-17 - i, 3, "#7a6b86");

  const left = -16 - ROPE - BANNER_WIDTH;
  for (let cx = 0; cx < BANNER_WIDTH; cx++) {
    const wave = Math.round(Math.sin(cx / 9 + time * 3) * 1.2);
    const glyph = LETTERS[BANNER[Math.floor((cx - 3) / 6)]];
    for (let cy = 0; cy < 11; cy++) {
      const inside = glyph && (cx - 3) % 6 < 5 && cy >= 2 && cy < 9;
      const lit = inside && glyph.split(" ")[cy - 2][(cx - 3) % 6] === "1";
      const edge = cy === 0 || cy === 10;
      dot(left + cx, cy - 2 + wave, lit || edge ? CAL_GOLD : CAL_BLUE);
    }
  }
}

// A jagged line of blocks from the tower to the logo. It changes shape several times a second.
function drawBolt(g, from, to, size, time) {
  const steps = Math.round(Math.hypot(to.x - from.x, to.y - from.y) / size) * 2;
  const shape = Math.floor(time * 8);
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const kink = Math.floor(t * 7);
    const a = (noise(kink, shape) - 0.5) * 5;
    const b = (noise(kink + 1, shape) - 0.5) * 5;
    const bend = (a + (b - a) * (t * 7 - kink)) * Math.sin(Math.PI * t) * size;
    const x = from.x + (to.x - from.x) * t;
    const y = from.y + (to.y - from.y) * t + bend;
    g.fillStyle = i % 3 ? "#ffd98a" : "#ffffff";
    g.fillRect(Math.round(x / size) * size, Math.round(y / size) * size, size - 1, size - 1);
  }
}

// Turns whatever the logo looks like right now into loose blocks.
function shatter(logo, width, height, size) {
  const small = document.createElement("canvas");
  small.width = Math.ceil(width / size);
  small.height = Math.ceil(height / size);
  const g = small.getContext("2d");
  g.drawImage(logo, 0, 0, width / size, height / size);
  const { data } = g.getImageData(0, 0, small.width, small.height);
  const pieces = [];
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 12) continue;
    const cell = i / 4;
    const x = (cell % small.width) * size;
    const y = Math.floor(cell / small.width) * size;
    const [r1, r2, r3] = [noise(x, y), noise(y, x), noise(x + 7, y)];
    pieces.push({ x, y, vx: -40 - r1 * 170, vy: 60 - r2 * 230, life: 1.2 + r3 * 1.4, gold: r3 > 0.8 });
  }
  return pieces;
}

// "logo" is a ref around the 3D logo, and onZap is called at the moment it breaks apart.
export default function Skyline({ logo, onZap }) {
  const city = useRef(null);
  const sky = useRef(null);

  useEffect(() => {
    const el = city.current;
    const g = el.getContext("2d");
    const air = sky.current.getContext("2d");
    if (!g || !air) return undefined;
    const blocks = buildScene();
    const lit = blocks[blocks.length - 1].at + SETTLE;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const began = performance.now();
    let settled = 0; // blocks before this one are finished and never need drawing again
    let zapAt = null;
    let pieces = null;
    let brokeAt = 0;
    let frame;

    const measure = () => {
      const width = el.clientWidth;
      const height = el.clientHeight;
      const size = Math.max(4, Math.floor(Math.min(width / 200, (height * 0.6) / 58, 10)));
      const ground = height - (width > 640 ? 164 : 214); // just above the text
      return { width, height, size, ground, middle: Math.round(width / 2) };
    };

    const drawCity = (time, { size, ground, middle }) => {
      for (let i = settled; i < blocks.length && blocks[i].at <= time; i++) {
        const { x, y, color, at } = blocks[i];
        const age = Math.min(1, (time - at) / SETTLE);
        const rgb = color.map((c, k) => Math.round(NEW[k] + (c - NEW[k]) * age));
        g.fillStyle = `rgb(${rgb.join(",")})`;
        g.fillRect(middle + x * size, ground - (y + 1) * size, size - 1, size - 1);
        if (age === 1 && i === settled) settled++;
      }
    };

    const drawSky = (time, { width, height, size, ground, middle }) => {
      air.clearRect(0, 0, width, height);
      const tip = { x: middle + TIP.x * size, y: ground - (TIP.y + 1) * size };
      const px = Math.max(2, Math.round(size / 2));
      const planeY = 60 + Math.max(24, (tip.y - 60) * 0.4);
      const length = (16 + ROPE + BANNER_WIDTH) * px;
      if (still) {
        drawPlane(air, middle + length / 2, planeY, px, 0);
        return;
      }
      if (time < lit) return;
      if (zapAt === null) zapAt = time + 0.9;

      // The tip charges up, then fires.
      const charge = Math.min(1, 1 - (zapAt - time) / 0.9);
      if (!pieces) {
        air.fillStyle = `rgba(255, 217, 138, ${0.35 * charge})`;
        const glow = Math.round(charge * 3);
        for (let x = -glow; x <= glow; x++)
          for (let y = -glow; y <= glow; y++)
            if (Math.abs(x) + Math.abs(y) <= glow)
              air.fillRect(tip.x + x * size, tip.y + y * size, size - 1, size - 1);
      }
      if (time > zapAt && time < zapAt + 0.8)
        drawBolt(air, tip, { x: middle, y: height / 2 }, size, time);
      if (!pieces && time > zapAt + 0.45) {
        const image = logo.current && logo.current.querySelector("canvas");
        pieces = image && image.width ? shatter(image, width, height, size) : [];
        brokeAt = time;
        onZap();
      }
      if (!pieces) return;

      const age = time - brokeAt;
      if (age < 3)
        pieces.forEach((p) => {
          if (age > p.life) return;
          air.globalAlpha = 1 - age / p.life;
          air.fillStyle = p.gold ? "#ffd98a" : "#b04de8";
          const x = p.x + p.vx * age;
          const y = p.y + p.vy * age + 150 * age * age;
          air.fillRect(Math.round(x / size) * size, Math.round(y / size) * size, size - 1, size - 1);
        });
      air.globalAlpha = 1;

      // The plane crosses, then comes round again after a pause.
      const speed = Math.max(55, width / 13);
      const lap = (width + length) / speed + 15;
      const flown = age - 1.6;
      if (flown > 0) drawPlane(air, (flown % lap) * speed, planeY, px, time);
    };

    const draw = () => {
      const time = still ? Infinity : (performance.now() - began) / 1000;
      const view = measure();
      drawCity(time, view);
      drawSky(time, view);
      if (!still) frame = requestAnimationFrame(draw);
    };
    const fit = () => {
      const ratio = window.devicePixelRatio || 1;
      [g, air].forEach((c) => {
        c.canvas.width = Math.round(c.canvas.clientWidth * ratio);
        c.canvas.height = Math.round(c.canvas.clientHeight * ratio);
        c.setTransform(ratio, 0, 0, ratio, 0, 0);
      });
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
  }, [logo, onZap]);

  return (
    <>
      <canvas
        ref={city}
        className="skyline"
        role="img"
        aria-label="A pixel Berkeley skyline, with a plane towing a banner that reads Build for California"
      />
      <canvas ref={sky} className="skyline" aria-hidden="true" />
    </>
  );
}
