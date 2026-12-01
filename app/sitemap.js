import { SEO } from "@/data/site";

// Ajoutez ici les futures pages (ex. /services/nettoyage-bureaux)
const ROUTES = ["/"];

export default function sitemap() {
  return ROUTES.map((path) => ({ url: `${SEO.url}${path}`, lastModified: new Date(), changeFrequency: "monthly", priority: path === "/" ? 1 : 0.7 }));
}