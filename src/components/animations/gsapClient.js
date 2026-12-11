"use client";

import gsap from "gsap";

export { gsap };

export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Entrada animada segura para elementos que también tienen transiciones CSS.
 *
 * Tailwind aplica `transition-all` a muchos elementos interactivos. Cuando GSAP
 * escribe `opacity`/`transform` inline, esa transición CSS transforma cada
 * escritura en una animación de 500 ms y GSAP captura un valor final erróneo
 * (≈0.01), dejando el contenido invisible hasta el temporizador de seguridad.
 *
 * Esta función desactiva la transición CSS sólo mientras dura el tween, la
 * restaura al terminar, cancela tweens previos sobre los mismos nodos y
 * respeta `prefers-reduced-motion`.
 */
export function motionFrom(targets, vars = {}) {
  const elements = gsap.utils.toArray(targets);
  if (!elements.length) return null;

  if (prefersReducedMotion()) {
    gsap.set(elements, {
      opacity: 1,
      visibility: "visible",
      clearProps: "transform,transition",
    });
    return null;
  }

  gsap.killTweensOf(elements);
  gsap.set(elements, { transition: "none" });

  const { onComplete, scrollTrigger, autoAlpha, ...rest } = vars;
  const finish = () => {
    gsap.set(elements, { clearProps: "transition" });
    if (typeof onComplete === "function") onComplete();
  };

  if (scrollTrigger) {
    // Scroll-revealed content (forms, CTAs, FAQs, process) must never start hidden:
    // if the trigger never fires, the content would stay invisible forever.
    gsap.set(elements, { opacity: 1, visibility: "visible" });
    return gsap.from(elements, {
      ...rest,
      scrollTrigger,
      immediateRender: false,
      onComplete: finish,
    });
  }

  // One-off entrance animations (navbar, hero) may fade in safely.
  return gsap.from(elements, { ...rest, autoAlpha, onComplete: finish });
}

/** Restaura cualquier estado animado dejado por GSAP. */
export function restoreMotion(targets) {
  const elements = gsap.utils.toArray(targets);
  if (!elements.length) return;
  gsap.killTweensOf(elements);
  gsap.set(elements, {
    opacity: 1,
    visibility: "visible",
    clearProps: "transform,transition",
  });
}

export function createGsapContext(scope, setup) {
  return gsap.context(() => setup(gsap), scope);
}
