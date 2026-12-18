import { businessConfig } from "./config/business";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Gallery from "./components/Gallery";
import Services from "./components/Services";
import Shades from "./components/Shades";
import About from "./components/About";
import Process from "./components/Process";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Booking from "./components/Booking";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

// El orden de las secciones se define aquí (y la numeración en src/lib/theme.ts).
// Para ocultar una sección usa businessConfig.sections en src/config/business.ts.
export default function App() {
  const s = businessConfig.sections;
  return (
    <>
      <a
        href="#contenido"
        className="meta sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-5 focus:py-3 focus:text-milk"
      >
        Saltar al contenido
      </a>
      <Header />
      <main id="contenido">
        <Hero />
        {s.gallery && <Gallery />}
        {s.services && <Services />}
        {s.shades && <Shades />}
        {(s.about || s.hygiene) && <About />}
        {s.process && <Process />}
        {s.testimonials && <Testimonials />}
        {s.faq && <FAQ />}
        {s.booking && <Booking />}
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
