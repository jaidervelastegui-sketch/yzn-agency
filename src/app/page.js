import { LenisController, MotionController } from "@/components/animations";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import PageShell from "@/components/layout/PageShell";
import Contact from "@/components/sections/Contact";
import Hero from "@/components/sections/Hero";
import Portfolio from "@/components/sections/Portfolio";
import Agency from "@/components/sections/Agency";
import Process from "@/components/sections/Process";
import Services from "@/components/sections/Services";

export const metadata = {
  title: 'Agencia Creativa y Productora Audiovisual',
  description: 'Producción audiovisual, branding, marketing digital y estrategia de contenido para marcas y creadores. Convertimos ideas en presencia.',
  openGraph: {
    url: '/',
    title: 'YZN | Agencia Creativa y Productora Audiovisual',
    description: 'Producción audiovisual, branding, marketing digital y estrategia de contenido para marcas y creadores. Convertimos ideas en presencia.',
    images: ['/og-image.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'YZN | Agencia Creativa y Productora Audiovisual',
    description: 'Producción audiovisual, branding, marketing digital y estrategia de contenido para marcas y creadores. Convertimos ideas en presencia.',
    images: ['/og-image.png'],
  },
};

export default function Home() {
  return (
    <PageShell>
      <LenisController />
      <MotionController />
      <Navbar />
      <main>
        <Hero />
        <Agency />
        <Services />
        <Process />
        <Portfolio isPortfolioPage={false} />
        <Contact />
      </main>
      <Footer />
    </PageShell>
  );
}