"use client";
import { useEffect, useRef, useState } from "react";
import styles from "./FogCanvas.module.css";

const FOG = "rgba(214, 228, 240, 0.97)";
const HINT = "Essuyez la vitre";
const BRUSH = 90;        // taille du pinceau de la souris (px)
const CLEAR_RATIO = 0.7; // part de la vitre à essuyer pour que la buée disparaisse (souris)
const MAX_WAIT = 15000;  // la buée disparaît seule après ce délai (ms)
const FADE_MS = 1500;    // le canvas est retiré après ce délai (doit couvrir la transition de .gone, 1,4 s)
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
    let w = 0, h = 0, raf = 0, last = null, finished = false;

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
        for (let r = 0; r