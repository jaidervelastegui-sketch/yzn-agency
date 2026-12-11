"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { gsap, motionFrom } from "@/components/animations/gsapClient";
import Container from "@/components/ui/Container";
import { getAccreditedProjects } from "@/data/portfolio";

const hasPortfolio = getAccreditedProjects().length > 0;

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const steps = [
  {
    number: "01",
    title: "Diagnóstico",
    description: "Negocio, objetivo, audiencia, oferta, presupuesto y fecha.",
  },
  {
    number: "02",
    title: "Propuesta",
    description: "Entregables, exclusiones, plazo y precio acordados por escrito.",
  },
  {
    number: "03",
    title: "Dirección creativa y aprobación",
    description: "Brief, concepto y dirección antes de rodar.",
  },
  {
    number: "04",
    title: "Producción",
    description: "Rodaje, edición y revisión con una ronda consolidada.",
  },
  {
    number: "05",
    title: "Entrega",
    description: "Material final, seguimiento y propuesta de continuidad.",
  },
];

export default function Process() {
  const sectionRef = useRef(null);

  useIsomorphicLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const items = sectionRef.current?.querySelectorAll("[data-motion-item]");
      if (items) {
        motionFrom(items, {
          y: 56,
          autoAlpha: 0,
          duration: 0.9,
          stagger: 0.1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        });
      }

      const titles = sectionRef.current?.querySelectorAll("[data-motion-title]");
      if (titles) {
        motionFrom(titles, {
          y: 28,
          autoAlpha: 0,
          duration: 0.75,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 76%",
            once: true,
          },
        });
      }

      const texts = sectionRef.current?.querySelectorAll("[data-motion-text]");
      if (texts) {
        motionFrom(texts, {
          y: 20,
          autoAlpha: 0,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 74%",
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
      data-motion-section="process"
      id="proceso"
    >
      <Container>
        <p className="eyebrow" data-motion-text>
          {hasPortfolio ? "04" : "03"} — Proceso
        </p>
        <h2 className="section-title" data-motion-title>
          Del diagnóstico<br />a la entrega.
        </h2>

        <ol className="steps" data-motion-group>
          {steps.map((step) => (
            <li key={step.number} data-motion-item>
              <span>{step.number}</span>
              <div>
                <h3 data-motion-title>{step.title}</h3>
                <p data-motion-text>{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}