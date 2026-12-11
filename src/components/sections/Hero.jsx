"use client";

import { useEffect, useRef, useState } from "react";

import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { getWhatsAppHref } from "@/lib/contact";

/**
 * Hero Video Configuration
 * Set to true only when hero-video.mp4 exists in public/ and is authorized for publication.
 * This avoids any network requests to check for the video file.
 */
const HERO_VIDEO_ENABLED = false;

function getInitialReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function Hero() {
  const videoRef = useRef(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(getInitialReducedMotion);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handler = (e) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  // No HEAD request - video existence is explicitly configured
  const videoExists = HERO_VIDEO_ENABLED;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !videoExists) return;

    video.play().catch(() => {});

    return () => {
      video.pause();
    };
  }, [videoExists]);

  return (
    <section
      className="hero"
      data-motion-section="hero"
      id="inicio"
    >
      <div className="hero-media" aria-hidden="true">
        {(prefersReducedMotion || !videoExists) ? (
          <div className="hero-brand-composition" role="img" aria-label="Composición de marca YZN">
            <div className="brand-ring" />
            <div className="brand-ring brand-ring-2" />
            <div className="brand-ring brand-ring-3" />
            <div className="brand-glow" />
            <div className="brand-scanline" />
          </div>
        ) : (
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            poster="/hero-poster.jpg"
            preload="none"
          >
            <source src="/hero-video.mp4" type="video/mp4" />
          </video>
        )}
      </div>
      <div className="hero-shade" />
      <Container>
        <div className="hero-inner" data-motion-group>
          <p className="eyebrow" data-motion-text>
            Agencia creativa · Productora audiovisual
          </p>
          <h1 data-motion-title>
            Convertimos ideas en <span className="text-accent">presencia.</span>
          </h1>
          <p className="hero-copy" data-motion-text>
            Producción audiovisual, branding y estrategia digital para marcas y creadores.
          </p>
          <div className="hero-actions" data-motion-group>
            <Button className="btn-primary" href="/servicios">
              Explorar servicios
            </Button>
            <Button
              className="btn-secondary"
              href={getWhatsAppHref("hero")}
              rel="noopener noreferrer"
              target="_blank"
            >
              Solicitar propuesta
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}