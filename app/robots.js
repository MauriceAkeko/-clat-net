import { SEO } from "@/data/site";

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${SEO.url}/sitemap.xml`,
  };
}