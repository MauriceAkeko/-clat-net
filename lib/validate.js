import { FIELD_RULES } from "@/data/quoteForm";

const INVISIBLE = /[\u200B-\u200F\u202A-\u202E\u2060-\u2069\uFEFF]/g;
const CONTROL = /[\u0000-\u001F\u007F<>]/g;

const has = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);

// Supprime caractères de contrôle, invisibles et balises.
// Seuls les textes et les nombres sont acceptés (pas d'objets ni de tableaux).
export const clean = (v) => {
  if (typeof v !== "string" && typeof v !== "number") return "";
  return String(v)
    .replace(INVISIBLE, "")
    .replace(CONTROL, " ")
    .replace(/\s+/g, " ")
    .trim();
};

// Retourne { values, errors, ok } : utilisable côté client ET serveur
export function validateQuote(input) {
  const values = {};
  const errors = {};

  for (const [key, rule] of Object.entries(FIELD_RULES)) {
    const v = clean(input?.[key]);
    values[key] = v;

    if (!v) {
      if (!rule.optional) errors[key] = "Champ requis";
      continue;
    }

    if (rule.min && v.length < rule.min) errors[key] = `Min. ${rule.min} caractères`;
    else if (rule.max && v.length > rule.max) errors[key] = `Max. ${rule.max} caractères`;
    else if (rule.options && !has(rule.options, v)) errors[key] = "Choix invalide";
    else if (rule.pattern && !rule.pattern.test(v)) errors[key] = rule.message;
  }

  return { values, errors, ok: Object.keys(errors).length === 0 };
}