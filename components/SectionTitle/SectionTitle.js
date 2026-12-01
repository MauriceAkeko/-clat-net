"use client";
import { motion } from "motion/react";
import styles from "./SectionTitle.module.css";

const EASE = [0.2, 0.7, 0.2, 1];

export default function SectionTitle({ title, text }) {
  return (
    <div className={styles.wrap}>
      <h2 aria-label={title}>
        {title.split(" ").map((w, i) => (
          <span key={i}>
            <span className={styles.mask} aria-hidden="true">
              <motion.span className={styles.word} initial={{ y: "115%" }} whileInView={{ y: 0 }} viewport={{ once: true, margin: "-10%" }} transition={{ duration: 0.85, delay: i * 0.05, ease: EASE }}>
                {w}
              </motion.span>
            </span>{" "}
          </span>
        ))}
      </h2>
      {text && (
        <motion.p initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3, duration: 0.8, ease: EASE }}>
          {text}
        </motion.p>
      )}
    </div>
  );
}