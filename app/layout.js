import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import "./globals.css";
import { SITE, SEO } from "@/data/site";

const title = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-title", weight: ["600", "800"], display: "swap" });
const body = DM_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata = {
  metadataBase: new URL(SEO.url),
  title: { default: SEO.title, template: SEO.titleTemplate },
  description: SEO.description,
  keywords: SEO.keywords,
  applicationName: SITE.name,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  openGraph: {
    type: "website",
    locale: SEO.locale,
    url: "/",
    siteName: SITE.name,
    title: SEO.title,
    description: SEO.description,
    images: [{ url: SEO.ogImage, width: 1200, height: 630, alt: `${SITE.name}, nettoyage à Abidjan` }],
  },
  twitter: { card: "summary_large_image", title: SEO.title, description: SEO.description, images: [SEO.ogImage] },
  formatDetection: { telephone: true, email: true, address: true },
};

// Affichage mobile + couleur de la barre du navigateur
export const viewport = { width: "device-width", initialScale: 1, themeColor: SEO.themeColor };

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={`${title.variable} ${body.variable}`}>
      <body>
        <a href="#contenu" className="skip">Aller au contenu</a>
        {children}
      </body>
    </html>
  );
}