import { SITE, SEO, AREAS } from "@/data/site";
import { SERVICES } from "@/data/services";
import { FAQ } from "@/data/faq";

// Aide Google à afficher l'entreprise (carte, téléphone, horaires).
// Volontairement SANS note/avis agrégés : Google sanctionne les avis non vérifiables.
// Le type "CleaningService" n'existe pas dans schema.org : on utilise HomeAndConstructionBusiness (sous-type de LocalBusiness).
const hours = SITE.hoursSchema;

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "HomeAndConstructionBusiness",
      "@id": `${SEO.url}/#entreprise`,
      name: SITE.name,
      description: SEO.description,
      url: SEO.url,
      image: `${SEO.url}${SEO.ogImage}`,
      telephone: `+${SITE.whatsapp}`,
      email: SITE.email,
      // Pas de rue inventée : ville et pays suffisent, la zone desservie est précisée par areaServed
      address: { "@type": "PostalAddress", addressLocality: "Abidjan", addressCountry: "CI" },
      geo: { "@type": "GeoCoordinates", ...SEO.geo },
      areaServed: AREAS.map((name) => ({ "@type": "Place", name: `${name}, Abidjan` })),
      ...(hours
        ? {
            openingHoursSpecification: [
              { "@type": "OpeningHoursSpecification", dayOfWeek: hours.days, opens: hours.opens, closes: hours.closes },
            ],
          }
        : {}),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services de nettoyage",
        itemListElement: SERVICES.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, description: s.text } })),
      },
      ...(SEO.socials.length ? { sameAs: SEO.socials } : {}),
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

export default function JsonLd() {
  // "<" échappé pour éviter toute injection dans la balise script
  const json = JSON.stringify(schema).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}