export const SITE = {
  name: "Éclat Net",
  tagline: "Le propre, sans y penser.",
  description: "Nettoyage de maisons, bureaux et locaux professionnels à Abidjan. Devis gratuit en 24 h.",
  whatsapp: "8616651752871", // chiffres uniquement, avec l'indicatif pays
  phoneDisplay: "+86 166 5175 2871",
  email: "contact@eclatnet.ci",
  address: "Cocody, Abidjan",
  hours: "Lun - Sam : 7h30 - 19h",
};

export const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Nos outils", href: "#outils" },
  { label: "Avis clients", href: "#avis" },
  { label: "Zones", href: "#zones" },
  { label: "Questions", href: "#faq" },
];

export const HERO = {
  title: "Nettoyage professionnel à Abidjan : maisons, bureaux et commerces.",
  text: "Une équipe formée, du matériel professionnel et un devis clair en moins de 24 h, à Cocody, au Plateau, à Marcory et dans tout Abidjan.",
  image: "/images/hero.png",
  badge: { value: "4,9/5", label: "sur 200+ avis clients" },
  trust: [
    { icon: "shield", label: "Équipe assurée" },
    { icon: "clock", label: "Ponctualité garantie" },
    { icon: "leaf", label: "Produits écologiques" },
  ],
};

// ---------- SEO (modifiez ici, tout le site suit) ----------
export const SEO = {
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  title: "Nettoyage à Abidjan : maisons et bureaux | Éclat Net",
  titleTemplate: "%s | Éclat Net",
  description: "Entreprise de nettoyage à Abidjan : maisons, bureaux, vitres, canapés, fin de chantier. Équipe assurée, matériel pro. Devis gratuit sur WhatsApp en 24 h.",
  keywords: [
    "nettoyage Abidjan", "entreprise de nettoyage Abidjan", "femme de ménage Abidjan",
    "nettoyage bureaux Abidjan", "nettoyage maison Cocody", "nettoyage fin de chantier Abidjan",
    "nettoyage canapé Abidjan", "nettoyage vitres Abidjan", "devis nettoyage Abidjan",
  ],
  ogImage: "/images/og.png", // 1200x630 px, à ajouter dans public/images
  locale: "fr_CI",
  themeColor: "#14213d",
  geo: { latitude: 5.3599, longitude: -4.0083 }, // remplacez par vos coordonnées exactes
  socials: [], // ex. ["https://facebook.com/...", "https://instagram.com/..."]
};

// Quartiers et communes desservis : utilisés par la section "Zones" ET le schema.org
export const AREAS = [
  "Cocody", "Plateau", "Marcory", "Riviera", "Angré", "Deux-Plateaux",
  "Treichville", "Koumassi", "Yopougon", "Abobo", "Port-Bouët", "Bingerville",
];
export const AREAS_SECTION = {
  title: "Nous intervenons partout à Abidjan",
  text: "Déplacement inclus dans le devis. Votre quartier n'est pas listé ? Écrivez-nous, nous vous répondrons vite.",
};