import { FaPhone, FaEnvelope, FaLocationDot, FaClock } from "react-icons/fa6";
import styles from "./Footer.module.css";
import { SITE, NAV_LINKS } from "@/data/site";

const CONTACTS = [
  { icon: FaPhone, label: SITE.phoneDisplay, href: `tel:+${SITE.whatsapp}` },
  { icon: FaEnvelope, label: SITE.email, href: `mailto:${SITE.email}` },
  { icon: FaLocationDot, label: SITE.address },
  { icon: FaClock, label: SITE.hours },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div>
          <strong className={styles.logo}>{SITE.name}</strong>
          <p>{SITE.tagline}</p>
        </div>
        <ul>
          {CONTACTS.map(({ icon: I, label, href }) => (
            <li key={label}><I aria-hidden="true" /> {href ? <a href={href}>{label}</a> : label}</li>
          ))}
        </ul>
        <ul>
          {NAV_LINKS.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}
        </ul>
      </div>
      <p className={styles.mega} aria-hidden="true">{SITE.name}</p>
      <p className={styles.copy}>© {new Date().getFullYear()} {SITE.name}. Tous droits réservés.</p>
    </footer>
  );
}