import { LenisController, MotionController } from "@/components/animations";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageShell from "@/components/layout/PageShell";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { getAccreditedProjects, getReferenceProjects } from "@/data/portfolio";
import { getWhatsAppHref } from "@/lib/contact";

export const metadata = {
  title: 'Portafolio | Proyectos Acreditados',
  description: 'Explora nuestros proyectos acreditados de producción audiovisual, branding y contenido digital. Cada proyecto, una estrategia.',
  alternates: { canonical: '/portfolio', languages: { es: '/portfolio', 'x-default': '/portfolio' } },
  openGraph: {
    url: '/portfolio',
    title: 'Portafolio | YZN Agency',
    description: 'Explora nuestros proyectos acreditados de producción audiovisual, branding y contenido digital.',
    images: ['/og-image.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Portafolio | YZN Agency',
    description: 'Explora nuestros proyectos acreditados de producción audiovisual, branding y contenido digital.',
    images: ['/og-image.png'],
  },
  robots: {
    index: false, // Temporarily noindex while portfolio is empty
    follow: true,
  },
};

export default function PortfolioIndex() {
  const accreditedProjects = getAccreditedProjects();
  const referenceProjects = getReferenceProjects();

  return (
    <PageShell>
      <LenisController />
      <MotionController />
      <Navbar />
      <main>
        <section className="section section-dark portfolio-index-hero" id="inicio">
          <Container>
            <div className="portfolio-index-grid" data-motion-group>
              <div className="portfolio-index-text" data-motion-group>
                <p className="eyebrow" data-motion-text>
                  Agencia creativa / Productora audiovisual — Tulcán, Ecuador
                </p>
                <h1 className="portfolio-hero-title" data-motion-title>
                  Ideas que<br /><span className="text-accent">se ven.</span><br />Marcas que<br /><span className="text-accent">se sienten.</span>
                </h1>
                <p className="hero-copy" data-motion-text>
                  Producción audiovisual, branding y estrategia digital para marcas y creadores que quieren dejar huella.
                </p>
                <div className="portfolio-index-actions" data-motion-group>
                  <Button className="btn-dark" href="/servicios">
                    Explorar servicios
                  </Button>
                  <Button
                    className="btn-line"
                    href={getWhatsAppHref("portfolio")}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    Solicitar propuesta
                  </Button>
                </div>
                <p className="portfolio-index-note" data-motion-text>
                  Composición de marca YZN
                </p>
              </div>

              <div className="portfolio-index-visual" data-motion-visual>
                <div className="portfolio-brand-composition" role="img" aria-label="Composición de marca YZN">
                  <div className="brand-ring" />
                  <div className="brand-ring brand-ring-2" />
                  <div className="brand-ring brand-ring-3" />
                  <div className="brand-glow" />
                  <div className="brand-scanline" />
                </div>
                <span className="portfolio-index-tag"> Producción audiovisual / 01 </span>
                <div className="portfolio-index-number">01</div>
              </div>
            </div>
            <div className="portfolio-index-marquee" aria-hidden="true">
              CONVERTIR IDEAS EN PRESENCIA&nbsp;&nbsp;·&nbsp;&nbsp;ESTÉTICA PREMIUM&nbsp;&nbsp;·&nbsp;&nbsp;CINE&nbsp;&nbsp;·&nbsp;&nbsp;CRECIMIENTO&nbsp;&nbsp;·&nbsp;&nbsp;
            </div>
          </Container>
        </section>

        <section className="section section-light" id="proyectos">
          <Container>
            <div className="projects-head">
              <div>
                <p className="eyebrow" data-motion-text>
                  02 — Proyectos
                </p>
                <h2 className="section-title" data-motion-title>
                  Obra en <span className="text-accent">primera persona.</span>
                </h2>
              </div>
              {accreditedProjects.length === 0 && (
                <p className="projects-note" data-motion-text>
                  No hay proyectos acreditados para mostrar públicamente.
                  El catálogo se actualizará cuando se autoricen los trabajos.
                </p>
              )}
            </div>

            <div className="portfolio-index-projects" data-motion-group>
              {accreditedProjects.length > 0 ? (
                accreditedProjects.map((project, index) => (
                  <figure key={project.slug} className={index === 1 ? "p2" : ""} data-motion-item>
                    <img
                      src={project.thumbnail}
                      alt={`${project.title} — ${project.category}`}
                      loading="lazy"
                    />
                    <figcaption>
                      <b>{String(index + 1).padStart(2, "0")}</b>
                      <span>{project.category}</span>
                      <small>{project.client}</small>
                    </figcaption>
                  </figure>
                ))
              ) : (
                <div className="empty-portfolio-index" data-motion-item>
                  <p className="empty-title">Catálogo sin proyectos publicados</p>
                  <p className="empty-desc">
                    Los proyectos acreditados aparecerán aquí tras la autorización correspondiente.
                  </p>
                </div>
              )}
            </div>
          </Container>
        </section>

        <section className="section section-dark" id="comercial">
          <Container>
            <div className="commercial-grid" data-motion-group>
              <div>
                <h2 className="section-title" data-motion-title>
                  Cada proyecto,<br /><span className="text-accent">una estrategia.</span>
                </h2>
              </div>
              <div data-motion-group>
                <p data-motion-text>
                  Trabajamos por proyecto o mediante acompañamiento mensual. Definimos los entregables, objetivos y alcance según las necesidades de tu marca.
                </p>
                <Button
                  className="btn-primary mt-4"
                  href={getWhatsAppHref("general")}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Solicitar propuesta
                </Button>
              </div>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </PageShell>
  );
}