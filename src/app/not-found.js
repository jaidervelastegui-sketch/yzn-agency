import Link from 'next/link';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';

export const metadata = {
  title: 'Página no encontrada',
  description: 'La página que buscas no existe o ha sido movida.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <section className="section section-dark min-h-[70vh] flex items-center justify-center">
      <Container>
        <div className="text-center max-w-md mx-auto">
          <p className="eyebrow" style={{ marginBottom: '24px' }}>
            404
          </p>
          <h1 className="section-title" style={{ marginBottom: '24px' }}>
            Página no encontrada
          </h1>
          <p className="text-white/60 text-lg leading-relaxed mb-12">
            La página que buscas no existe o ha sido movida. 
            Te invitamos a explorar nuestros servicios o volver al inicio.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="btn-primary" href="/">
              Volver al inicio
            </Button>
            <Button className="btn-secondary" href="/servicios">
              Explorar servicios
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}