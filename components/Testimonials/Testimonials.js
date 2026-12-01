"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FaStar } from "react-icons/fa6";
import styles from "./Testimonials.module.css";
import { TESTIMONIALS, TESTIMONIALS_SECTION } from "@/data/testimonials";

const EASE = [0.2, 0.7, 0.2, 1];

export default function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setI((v) => (v + 1) % TESTIMONIALS.length), 6500);
    return () => clearInterval(id);
  }, [paused]);

  const t = TESTIMONIALS[i];
  return (
    <section id="avis" className={styles.section} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <span className={styles.glyph} aria-hidden="true">“</span>
      <div className="container">
        <h2 className="sr-only">{TESTIMONIALS_SECTION.title}</h2>
        <AnimatePresence mode="wait">
          <motion.figure key={t.id} className={styles.quote}
            initial={{ opacity: 0, y: 40, filter: "blur(12px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -30, filter: "blur(12px)" }}
            transition={{ duration: 0.6, ease: EASE }}>
            <div className={styles.stars} aria-label={`${t.rating} étoiles sur 5`}>{Array.from({ length: t.rating }, (_, k) => <FaStar key={k} />)}</div>
            <blockquote>{t.text}</blockquote>
            <figcaption><strong>{t.name}</strong> <span>{t.role}</span></figcaption>
          </motion.figure>
        </AnimatePresence>
        <div className={styles.dots}>
          {TESTIMONIALS.map((d, k) => (
            <button key={d.id} onClick={() => setI(k)} aria-label={`Avis de ${d.name}`} aria-current={k === i} className={`${styles.dot} ${k === i ? styles.on : ""}`} />
          ))}
        </div>
      </div>
    </section>
  );
}