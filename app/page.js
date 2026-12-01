import styles from "./page.module.css";
import SmoothScroll from "@/components/SmoothScroll/SmoothScroll";
import ScrollProgress from "@/components/ScrollProgress/ScrollProgress";
import Header from "@/components/Header/Header";
import Hero from "@/components/Hero/Hero";
import Areas from "@/components/Areas/Areas";
import Services from "@/components/Services/Services";
import Tools from "@/components/Tools/Tools";
import Testimonials from "@/components/Testimonials/Testimonials";
import QuoteForm from "@/components/QuoteForm/QuoteForm";
import Faq from "@/components/Faq/Faq";
import Footer from "@/components/Footer/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat/WhatsAppFloat";
import JsonLd from "@/components/JsonLd/JsonLd";

// Pour réordonner les sections, changez l'ordre ici
export default function Home() {
  return (
    <>
      <JsonLd />
      <SmoothScroll />
      <ScrollProgress />
      <Header />
      <main id="contenu" className={styles.main}>
        <Hero />
        <Areas />
        <Services />
        <Tools />
        <Testimonials />
        <QuoteForm />
        <Faq />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}