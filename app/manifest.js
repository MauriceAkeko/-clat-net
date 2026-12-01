import { SITE, SEO } from "@/data/site";

export default function manifest() {
  return {
    name: SITE.name,
    short_name: SITE.name,
    description: SEO.description,
    lang: "fr",
    start_url: "/",
    display: "standalone",
    background_color: "#f4ede0",
    theme_color: SEO.themeColor,
  };
}