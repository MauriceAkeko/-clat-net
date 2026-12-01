import styles from "./Tools.module.css";
import SectionTitle from "@/components/SectionTitle/SectionTitle";
import { TOOLS, TOOLS_SECTION } from "@/data/tools";
import { Icon } from "@/lib/icons";

// Chaque carte se "colle" puis la suivante vient la recouvrir (100 % CSS : position sticky)
export default function Tools() {
  return (
    <section id="outils" className={styles.tools}>
      <div className="container">
        <SectionTitle title={TOOLS_SECTION.title} text={TOOLS_SECTION.text} />
        <ul className={styles.list}>
          {TOOLS.map((t, i) => (
            <li key={t.id} className={styles.card} style={{ "--i": i, "--r": `${i % 2 ? 0.8 : -0.8}deg` }}>
              <div className={styles.body}>
                <span className={styles.icon}><Icon name={t.icon} /></span>
                <h3>{t.name}</h3>
                <p>{t.text}</p>
              </div>
              <div className={styles.img} style={{ backgroundImage: `url(${t.image})` }} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}