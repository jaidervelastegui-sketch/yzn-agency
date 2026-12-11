"use client";

import { useEffect, useRef, useState } from "react";

import Button from "@/components/ui/Button";
import Logo from "@/components/ui/Logo";
import { getWhatsAppHref } from "@/lib/contact";

const navItems = [
  { label: "Agencia", href: "#agencia" },
  { label: "Servicios", href: "/servicios" },
  { label: "Proceso", href: "#proceso" },
  { label: "Contacto", href: "#contacto" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");
  const [hidden, setHidden] = useState(false);
  const lastScroll = useRef(0);
  const menuButton = useRef(null);

  useEffect(() => {
    if (!open) return;

    const closeOnEscape = (event) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  useEffect(() => {
    const sectionIds = ["inicio", ...navItems.map((item) => item.href.replace("#", "").replace("/servicios", "servicios"))];

    const handleScroll = () => {
      const currentScroll = window.scrollY;
      setScrolled(currentScroll > 36);

      if (currentScroll > lastScroll.current && currentScroll > 80) {
        setHidden(true);
      } else if (currentScroll < lastScroll.current) {
        setHidden(false);
      }
      lastScroll.current = currentScroll;

      let current = "inicio";
      const offset = 200;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= offset) {
            current = sectionIds[i];
            break;
          }
        }
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`nav ${scrolled ? "scrolled" : ""} ${hidden ? "hidden" : ""}`}
      data-motion-section="navbar"
    >
      <a
        className="brand"
        href="#inicio"
        aria-label="YZN inicio"
        data-motion-item
      >
        <Logo variant="white" height={48} data-motion-item />
      </a>

      <nav className="nav-links" data-motion-group>
        {navItems.map((item) => {
          const isActive = activeSection === item.href.replace("#", "");
          return (
            <a
              key={item.href}
              className={`group relative py-2.5 transition duration-300 hover:text-white ${isActive ? "text-white" : ""}`}
              href={item.href}
              data-motion-item
            >
              {item.label}
              <span
                className={`absolute -bottom-0.5 left-1/2 h-px -translate-x-1/2 bg-gradient-to-r from-transparent via-neon-pink/80 to-transparent transition-all duration-300 group-hover:w-full ${isActive ? "w-full" : "w-0"}`}
              />
            </a>
          );
        })}
      </nav>

      <a
        className="nav-cta"
        href={getWhatsAppHref("navbar")}
        target="_blank"
        rel="noopener noreferrer"
        data-motion-item
      >
        Hablemos
      </a>

      <button
        ref={menuButton}
        aria-expanded={open}
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
        className="menu-btn"
        data-motion-item
        onClick={() => setOpen((current) => !current)}
        type="button"
      >
        {open ? "Cerrar" : "Menú"}
      </button>

      {open && (
        <div className="mobile-menu open" data-motion-group>
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  className="block rounded-2xl px-4 py-3.5 transition duration-300 hover:bg-white/[0.07] hover:text-white"
                  href={item.href}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <Button
            className="mt-4 w-full border-white/10 bg-white/[0.045] text-white hover:bg-white/[0.08] hover:text-white"
            href={getWhatsAppHref("navbar")}
            rel="noopener noreferrer"
            target="_blank"
            variant="secondary"
          >
            Hablemos
          </Button>
        </div>
      )}
    </header>
  );
}