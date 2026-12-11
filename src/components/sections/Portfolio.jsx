"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { gsap, motionFrom } from "@/components/animations/gsapClient";
import Container from "@/components/ui/Container";
import { getAccreditedProjects } from "@/data/portfolio";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export default function Portfolio({ isPortfolioPage = false }) {
  const sectionRef = useRef(null);
  const accreditedProjects = getAccreditedProjects();

  useIsomorphicLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const items = sectionRef.current?.querySelectorAll("[data-motion-item]");
      if (items) {
        motionFrom(items, {
          y: 70,
          autoAlpha: 0,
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

  // Don't render portfolio section on home page when no accredited projects
  if (accreditedProjects.length === 0 && !isPortfolioPage) {
    return null;
  }

  // Compact editorial state when no accredited projects
  const renderEmptyState = () => (
    <div className="empty-portfolio" data-motion-item>
      <figure className="empty-figure">
        <div className="empty-visual" aria-hidden="true" />
        <figcaption>
          <span>Catálogo</span>
          <strong>Sin proyectos publicados</strong>
          <small>Los proyectos acreditados aparecerán aquí tras autorización</small>
        </figcaption>
      </figure>
    </div>
  );

  return (
    <section
      ref={sectionRef}
      className="section section-dark"
      data-motion-section="portfolio"
      id="proyectos"
    >
      <Container>
        <div className="projects-head">
          <div>
            <p className="eyebrow" data-motion-text>
              03 — Proyectos
            </p>
            <h2 className="section-title" data-motion-title>
              Obra primero.
            </h2>
          </div>
          {accreditedProjects.length === 0 && (
            <p className="projects-note" data-motion-text>
              No hay proyectos acreditados para mostrar públicamente.
              El catálogo se actualizará cuando se autoricen los trabajos.
            </p>
          )}
        </div>

        <div className="project-grid" data-motion-group>
          {accreditedProjects.length > 0 ? (
            accreditedProjects.map((project, index) => (
              <figure
                key={project.slug}
                className={`project ${index === 0 ? "tall" : ""}`}
                data-motion-item={`project-${index + 1}`}
              >
                <img
                  src={project.thumbnail}
                  alt={`${project.title} — ${project.category}`}
                  loading="lazy"
                />
                <figcaption>
                  <span>{project.category}</span>
                  <strong>{project.title}</strong>
                  <small>{project.client}</small>
                </figcaption>
              </figure>
            ))
          ) : (
            renderEmptyState()
          )}
        </div>
      </Container>
    </section>
  );
}