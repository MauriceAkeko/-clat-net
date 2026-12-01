"use client";
import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { FaBars, FaXmark } from "react-icons/fa6";
import styles from "./Header.module.css";
import { SITE, NAV_LINKS } from "@/data/site";

const EASE = [0.7, 0, 0.2, 1];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();
  const close = () => setOpen(false);

  // Se cache en descendant, réapparaît en remontant
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 240 && !open);
  });

  return (
    <>
      <motion.header className={styles.header} animate={{ y: hidden ? "-150%" : 0 }} transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}>
        <div className={styles.pill}>
          <a href="#" className={styles.logo}>{SITE.name}</a>
          <nav className={styles.nav} aria-label="Navigation principale">
            {NAV_LINKS.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
          </nav>
          <a href="#devis" className={`btn btnPrimary ${styles.cta}`}>Devis gratuit</a>
          <button className={styles.burger} onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">
            {open ? <FaXmark /> : <FaBars />}
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className={styles.menu}
            initial={{ clipPath: "circle(0% at 90% 5%)" }}
            animate={{ clipPath: "circle(150% at 90% 5%)" }}
            exit={{ clipPath: "circle(0% at 90% 5%)" }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            {[...NAV_LINKS, { label: "Devis gratuit", href: "#devis" }].map((l, i) => (
              <motion.a key={l.href} href={l.href} onClick={close} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.25 + i * 0.07, duration: 0.6 }}>
                {l.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}