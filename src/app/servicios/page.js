import { LenisController, MotionController } from "@/components/animations";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageShell from "@/components/layout/PageShell";
import ServicesPage from "@/components/sections/ServicesPage";

export const metadata = {
  title: 'Servicios | Producción Audiovisual, Branding y Creadores',
  description: 'Descubre nuestros servicios de producción audiovisual, branding y marketing, y gestión para creadores. Cada proyecto, una estrategia adaptada a tu marca.',
  alternates: { canonical: '/servicios', languages: { es: '/servicios', 'x-default': '/servicios' } },
  openGraph: {
    url: '/servicios',
    title: 'Servicios | YZN Agency',
    description: 'Producción audiovisual, branding y marketing, y servicios para creadores. Cada proyecto, una estrategia.',
    images: ['/og-image.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Servicios | YZN Agency',
    description: 'Producción audiovisual, branding y marketing, y servicios para creadores. Cada proyecto, una estrategia.',
    images: ['/og-image.png'],
  },
};

export default function ServiciosPage() {
  return (
    <PageShell>
      <LenisController />
      <MotionController />
      <Navbar />
      <main>
        <ServicesPage />
      </main>
      <Footer />
    </PageShell>
  );
}