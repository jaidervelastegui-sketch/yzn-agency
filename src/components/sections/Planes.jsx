"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { gsap, motionFrom } from "@/components/animations/gsapClient";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { buildPlanMessage, buildWhatsAppUrl } from "@/lib/contact";
import SectionTitle from "@/components/ui/SectionTitle";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const plans = [
  {
    name: "Página Web Esencial",
    price: "$219",
    period: null,
    description:
      "Landing page profesional lista en días. Ideal para negocios que inician su camino digital.",
    benefits: [
      "Landing page personalizada",
      "Dominio y hosting 1 año",
      "Diseño responsivo",
      "Optimización SEO básica",
      "Formulario de contacto",
    ],
  },
  {
    name: "Contenido Impacto",
    price: "$149",
    period: null,
    description:
      "Piezas visuales de alto impacto para campañas y redes sociales que detonan conversación.",
    benefits: [
      "10 piezas gráficas",
      "2 reels editados",
      "Copywriting incluido",
      "Calendario de contenido",
      "Formato adaptable a cada red",
    ],
  },
  {
    name: "Presencia Constante",
    price: "$249",
    period: "/mes",
    description:
      "Mantené tu marca activa con contenido semanal consistente y de calidad profesional.",
    benefits: [
      "8 publicaciones por mes",
      "2 reels semanales",
      "Gestión de redes",
      "Community management",
      "Reporte mensual de resultados",
    ],
  },
  {
    name: "Crecimiento Pro",
    price: "$379",
    period: "/mes",
    description:
      "Estrategia integral de contenido y branding para escalar tu presencia digital.",
    benefits: [
      "12 publicaciones por mes",
      "4 reels semanales",
      "Dirección creativa",
      "Branding continuo",
      "Estrategia de contenido",
      "Reporte bimensual",
    ],
  },
  {
    name: "Negocio 360",
    price: "$429",
    period: null,
    firstMonth: true,
    continuity: "$249/mes",
    description:
      "Transformación digital completa. De la identidad visual a la producción constante de contenido.",
    featured: true,
    benefits: [
      "Identidad de marca completa",
      "Landing page profesional",
      "16 publicaciones por mes",
      "6 reels semanales",
      "Dirección creativa estratégica",
      "Producción audiovisual",
      "Reporte mensual detallado",
    ],
  },
];

function PlanPrice({ plan }) {
  return (
    <div className="mt-4">
      <div className="flex items-baseline gap-1">
        <span className="text-4xl font-semibold tracking-[-0.06em] text-white sm:text-5xl">
          {plan.price}
        </span>
        {plan.period && (
          <span className="text-sm text-white/55">{plan.period}</span>
        )}
      </div>
      {plan.firstMonth && (
        <p className="mt-1 text-sm leading-5 text-white/52">
          el primer mes &middot; Continuidad desde{" "}
          <span className="font-semibold text-violet-100">{plan.continuity}</span>
        </p>
      )}
    </div>
  );
}

export default function Planes() {
  const sectionRef = useRef(null);

  useIsomorphicLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const titles = sectionRef.current.querySelectorAll("[data-motion-title]");
      motionFrom(titles, {
        y: 30,
        autoAlpha: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 76%",
          once: true,
        },
      });

      const texts = sectionRef.current.querySelectorAll("[data-motion-text]");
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

      const items = sectionRef.current.querySelectorAll("[data-motion-item]");
      items.forEach((item) => {
        motionFrom(item, {
          y: 56,
          autoAlpha: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 78%",
            once: true,
          },
        });
      });
    }, sectionRef);

    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden py-20 sm:py-40"
      data-motion-section="planes"
      id="planes"
    >
      <div className="absolute left-1/2 top-1/4 -z-10 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-violet-500/9 blur-[150px]" />

      <Container>
        <SectionTitle
          eyebrow="Planes de crecimiento"
          title="Soluciones diseñadas para negocios que quieren crecer con una presencia digital profesional."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" data-motion-group>
          {plans.map((plan, index) => (
            <article
              key={plan.name}
              data-motion-item={`plan-${index + 1}`}
              className={`group relative overflow-hidden rounded-[2rem] border backdrop-blur-2xl p-6 sm:p-8 transition-all duration-700 ease-out flex flex-col ${
                plan.featured
                  ? "border-violet-300/60 bg-[linear-gradient(145deg,rgba(168,85,247,0.18),rgba(168,85,247,0.08)_48%,rgba(0,0,0,0.08))] shadow-[0_28px_110px_rgba(168,85,247,0.24)] hover:-translate-y-2 hover:border-violet-200/80 hover:shadow-[0_34px_140px_rgba(168,85,247,0.4)]"
                  : "border-white/[0.14] bg-[linear-gradient(145deg,rgba(255,255,255,0.12),rgba(255,255,255,0.05)_48%,rgba(0,0,0,0.06))] shadow-[0_28px_110px_rgba(0,0,0,0.36)] hover:-translate-y-1.5 hover:border-violet-200/45 hover:bg-white/[0.09] hover:shadow-[0_34px_130px_rgba(88,28,135,0.4)]"
              } ${index === 1 ? "lg:mt-8" : ""} ${index === 3 ? "lg:mt-4" : ""} ${index === plans.length - 1 ? "sm:col-span-2 lg:col-span-3" : ""}`}
            >
              <div
                className={`pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full blur-3xl transition duration-700 ${
                  plan.featured
                    ? "bg-violet-400/25 group-hover:bg-violet-400/40"
                    : "bg-violet-400/0 group-hover:bg-violet-400/18"
                }`}
              />
              <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-violet-100/65 to-transparent opacity-85" />

              {plan.featured && (
                <div className="relative mb-5">
                  <span className="inline-block rounded-full border border-violet-200/40 bg-violet-200/10 px-4 py-1 text-[0.6rem] font-bold uppercase tracking-[0.32em] text-violet-100 shadow-[0_0_28px_rgba(168,85,247,0.25)] backdrop-blur">
                    Mejor opción
                  </span>
                </div>
              )}

              <div className="relative flex flex-1 flex-col">
                <h3
                  className="text-xl font-semibold tracking-[-0.04em] text-white sm:text-2xl"
                  data-motion-title
                >
                  {plan.name}
                </h3>

                <PlanPrice plan={plan} />

                <p
                  className="mt-4 text-sm leading-6 text-white/64"
                  data-motion-text
                >
                  {plan.description}
                </p>

                <div className="mt-6 flex-1">
                  <div className="h-px w-full bg-gradient-to-r from-violet-100/30 via-violet-100/12 to-transparent" />
                  <ul className="mt-5 space-y-3">
                    {plan.benefits.map((benefit) => (
                      <li
                        className="flex items-start gap-3 text-sm text-white/68"
                        key={benefit}
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-100/50 shadow-[0_0_18px_rgba(221,214,254,0.3)]" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative mt-8">
                  <Button
                    variant={plan.featured ? "primary" : "secondary"}
                    className="w-full"
                    href={buildWhatsAppUrl(buildPlanMessage(plan.name))}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    Solicitar propuesta
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
