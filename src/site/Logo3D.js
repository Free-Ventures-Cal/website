import React, { useEffect, useRef } from "react";
import { OUTLINE } from "./data/logoOutline";

const DEPTH = 27; // half the thickness of the V
const TILT = -0.16; // resting tilt
const START = -0.62; // starting angle
const SECONDS_PER_TURN = 16;
const LAYERS = 9; // outlines in the wireframe version
const SOLID = [146, 56, 207]; // #9238cf
const WIRE = [176, 77, 232]; // #b04de8

const length = Math.hypot(0.76, -0.52, 0.24);
const LIGHT = [0.76 / length, -0.52 / length, 0.24 / length];
const N = OUTLINE.length;

const area = (points) =>
  points.reduce((sum, a, i) => {
    const b = points[(i + 1) % points.length];
    return sum + a[0] * b[1] - b[0] * a[1];
  }, 0);
const WINDING = area(OUTLINE) > 0 ? 1 : -1;

// Returns a function that turns a point on the logo into a point on screen.
function camera(width, height, angle, tilt, time, scale) {
  const bob = Math.sin(time * 0.9) * 7;
  const [ca, sa, ct, st] = [Math.cos(angle), Math.sin(angle), Math.cos(tilt), Math.sin(tilt)];
  const rotate = (x, y, z) => {
    const X = x * ca + z * sa;
    const Z = -x * sa + z * ca;
    return [X, y * ct - Z * st, y * st + Z * ct];
  };
  const project = (x, y, z) => {
    const p = rotate(x, y, z);
    const k = (1100 / (1100 - p[2])) * scale;
    return [width / 2 + p[0] * k, height / 2 + bob + p[1] * k, p[2]];
  };
  return { rotate, project };
}

function drawSolid(g, { rotate, project }, scale) {
  const light = (normal) => {
    const q = rotate(...normal);
    return 0.4 + 0.62 * Math.max(0, q[0] * LIGHT[0] + q[1] * LIGHT[1] + q[2] * LIGHT[2]);
  };
  const tone = (b) => `rgb(${SOLID.map((c) => Math.round(Math.min(255, c * b))).join(",")})`;
  const gradient = (x0, y0, x1, y1, b0, b1) => {
    const fill = g.createLinearGradient(x0, y0, x1, y1);
    fill.addColorStop(0, tone(b0));
    fill.addColorStop(1, tone(b1));
    return fill;
  };
  const trace = (points) => {
    g.beginPath();
    points.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])));
    g.closePath();
  };

  const front = OUTLINE.map(([x, y]) => project(x, y, DEPTH));
  const back = OUTLINE.map(([x, y]) => project(x, y, -DEPTH));

  // The edges that face the viewer, drawn from far to near.
  const sides = [];
  for (let i = 0; i < N; i++) {
    const j = (i + 1) % N;
    const [a, b, c, d] = [front[i], front[j], back[j], back[i]];
    const facing = ((b[0] - a[0]) * (d[1] - a[1]) - (b[1] - a[1]) * (d[0] - a[0])) * WINDING;
    if (facing >= 0) continue;
    const ex = OUTLINE[j][0] - OUTLINE[i][0];
    const ey = OUTLINE[j][1] - OUTLINE[i][1];
    const e = Math.hypot(ex, ey) || 1;
    sides.push({
      depth: a[2] + b[2] + c[2] + d[2],
      points: [a, b, c, d],
      brightness: light([(ey / e) * WINDING, (-ex / e) * WINDING, 0]),
    });
  }
  sides.sort((p, q) => p.depth - q.depth);
  g.lineJoin = "round";
  g.lineWidth = 0.8;
  sides.forEach(({ points, brightness }) => {
    const [a, b, c, d] = points;
    trace(points);
    g.fillStyle = g.strokeStyle = gradient(
      (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (c[0] + d[0]) / 2, (c[1] + d[1]) / 2,
      brightness * 1.05, brightness * 0.88
    );
    g.fill();
    g.stroke();
  });

  // Whichever flat face is turned toward the viewer.
  const frontVisible = area(front) * WINDING > 0;
  if (!frontVisible && area(back) * WINDING >= 0) return;
  const face = frontVisible ? front : back;
  const b = Math.max(0.56, light([0, 0, frontVisible ? 1 : -1]));
  const xs = face.map((p) => p[0]);
  const ys = face.map((p) => p[1]);
  trace(face);
  g.fillStyle = gradient(
    Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys), b * 0.88, b * 1.14
  );
  g.fill();
  g.strokeStyle = tone(b * 0.8);
  g.lineWidth = 1.1 * scale;
  g.stroke();
}

function drawWire(g, { rotate, project }, time) {
  const line = (a, b, strength) => {
    const near = 0.76 + 0.24 * Math.max(-1, Math.min(1, (a[2] + b[2]) / 220));
    const v = Math.min(1, strength * near);
    g.strokeStyle = `rgb(${WIRE.map((c) => Math.round(c * v)).join(",")})`;
    g.beginPath();
    g.moveTo(a[0], a[1]);
    g.lineTo(b[0], b[1]);
    g.stroke();
  };
  const scan = Math.sin(time * 0.8) * DEPTH; // the bright line that sweeps through
  const layers = [];
  for (let i = 0; i < LAYERS; i++) {
    const z = -DEPTH + (2 * DEPTH * i) / (LAYERS - 1);
    layers.push({
      strength: 0.44 + 0.8 * Math.exp(-(((z - scan) / 9) ** 2)),
      points: OUTLINE.map(([x, y]) => project(x, y, z)),
    });
  }
  if (rotate(0, 0, 1)[2] < 0) layers.reverse();

  g.lineCap = "round";
  g.lineWidth = 1;
  const [far, near] = [layers[0].points, layers[LAYERS - 1].points];
  for (let i = 0; i < N; i += 6) line(far[i], near[i], 0.4);
  layers.forEach(({ strength, points }) => {
    g.lineWidth = strength > 0.8 ? 1.7 : 1.1;
    points.forEach((p, i) => line(p, points[(i + 1) % N], strength));
  });
}

// The turning V. "full" fills the screen behind the text; "wire" draws the outline version.
export default function Logo3D({ full = false, wire = false }) {
  const canvas = useRef(null);

  useEffect(() => {
    const el = canvas.current;
    const g = el.getContext("2d");
    if (!g) return undefined;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let angle = START;
    let tilt = TILT;
    let time = 0;
    let last = 0;
    let spin = 0; // extra speed left over from a drag, sideways and up or down
    let flip = 0;
    let drag = null;
    let frame;

    const draw = () => {
      const width = el.clientWidth;
      const height = el.clientHeight;
      if (!width || !height) return;
      const ratio = Math.min(2.5, window.devicePixelRatio || 1);
      const [w, h] = [Math.round(width * ratio), Math.round(height * ratio)];
      if (el.width !== w || el.height !== h) {
        el.width = w;
        el.height = h;
      }
      g.setTransform(ratio, 0, 0, ratio, 0, 0);
      g.clearRect(0, 0, width, height);
      const tall = full ? height * 0.26 : Math.max(height * 0.3, 110);
      const scale = Math.min((width * 0.5) / 234, tall / 190);
      const view = camera(width, height, angle, tilt, time, scale);
      if (wire) drawWire(g, view, time);
      else drawSolid(g, view, scale);
    };
    const tick = (now) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      time += dt;
      if (!drag) {
        angle += dt * ((2 * Math.PI) / SECONDS_PER_TURN + spin);
        spin *= Math.exp(-dt * 1.8);
        // Coast after a flick, then ease back to the nearest upright position.
        const upright = TILT + 2 * Math.PI * Math.round((tilt - TILT) / (2 * Math.PI));
        tilt += dt * (flip + (upright - tilt) * 0.8);
        flip *= Math.exp(-dt * 1.8);
      }
      draw();
      frame = requestAnimationFrame(tick);
    };
    const start = () => {
      cancelAnimationFrame(frame);
      last = 0;
      if (still.matches) draw();
      else frame = requestAnimationFrame(tick);
    };
    const down = (e) => {
      // Upside down, sideways drags reverse so the logo still follows the pointer.
      drag = { x: e.clientX, y: e.clientY, side: Math.cos(tilt) < 0 ? -1 : 1 };
      spin = flip = 0;
      el.setPointerCapture(e.pointerId);
    };
    const move = (e) => {
      if (!drag) return;
      const turn = (e.clientX - drag.x) * 0.01 * drag.side;
      const roll = (drag.y - e.clientY) * 0.01;
      drag.x = e.clientX;
      drag.y = e.clientY;
      angle += turn;
      tilt += roll;
      spin = turn * 60;
      flip = roll * 60;
      draw();
    };
    const up = () => {
      drag = null;
    };

    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    window.addEventListener("resize", draw);
    if (still.addEventListener) still.addEventListener("change", start);
    draw();
    start();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", draw);
      if (still.removeEventListener) still.removeEventListener("change", start);
    };
  }, [full, wire]);

  const label = wire
    ? "The Free Ventures V as an unfinished wireframe, slowly turning"
    : "The Free Ventures V in purple, slowly turning";
  return (
    <div className={full ? "logo3d logo3d-full" : "logo3d"}>
      <canvas ref={canvas} role="img" aria-label={label} />
    </div>
  );
}
