import styles from "./Bubbles.module.css";

// size (px), left (%), delay (s), durée (s), dérive horizontale (px)
const BUBBLES = [
  [90, 6, 0, 18, 40], [40, 14, 3, 14, -30], [140, 22, 6, 24, 60], [60, 31, 1, 16, -50],
  [110, 44, 8, 22, 30], [30, 52, 2, 12, 20], [160, 60, 4, 26, -70], [50, 68, 9, 15, 40],
  [80, 76, 5, 19, -40], [120, 84, 7, 23, 50], [36, 91, 10, 13, -20], [70, 38, 12, 17, 35],
];

export default function Bubbles() {
  return (
    <div className={styles.wrap} aria-hidden="true">
      {BUBBLES.map(([s, l, delay, dur, x], i) => (
        <span key={i} className={styles.b} style={{ "--s": `${s}px`, "--l": `${l}%`, "--delay": `${delay}s`, "--d": `${dur}s`, "--x": `${x}px` }} />
      ))}
    </div>
  );
}