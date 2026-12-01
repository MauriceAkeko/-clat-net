export const SITE = {
  name: "Éclat Net",
  tagline: "Le propre, sans y penser.",
  description: "Nettoyage de maisons, bureaux et locaux professionnels à Abidjan. Devis gratuit en 24 h.",
  whatsapp: "8616651752871", // À REMPLACER : chiffres uniquement, indicatif 225 puis le numéro (ex. 2250707070707)
  phoneDisplay: "+86 166 5175 2871", // À REMPLACER : ex. "+225 07 07 07 07 07"
  email: "contact@eclatnet.ci",
  address: "Cocody, Abidjan",
  hours: "Lun - Sam : 7h30 - 19h",
  // Mêmes horaires pour Google (à garder cohérents avec la ligne ci-dessus)
  hoursSchema: {
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "07:30",
    closes: "19:00",
  },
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
  image: "/images/hero.png", // conseil : convertissez en .webp ou .avif (moins de 300 Ko) puis changez ce chemin
  badge: null, // quand vous aurez de vrais avis : { value: "4,8/5", label: "sur 37 avis Google" }
  trust: [
    { icon: "shield", label: "Équipe assurée" },
    { icon: "clock", label: "Ponctualité garantie" },
    { icon: "leaf", label: "Produits écologiques" },
  ],
};

// ---------- Adresse du site : tolérante aux erreurs de saisie ----------
// Accepte "eclatnet-abidjan.vercel.app", "https://eclatnet-abidjan.vercel.app/"
// ou une valeur vide, sans jamais faire planter le build.
const LOCAL_URL = "http://localhost:3000";

function normalizeUrl(value) {
  const raw = (value || "").trim();
  if (!raw) return LOCAL_URL;
  const withProtocol = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  try {
    return new URL(withProtocol).origin; // retire aussi le slash final et les chemins
  } catch {
    return LOCAL_URL;
  }
}

// Priorité : votre variable, puis l'adresse de production fournie par Vercel, puis localhost
const SITE_URL = normalizeUrl(
  process.env.NEXT_PUBLIC_SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL
);

// ---------- SEO (modifiez ici, tout le site suit) ----------
export const SEO = {
  url: SITE_URL,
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