import styles from "./Faq.module.css";
import SectionTitle from "@/components/SectionTitle/SectionTitle";
import { FAQ, FAQ_SECTION } from "@/data/faq";

// <details> natif : accessible au clavier, sans JavaScript
export default function Faq() {
  return (
    <section id="faq" className="section" style={{ paddingTop: 140 }}>
      <div className={`container ${styles.wrap}`}>
        <SectionTitle title={FAQ_SECTION.title} />
        <div className={styles.list}>
          {FAQ.map((item) => (
            <details key={item.q} className={styles.item}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}