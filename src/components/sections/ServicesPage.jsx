"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { gsap, motionFrom } from "@/components/animations/gsapClient";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { getWhatsAppHref, buildServiceMessage } from "@/lib/contact";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const serviceCategories = [
  {
    id: "produccion",
    label: "Producción audiovisual",
    description:
      "Creamos contenido audiovisual con intención, desde el concepto y la grabación hasta la edición final.",
    specialties: [
      "Reels comerciales",
      "Reels premium",
      "Videos institucionales",
      "Spots publicitarios",
      "Videos de producto",
      "Testimonios audiovisuales",
      "Videoclips",
      "Documentales cortos",
      "Grabación audiovisual",
      "Edición y postproducción remota",
      "Fotografía comercial",
      "Cobertura audiovisual de eventos",
    ],
    icon: "film",
  },
  {
    id: "branding",
    label: "Branding y marketing",
    description:
      "Construimos identidades reconocibles y estrategias digitales adaptadas a los objetivos de cada marca.",
    specialties: [
      "Logotipos e identidad visual",
      "Estrategia de marca",
      "Naming",
      "Diseño gráfico",
      "Contenido para redes sociales",
      "Auditoría y optimización de perfiles",
      "Calendarios y guiones",
      "Copywriting",
      "Consultoría",
      "Community management",
      "Campañas creativas",
      "Publicidad pagada, según capacidad técnica",
    ],
    icon: "brand",
  },
  {
    id: "creadores",
    label: "Creadores e influencers",
    description:
      "Ayudamos a creadores a construir una identidad propia, organizar su contenido y desarrollar oportunidades comerciales.",
    specialties: [
      "Marca personal",
      "Edición remota",
      "Producción de contenido",
      "Estrategia y planificación",
      "Media kits",
      "UGC",
      "Miniaturas",
      "Gestión de colaboraciones, previa validación de capacidad",
    ],
    icon: "creators",
  },
];

const modalities = [
  {
    title: "Producción por proyecto",
    description:
      "Alcance, entregables y plazos definidos por proyecto. Ideal para lanzamientos, campañas puntuales o necesidades específicas.",
  },
  {
    title: "Acompañamiento mensual",
    description:
      "Producción continua, gestión de redes y estrategia sostenida. Mensualidad fija con entregables acordados.",
  },
  {
    title: "Edición y postproducción remota",
    description:
      "Servicio de edición profesional para material propio. Entrega en formatos acordados, revisiones incluidas.",
  },
  {
    title: "Cobertura de eventos",
    description:
      "Registro audiovisual de eventos corporativos, lanzamientos o activaciones. Equipo y postproducción incluidos.",
  },
  {
    title: "Branding y estrategia",
    description:
      "Identidad visual, naming, estrategia de marca y guías de estilo. Para marcas que nacen o se transforman.",
  },
  {
    title: "Campañas publicitarias",
    description:
      "Concepto, producción y gestión de campañas creativas. Según capacidad técnica y validación previa.",
  },
  {
    title: "Servicios para creadores",
    description:
      "Marca personal, edición, media kits, miniaturas y estrategia de crecimiento. Validación de capacidad previa.",
  },
];

const faqs = [
  {
    question: "¿Trabajan por proyecto o mediante planes mensuales?",
    answer:
      "Ambas modalidades. Trabajamos por proyecto cuando el alcance es concreto y definido, o mediante acompañamiento mensual cuando se requiere producción continua y gestión sostenida. La modalidad se define en la propuesta comercial según tus objetivos.",
  },
  {
    question: "¿Ofrecen edición de video a distancia?",
    answer:
      "Sí. Ofrecemos edición y postproducción remota para material propio. Se entregan en los formatos acordados e incluyen revisiones según lo pactado en la propuesta.",
  },
  {
    question: "¿Cómo solicito una cotización?",
    answer:
      "Puedes completar el formulario de contacto seleccionando el servicio de interés, o escribirnos directamente por WhatsApp. Te responderemos con una propuesta clara y visual que incluye alcance, entregables, plazos y condiciones.",
  },
  {
    question: "¿Trabajan fuera de Tulcán?",
    answer:
      "Sí. Operamos de forma remota para clientes en cualquier ubicación. Para grabaciones presenciales fuera de la ciudad, los desplazamientos se cotizan por separado en la propuesta comercial.",
  },
  {
    question: "¿La inversión en publicidad está incluida?",
    answer:
      "No. La inversión en publicidad pagada (Meta Ads, Google Ads, TikTok Ads, etc.) se cotiza y gestiona por separado cuando corresponde. Nuestros servicios cubren la estrategia creativa, la producción y la gestión de campañas; el presupuesto de medios es independiente.",
  },
  {
    question: "¿Cuándo recibiré mi contenido?",
    answer:
      "Los plazos se definen en la propuesta comercial según la complejidad del proyecto, la modalidad contratada y la disponibilidad de insumos. Un reel comercial puede entregarse en días; una campaña integral o un acompañamiento mensual tienen cronograma propio.",
  },
];

export default function ServicesPage() {
  const sectionRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(null);

  useIsomorphicLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Hero entrance
      const hero = sectionRef.current?.querySelector("[data-motion-hero]");
      if (hero) {
        motionFrom(hero.querySelectorAll("[data-motion-text], [data-motion-title]"), {
          y: 30,
          autoAlpha: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.1,
        });
      }

      // Categories scroll-triggered
      const categories = sectionRef.current?.querySelectorAll("[data-motion-category]");
      if (categories) {
        categories.forEach((cat) => {
          motionFrom(cat, {
            y: 50,
            autoAlpha: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: cat,
              start: "top 78%",
              once: true,
            },
          });
        });
      }

      // Modalities
      const modalities = sectionRef.current?.querySelectorAll("[data-motion-modality]");
      if (modalities) {
        modalities.forEach((mod) => {
          motionFrom(mod, {
            y: 40,
            autoAlpha: 0,
            duration: 0.8,
            scrollTrigger: {
              trigger: mod,
              start: "top 80%",
              once: true,
            },
          });
        });
      }

      // FAQ
      const faqItems = sectionRef.current?.querySelectorAll("[data-motion-faq]");
      if (faqItems) {
        motionFrom(faqItems, {
          y: 30,
          autoAlpha: 0,
          duration: 0.7,
          stagger: 0.08,
          scrollTrigger: {
            trigger: sectionRef.current?.querySelector("[data-motion-faq-section]"),
            start: "top 78%",
            once: true,
          },
        });
      }

      // CTA
      const cta = sectionRef.current?.querySelector("[data-motion-cta]");
      if (cta) {
        motionFrom(cta, {
          y: 40,
          autoAlpha: 0,
          duration: 0.9,
          scrollTrigger: {
            trigger: cta,
            start: "top 80%",
            once: true,
          },
        });
      }
    }, sectionRef);

    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => ctx.revert();
  }, []);

  function toggleFaq(index) {
    setOpenFaq((prev) => (prev === index ? null : index));
  }

  function handleServiceCTA(serviceId) {
    const category = serviceCategories.find((c) => c.id === serviceId);
    const url = getWhatsAppHref("servicios");
    const message = buildServiceMessage(category?.label || "");
    window.open(`${url}&text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <>
      <main>
        <section className="section section-dark" id="servicios" ref={sectionRef}>
          <div className="hero-section" data-motion-hero>
            <Container>
              <div className="services-hero">
                <p className="eyebrow" data-motion-text>
                  Servicios
                </p>
                <h1 data-motion-title>
                  Cada proyecto,<br />una estrategia.
                </h1>
                <p className="hero-copy" data-motion-text>
                  Trabajamos por proyecto o mediante acompañamiento mensual. Definimos los entregables, objetivos y alcance según las necesidades de tu marca.
                </p>
                <div className="hero-actions" data-motion-group>
                  <Button
                    className="btn-primary"
                    href={getWhatsAppHref("servicios")}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    Solicitar propuesta
                  </Button>
                  <Button
                    className="btn-secondary"
                    href="#contacto"
                  >
                    Explorar servicios
                  </Button>
                </div>
              </div>
            </Container>
          </div>

          <div className="section-intro">
            <Container>
              <p className="section-intro-text" data-motion-text>
                Mantenemos tres líneas oficiales. Cada una tiene sus especialidades, procesos y modalidades de contratación. No ofrecemos paquetes cerrados: definimos el alcance juntos.
              </p>
            </Container>
          </div>

          <section className="section section-dark categories-section" id="categorias">
            <Container>
              <div className="categories-header">
                <p className="eyebrow" data-motion-text>
                  Nuestras líneas
                </p>
                <h2 className="section-title" data-motion-title>
                  Tres líneas.<br />Un mismo estándar.
                </h2>
              </div>

              <div className="categories-grid" data-motion-group>
                {serviceCategories.map((category) => (
                  <article
                    key={category.id}
                    className="category-card"
                    data-motion-category
                    id={category.id}
                  >
                    <div className="category-icon" aria-hidden="true">
                      {category.icon === "film" && (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path d="M2 8V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-2.5" />
                          <path d="M18 14V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v8" />
                          <circle cx="14" cy="14" r="4" />
                        </svg>
                      )}
                      {category.icon === "brand" && (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path d="M12 3v12M3 12h18M8 7h8M8 17h8" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                      )}
                      {category.icon === "creators" && (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                          <circle cx="9" cy="7" r="4" />
                          <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                        </svg>
                      )}
                    </div>
                    <h3 className="category-title" data-motion-text>{category.label}</h3>
                    <p className="category-description" data-motion-text>{category.description}</p>
                    <ul className="specialties-list" data-motion-text>
                      {category.specialties.map((specialty, i) => (
                        <li key={i}>
                          <span className="specialty-dot" aria-hidden="true" />
                          {specialty}
                        </li>
                      ))}
                    </ul>
                    <Button
                      className="category-cta"
                      onClick={() => handleServiceCTA(category.id)}
                      type="button"
                    >
                      Solicitar &ldquo;{category.label}&rdquo;
                    </Button>
                  </article>
                ))}
              </div>
            </Container>
          </section>

          <section className="section section-light modalities-section" id="modalidades">
            <Container>
              <div className="modalities-header">
                <p className="eyebrow" data-motion-text>
                  Modalidades
                </p>
                <h2 className="section-title" data-motion-title>
                  Modalidades<br />de contratación.
                </h2>
              </div>

              <div className="modalities-grid" data-motion-group>
                {modalities.map((modality, i) => (
                  <article key={modality.title} className="modality-card" data-motion-modality>
                    <h3 className="modality-title" data-motion-text>{modality.title}</h3>
                    <p className="modality-description" data-motion-text>{modality.description}</p>
                  </article>
                ))}
              </div>
            </Container>
          </section>

          <section className="section section-dark commercial-section" id="comercial">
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

          <section className="section section-dark faq-section" id="faq">
            <Container>
              <div className="faq-header" data-motion-faq-section>
                <p className="eyebrow" data-motion-text>
                  Preguntas frecuentes
                </p>
                <h2 className="section-title" data-motion-title>
                  Dudas habituales<br />respondidas con claridad.
                </h2>
              </div>

              <div className="faq-list" data-motion-group>
                {faqs.map((faq, i) => (
                  <details
                    key={i}
                    className="faq-item"
                    data-motion-faq
                    open={openFaq === i}
                    onToggle={() => toggleFaq(i)}
                  >
                    <summary className="faq-question" data-motion-text>
                      {faq.question}
                      <span className="faq-toggle" aria-hidden="true" />
                    </summary>
                    <div className="faq-answer" data-motion-text>
                      <p>{faq.answer}</p>
                      <p className="faq-disclaimer">
                        Los entregables, revisiones, plazos, desplazamientos y derechos de uso se definen en la propuesta comercial.
                      </p>
                    </div>
                  </details>
                ))}
              </div>
            </Container>
          </section>

          <section className="section section-dark cta-section" id="contacto">
            <Container>
              <div className="cta-content" data-motion-cta>
                <p className="eyebrow" data-motion-text>
                  Próximo paso
                </p>
                <h2 className="section-title" data-motion-title>
                  Hablemos de tu<br />próximo proyecto.
                </h2>
                <p className="cta-text" data-motion-text>
                  Cuéntanos qué necesitas y te respondemos con una propuesta clara, visual y sin compromiso.
                </p>
                <div className="cta-actions" data-motion-group>
                  <Button
                    className="btn-primary"
                    href={getWhatsAppHref("servicios")}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    Solicitar propuesta
                  </Button>
                  <Button
                    className="btn-secondary"
                    href="#contacto"
                  >
                    Escribir por WhatsApp
                  </Button>
                </div>
              </div>
            </Container>
          </section>
        </section>
      </main>
    </>
  );
}