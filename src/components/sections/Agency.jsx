"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { gsap, motionFrom } from "@/components/animations/gsapClient";
import Container from "@/components/ui/Container";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export default function Agency() {
  const sectionRef = useRef(null);

  useIsomorphicLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const textBlock = sectionRef.current?.querySelector("[data-motion-group]");
      if (textBlock) {
        motionFrom(textBlock.querySelectorAll("[data-motion-text], [data-motion-title]"), {
          y: 30,
          autoAlpha: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: textBlock,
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
      data-motion-section="agency"
      id="agencia"
    >
      <Container>
        <div data-motion-group>
          <p className="eyebrow" data-motion-text>
            01 — Agencia
          </p>
          <div className="agency-grid">
            <h2 className="section-title" data-motion-title>
              No hacemos contenido<br />porque sí. Hacemos<br /><span className="text-accent">presencia.</span>
            </h2>
            <div className="agency-side">
              <p data-motion-text>
                Trabajamos con marcas, negocios y creadores que quieren crecer de verdad. Combinamos estrategia, dirección creativa y producción cinematográfica con una comprensión real de las redes sociales.
              </p>
              <p data-motion-text>
                Nos diferenciamos por los hooks, la narrativa, la retención y la llamada a la acción — sin sacrificar la imagen de quien confía en nosotros.
              </p>
              <div className="rule" data-motion-text />
              <p className="small-caps" data-motion-text>
                Premium · Creativa · Minimalista · Moderna · Seria y cercana
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}