import { SITE } from "@/data/site";
import { SERVICE_OPTIONS, PROPERTY_OPTIONS, FREQUENCY_OPTIONS } from "@/data/quoteForm";

// Modèle du message : modifiez l'ordre ou le texte ici
const LINES = [
  (v) => `Bonjour, je souhaite un devis.`,
  (v) => `Nom : ${v.name}`,
  (v) => `Téléphone : ${v.phone}`,
  (v) => `Service : ${SERVICE_OPTIONS[v.service]}`,
  (v) => `Lieu : ${PROPERTY_OPTIONS[v.property]}${v.surface ? ` (${v.surface} m²)` : ""}`,
  (v) => `Fréquence : ${FREQUENCY_OPTIONS[v.frequency]}`,
  (v) => (v.message ? `Précisions : ${v.message}` : null),
];

export const buildMessage = (values) => LINES.map((fn) => fn(values)).filter(Boolean).join("\n");

export const buildWhatsAppUrl = (text = "Bonjour, je souhaite un devis.") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;