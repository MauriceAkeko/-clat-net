"use client";
import { motion, useScroll, useTransform } from "motion/react";
import { FaWhatsapp, FaStar } from "react-icons/fa6";
import styles from "./Hero.module.css";
import FogCanvas from "@/components/FogCanvas/FogCanvas";
import Bubbles from "@/components/Bubbles/Bubbles";
import { HERO } from "@/data/site";
import { Icon } from "@/lib/icons";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const EASE = [0.2, 0.7, 0.2, 1];

export default function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 900], [0, 180]);
  const scale = useTransform(scrollY, [0, 900], [1, 1.15]);
  const words = HERO.title.split(" ");

  return (
    <section className={styles.hero}>
      <motion.div
        className={styles.scene}
        style={{ y, scale, backgroundImage: `linear-gradient(rgba(10,17,40,.5), rgba(10,17,40,.9)), url(${HERO.image})` }}
      />
      <Bubbles />

      <div className={`container ${styles.content}`}>
        <h1 className={styles.title} aria-label={HERO.title}>
          {words.map((w, i) => (
            <span key={i}>
              <span className={styles.mask} aria-hidden="true">
                <motion.span className={styles.word} initial={{ y: "115%" }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.15 + i * 0.06, ease: EASE }}>
                  {w}
                </motion.span>
              </span>{" "}
            </span>
          ))}
        </h1>
        <motion.p className={styles.text} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.9, ease: EASE }}>
          {HERO.text}
        </motion.p>
        <div className={styles.actions}>
          <a href="#devis" className="btn btnPrimary">Demander un devis</a>
          <a href={buildWhatsAppUrl()} className="btn btnGhost" target="_blank" rel="noopener noreferrer">
            <FaWhatsapp /> Écrire sur WhatsApp
          </a>
          <span className={styles.rating}><FaStar /> <strong>{HERO.badge.value}</strong> {HERO.badge.label}</span>
        </div>
        <ul className={styles.trust}>
          {HERO.trust.map((t) => (
            <li key={t.label}><Icon name={t.icon} /> {t.label}</li>
          ))}
        </ul>
      </div>

      <FogCanvas />
    </section>
  );
}