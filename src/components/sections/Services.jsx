"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";

import { gsap, motionFrom } from "@/components/animations/gsapClient";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const services = [
  {
    id: "produccion",
    number: "01",
    title: "Producción audiovisual",
    description: "Reels, spots, videos institucionales, cobertura de eventos y edición remota con dirección cinematográfica.",
  },
  {
    id: "branding",
    number: "02",
    title: "Branding y marketing",
    description: "Identidad visual, estrategia de marca, naming, diseño gráfico y contenido para redes sociales.",
  },
  {
    id: "creadores",
    number: "03",
    title: "Creadores e influencers",
    description: "Marca personal, edición remota, media kits, miniaturas y estrategia de crecimiento para creadores.",
  },
];

export default function Services() {
  const sectionRef = useRef(null);

  useIsomorphicLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const items = sectionRef.current?.querySelectorAll("[data-motion-item]");
      if (items) {
        motionFrom(items, {
          y: 56,
          autoAlpha: 0,
          scale: 0.98,
          duration: 1,
          stagger: 0.1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        });
      }

      const title = sectionRef.current?.querySelector("[data-motion-title]");
      if (title) {
        motionFrom(title, {
          y: 30,
          autoAlpha: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 76%",
            once: true,
          },
        });
      }
    }, sectionRef);

    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section section-dark"
      data-motion-section="services"
      id="servicios"
    >
      <Container>
        <p className="eyebrow" data-motion-text>
          02 — Servicios
        </p>
        <h2 className="section-title" data-motion-title>
          Tres líneas.<br />Un mismo estándar.
        </h2>

        <div className="services-home-grid" data-motion-group>
          {services.map((service) => (
            <article key={service.id} className="service-home-card" data-motion-item>
              <div className="service-home-number" data-motion-text>
                {service.number}
              </div>
              <h3 className="service-home-title" data-motion-text>
                {service.title}
              </h3>
              <p className="service-home-description" data-motion-text>
                {service.description}
              </p>
              <Link
                className="service-home-link"
                href="/servicios"
                data-motion-text
              >
                Ver especialidades →
              </Link>
            </article>
          ))}
        </div>

        <div className="services-home-cta" data-motion-group>
          <Button className="btn-secondary" href="/servicios">
            Explorar servicios
          </Button>
        </div>
      </Container>
    </section>
  );
}