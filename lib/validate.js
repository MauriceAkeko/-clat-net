import { FIELD_RULES } from "@/data/quoteForm";

// Supprime caractères de contrôle et balises
export const clean = (v) =>
  String(v ?? "").replace(/[\u0000-\u001F\u007F<>]/g, " ").replace(/\s+/g, " ").trim();

// Retourne { values, errors } : utilisable côté client ET serveur
export function validateQuote(input) {
  const values = {};
  const errors = {};
  for (const [key, rule] of Object.entries(FIELD_RULES)) {
    const v = clean(input?.[key]);
    values[key] = v;
    if (!v) { if (!rule.optional) errors[key] = "Champ requis"; continue; }
    if (rule.options && !(v in rule.options)) errors[key] = "Choix invalide";
    else if (rule.pattern && !rule.pattern.test(v)) errors[key] = rule.message;
    else if (rule.min && v.length < rule.min) errors[key] = `Min. ${rule.min} caractères`;
    else if (rule.max && v.length > rule.max) errors[key] = `Max. ${rule.max} caractères`;
  }
  return { values, errors, ok: Object.keys(errors).length === 0 };
}