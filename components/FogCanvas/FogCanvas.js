"use client";
import { useEffect, useRef, useState } from "react";
import styles from "./FogCanvas.module.css";

const FOG = "rgba(214, 228, 240, 0.97)";
const HINT = "Essuyez la vitre";
const BRUSH = 90; // taille du pinceau de la souris (px)
const CLEAR_RATIO = 0.7; // part de la vitre à essuyer pour que la buée disparaisse (souris)
const MAX_WAIT = 15000; // la buée disparaît seule après ce délai (ms)
const FADE_MS = 1500; // le canvas est retiré après ce délai (doit couvrir la transition de .gone, 1,4 s)

// Essuie-glace automatique : lignes (en part de la hauteur), taille du pinceau, durée (ms)
const INTRO = {
  mouse: { rows: [0.34, 0.54], brush: 0.2, duration: 1800 }, // révèle le titre, laisse le reste à essuyer
  touch: { rows: [0.3, 0.52, 0.74], brush: 0.3, duration: 2200 }, // tactile : efface tout seul
};

// Grille de suivi : 9 x 5 points répartis sur la vitre
const COLS = 9;
const ROWS = 5;

function distToSegment(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len2 = dx * dx + dy * dy;
  let t = len2 ? ((px - x1) * dx + (py - y1) * dy) / len2 : 0;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

// Buée sur la vitre : un balayage automatique révèle le titre, puis le visiteur essuie le reste.
export default function FogCanvas() {
  const ref = useRef(null);
  const [phase, setPhase] = useState("on"); // on | gone (fondu) | removed

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("removed");
      return;
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      setPhase("removed");
      return;
    }

    const coarse = window.matchMedia("(pointer: coarse)").matches; // tactile : on garde le défilement libre
    const intro = coarse ? INTRO.touch : INTRO.mouse;
    const timers = [];
    const seen = new Array(COLS * ROWS).fill(false);
    let seenCount = 0;
    let w = 0;
    let h = 0;
    let raf = 0;
    let last = null;
    let finished = false;

    function stop() {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    }

    function finish() {
      if (finished) return;
      finished = true;
      stop();
      setPhase("gone");
    }

    function fill() {
      w = canvas.width = canvas.clientWidth;
      h = canvas.height = canvas.clientHeight;
      ctx.globalCompositeOperation = "source-over";
      ctx.shadowBlur = 0;
      ctx.fillStyle = FOG;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "rgba(20, 33, 61, .55)";
      ctx.font = "600 18px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(coarse ? "" : HINT, w / 2, h - 56);
    }

    // Note les points de la grille touchés par le passage du pinceau
    function mark(x1, y1, x2, y2, size) {
      const reach = size * 0.45;
      for (let c = 0; c < COLS; c++) {
        for (let r = 0; r < ROWS; r++) {
          const idx = r * COLS + c;
          if (seen[idx]) continue;
          const px = ((c + 1) * w) / (COLS + 1);
          const py = ((r + 1) * h) / (ROWS + 1);
          if (distToSegment(px, py, x1, y1, x2, y2) <= reach) {
            seen[idx] = true;
            seenCount++;
          }
        }
      }
    }

    function wipe(x1, y1, x2, y2, size) {
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineCap = ctx.lineJoin = "round";
      ctx.lineWidth = size;
      ctx.shadowBlur = size * (coarse ? 0.12 : 0.35);
      ctx.shadowColor = "#000";
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      mark(x1, y1, x2, y2, size);
      if (!coarse && seenCount / seen.length >= CLEAR_RATIO) finish();
    }

    function runIntro() {
      const { rows, brush, duration } = intro;
      const start = performance.now();
      let prev = null;
      const step = (now) => {
        const t = Math.min(Math.max((now - start) / duration, 0), 1);
        const p = t * rows.length;
        const i = Math.min(Math.floor(p), rows.length - 1);
        const f = p - i;
        const x = (i % 2 ? 1 - f : f) * w;
        const y = rows[i] * h;
        if (prev && prev.i === i) wipe(prev.x, prev.y, x, y, h * brush);
        if (finished) return;
        prev = { x, y, i };
        if (t < 1) raf = requestAnimationFrame(step);
        else if (coarse) timers.push(setTimeout(finish, 600));
      };
      raf = requestAnimationFrame(step);
    }

    function onMove(e) {
      if (e.pointerType === "touch") return;
      const r = canvas.getBoundingClientRect();
      const x = ((e.clientX - r.left) * w) / r.width;
      const y = ((e.clientY - r.top) * h) / r.height;
      wipe(last ? last.x : x, last ? last.y : y, x, y, BRUSH);
      last = { x, y };
    }

    function onLeave() {
      last = null;
    }

    fill();
    timers.push(setTimeout(runIntro, 900));
    timers.push(setTimeout(finish, MAX_WAIT));
    if (!coarse) {
      canvas.addEventListener("pointermove", onMove);
      canvas.addEventListener("pointerleave", onLeave);
    }

    return stop;
  }, []);

  // Retire le canvas du document une fois le fondu terminé
  useEffect(() => {
    if (phase !== "gone") return;
    const t = setTimeout(() => setPhase("removed"), FADE_MS);
    return () => clearTimeout(t);
  }, [phase]);

  if (phase === "removed") return null;

  return (
    <canvas
      ref={ref}
      className={`${styles.fog} ${phase === "gone" ? styles.gone : ""}`}
      style={phase === "gone" ? { pointerEvents: "none" } : undefined}
      aria-hidden="true"
    />
  );
}