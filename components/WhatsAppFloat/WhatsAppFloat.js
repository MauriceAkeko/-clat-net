import { FaWhatsapp } from "react-icons/fa6";
import styles from "./WhatsAppFloat.module.css";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export default function WhatsAppFloat() {
  return (
    <a href={buildWhatsAppUrl()} className={styles.btn} target="_blank" rel="noopener noreferrer" aria-label="Discuter sur WhatsApp">
      <FaWhatsapp />
    </a>
  );
}