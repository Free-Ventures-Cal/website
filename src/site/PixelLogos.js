import React, { useEffect, useRef } from "react";
import { berkeleyFounders } from "./data/berkeleyFounders";

const FADE = 1; // seconds
const HOLD = 1.8;
const TURN = FADE * 2 + HOLD; // one logo, start to finish

// Shrinks a logo to a small grid and keeps the squares it covers. The third number makes
// each square fade at a slightly different moment.
function toBlocks(image) {
  const aspect = image.width / image.height;
  const rows = Math.round(aspect > 3 ? 15 : aspect > 1.5 ? 24 : 34);
  const cols = Math.round(rows * aspect);
  const small = document.createElement("canvas");
  small.width = cols;
  small.height = rows;
  const g = small.getContext("2d");
  g.imageSmoothingQuality = "high";
  g.drawImage(image, 0, 0, cols, rows);
  const { data } = g.getImageData(0, 0, cols, rows);
  const blocks = [];
  for (let i = 0; i < cols * rows; i++) {
    const strength = data[i * 4 + 3] / 255;
    if (strength > 0.3) {
      blocks.push([i % cols, Math.floor(i / cols), Math.random(), Math.min(1, strength + 0.2)]);
    }
  }
  return { cols, rows, blocks };
}

// Shows one pixelated logo at a time, fading in and out.
export default function PixelLogos() {
  const canvas = useRef(null);

  useEffect(() => {
    const el = canvas.current;
    const g = el.getContext("2d");
    if (!g) return undefined;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const logos = [];
    berkeleyFounders.forEach(({ logo }, i) => {
      const image = new Image();
      image.onload = () => {
        logos[i] = toBlocks(image);
      };
      image.src = `${process.env.PUBLIC_URL}/berkeley/${logo}`;
    });
    let began = null;
    let frame;

    const draw = (now) => {
      frame = requestAnimationFrame(draw);
      if (!logos[0]) return;
      if (began === null) began = now;
      const time = (now - began) / 1000;
      const logo = logos[Math.floor(time / TURN) % berkeleyFounders.length];
      const ratio = window.devicePixelRatio || 1;
      const [width, height] = [el.clientWidth, el.clientHeight];
      const [w, h] = [Math.round(width * ratio), Math.round(height * ratio)];
      if (el.width !== w || el.height !== h) {
        el.width = w;
        el.height = h;
      }
      g.setTransform(ratio, 0, 0, ratio, 0, 0);
      g.clearRect(0, 0, width, height);
      if (!logo) return;

      const t = time % TURN;
      const shown = still ? 1 : Math.min(1, t / FADE, (TURN - t) / FADE);
      const size = Math.max(2, Math.floor(Math.min(width / logo.cols, height / logo.rows, 5)));
      const gap = size > 3 ? 1 : 0.5;
      const left = Math.round((width - logo.cols * size) / 2);
      const top = Math.round((height - logo.rows * size) / 2);
      const fill = g.createLinearGradient(left, top, width - left, height - top);
      fill.addColorStop(0, "#e3c4f7");
      fill.addColorStop(1, "#a94be0");
      g.fillStyle = fill;
      logo.blocks.forEach(([x, y, delay, strength]) => {
        g.globalAlpha = Math.max(0, Math.min(1, shown * 2 - delay)) * strength;
        g.fillRect(left + x * size, top + y * size, size - gap, size - gap);
      });
      g.globalAlpha = 1;
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, []);

  const names = berkeleyFounders.map(({ name }) => name).join(", ");
  return <canvas ref={canvas} className="pixels" role="img" aria-label={`Logos of ${names}`} />;
}
