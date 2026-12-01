import styles from "./Areas.module.css";
import { AREAS, AREAS_SECTION } from "@/data/site";

// Deux bandeaux qui défilent en sens inverse. Le titre reste lisible pour Google et les lecteurs d'écran.
function Row({ reverse }) {
  return (
    <div className={`${styles.row} ${reverse ? styles.rev : ""}`}>
      <div className={styles.track}>
        {[false, true].map((copy) => (
          <ul key={String(copy)} aria-hidden={copy || undefined}>
            {AREAS.map((a) => <li key={a}>{a}</li>)}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default function Areas() {
  return (
    <section id="zones" className={styles.zones}>
      <h2 className="sr-only">{AREAS_SECTION.title}</h2>
      <p className="sr-only">{AREAS_SECTION.text}</p>
      <Row />
      <Row reverse />
    </section>
  );
}