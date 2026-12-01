import { SERVICES } from "./services";

export const QUOTE_SECTION = {
  title: "Recevez votre devis gratuit",
  text: "Remplissez ce formulaire : votre demande arrive directement sur notre WhatsApp.",
  submit: "Envoyer sur WhatsApp",
};

export const SERVICE_OPTIONS = Object.fromEntries(SERVICES.map((s) => [s.id, s.title]));

export const PROPERTY_OPTIONS = {
  appartement: "Appartement",
  villa: "Maison / Villa",
  bureau: "Bureau",
  commerce: "Commerce",
  autre: "Autre",
};

export const FREQUENCY_OPTIONS = {
  ponctuel: "Une seule fois",
  hebdo: "Chaque semaine",
  mensuel: "Chaque mois",
};

// Règles de validation partagées par le client et le serveur
export const FIELD_RULES = {
  name: { label: "Nom complet", min: 2, max: 80 },
  phone: { label: "Téléphone", pattern: /^\+?[0-9 ().-]{8,18}$/, message: "Numéro invalide" },
  service: { label: "Service", options: SERVICE_OPTIONS },
  property: { label: "Type de lieu", options: PROPERTY_OPTIONS },
  frequency: { label: "Fréquence", options: FREQUENCY_OPTIONS },
  surface: { label: "Surface (m²)", pattern: /^[0-9]{1,5}$/, message: "Nombre uniquement", optional: true },
  message: { label: "Précisions", max: 500, optional: true },
};