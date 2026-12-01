"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import styles from "./Services.module.css";
import SectionTitle from "@/components/SectionTitle/SectionTitle";
import { SERVICES } from "@/data/services";
import { Icon } from "@/lib/icons";

const TILTS = [-2, 1.5, -1, 2, -1.5, 1]; // légère inclinaison de chaque carte

// La section reste "collée" à l'écran pendant que le scroll vertical fait défiler les cartes sur l'horizontale.
export default function Services() {
  const section = useRef(null);
  const track = useRef(null);
  const [max, setMax] = useState(0);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -max]);

  useEffect(() => {
    const measure = () => setMax(Math.max(0, track.current.scrollWidth - window.innerWidth));
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return (
    <section id="services" ref={section} className={styles.section} style={{ height: `calc(100vh + ${max}px)` }}>
      <div className={styles.sticky}>
        <motion.div ref={track} className={styles.track} style={{ x }}>
          <div className={styles.intro}>
            <SectionTitle title="Un service pour chaque lieu" text="Faites défiler : choisissez ce dont vous avez besoin, on s'occupe du reste." />
          </div>
          {SERVICES.map((s, i) => (
            <article key={s.id} className={styles.card} style={{ "--r": `${TILTS[i % TILTS.length]}deg`, backgroundImage: `linear-gradient(180deg, rgba(10,17,40,0) 35%, rgba(10,17,40,.92)), url(${s.image})` }}>
              <span className={styles.icon}><Icon name={s.icon} /></span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </motion.div>
        <motion.div className={styles.progress} style={{ scaleX: scrollYProgress }} aria-hidden="true" />
      </div>
    </section>
  );
}