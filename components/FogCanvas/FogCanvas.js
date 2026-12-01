"use client";
import { useEffect, useRef, useState } from "react";
import styles from "./FogCanvas.module.css";

const FOG = "rgba(214, 228, 240, 0.97)";
const HINT = "Essuyez la vitre";
const BRUSH = 90;
const CLEAR_RATIO = 0.55;

// Buée sur la vitre : un balayage automatique révèle le titre, puis le visiteur essuie le reste.
export default function FogCanvas() {
  const ref = useRef(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setGone(true); return; }

    const ctx = canvas.getContext("2d");
    const coarse = window.matchMedia("(pointer: coarse)").matches; // tactile : on garde le scroll libre
    const timers = [];
    let w = 0, h = 0, raf = 0, last = null, finished = false;

    const fill = () => {
      w = canvas.width = canvas.clientWidth;
      h = canvas.height = canvas.clientHeight;
      ctx.fillStyle = FOG;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "rgba(20, 33, 61, .55)";
      ctx.font = "600 18px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(coarse ? "" : HINT, w / 2, h - 56);
    };

    const wipe = (x1, y1, x2, y2, size) => {
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineCap = ctx.lineJoin = "round";
      ctx.lineWidth = size;
      ctx.shadowBlur = size * 0.35;
      ctx.shadowColor = "#000";
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    };

    const cleared = () => {
      let hit = 0, n = 0;
      for (let i = 1; i < 10; i++) for (let j = 1; j < 6; j++) {
        n++;
        if (ctx.getImageData(Math.floor((i * w) / 10), Math.floor((j * h) / 6), 1, 1).data[3] < 40) hit++;
      }
      return hit / n;
    };

    const finish = () => { if (finished) return; finished = true; setGone(true); };

    // Essuie-glace automatique : 3 passages en zig-zag
    const rows = [0.3, 0.52, 0.74];
    const runIntro = () => {
      const start = performance.now();
      let prev = null;
      const step = (now) => {
        const t = Math.min((now - start) / 2200, 1);
        const p = t * rows.length;
        const i = Math.min(Math.floor(p), rows.length - 1);
        const f = p - i;
        const x = (i % 2 ? 1 - f : f) * w;
        const y = rows[i] * h;
        if (prev && prev.i === i) wipe(prev.x, prev.y, x, y, h * 0.3);
        prev = { x, y, i };
        if (t < 1) raf = requestAnimationFrame(step);
        else if (coarse) timers.push(setTimeout(finish, 600));
      };
      raf = requestAnimationFrame(step);
    };

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      const x = ((e.clientX - r.left) * w) / r.width;
      const y = ((e.clientY - r.top) * h) / r.height;
      wipe(last ? last.x : x, last ? last.y : y, x, y, BRUSH);
      last = { x, y };
    };
    const onLeave = () => { last = null; };

    fill();
    timers.push(setTimeout(runIntro, 900));
    timers.push(setInterval(() => { if (cleared() > CLEAR_RATIO) finish(); }, 700));
    timers.push(setTimeout(finish, 15000));
    if (!coarse) { canvas.addEventListener("pointermove", onMove); canvas.addEventListener("pointerleave", onLeave); }

    return () => {
      cancelAnimationFrame(raf);
      timers.forEach((t) => { clearTimeout(t); clearInterval(t); });
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} className={`${styles.fog} ${gone ? styles.gone : ""}`} aria-hidden="true" />;
}