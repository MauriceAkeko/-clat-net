import { SITE, SEO, AREAS } from "@/data/site";
import { SERVICES } from "@/data/services";
import { FAQ } from "@/data/faq";

// Aide Google à afficher l'entreprise (carte, téléphone, horaires) et la FAQ dans les résultats.
// Volontairement SANS note/avis agrégés : Google sanctionne les avis non vérifiables.
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CleaningService",
      "@id": `${SEO.url}/#entreprise`,
      name: SITE.name,
      description: SEO.description,
      url: SEO.url,
      image: `${SEO.url}${SEO.ogImage}`,
      telephone: `+${SITE.whatsapp}`,
      email: SITE.email,
      address: { "@type": "PostalAddress", addressLocality: "Abidjan", addressRegion: "Abidjan", addressCountry: "CI", streetAddress: SITE.address },
      geo: { "@type": "GeoCoordinates", ...SEO.geo },
      areaServed: AREAS.map((name) => ({ "@type": "Place", name: `${name}, Abidjan` })),
      openingHoursSpecification: [
        { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "07:30", closes: "19:00" },
      ],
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