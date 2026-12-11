"use client";

import { useRef, useState } from "react";

import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { SERVICES, openWhatsApp, submitInquiry } from "@/lib/contact";
import { getAccreditedProjects } from "@/data/portfolio";

const hasPortfolio = getAccreditedProjects().length > 0;

const inputClasses =
  "w-full rounded-[1.25rem] border border-white/14 bg-white/[0.07] px-5 py-4 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.09)] outline-none transition duration-300 placeholder:text-white/34 focus:border-neon-pink/45 focus:bg-white/[0.09] focus:shadow-[0_0_48px_rgba(255,54,184,0.2)]";

const errorClasses =
  "border-red-400/60 focus:border-red-300/70 focus:shadow-[0_0_40px_rgba(248,113,113,0.18)]";

const labelClasses =
  "mb-3 block text-[0.66rem] font-bold uppercase tracking-[0.3em] text-white/56";

const errorTextClasses = "mt-2 block text-xs leading-5 text-red-200/90";

const EMPTY = { name: "", company: "", email: "", service: "", message: "" };

function validate(values) {
  const errors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (name.length < 2) errors.name = "Escribe tu nombre (al menos 2 caracteres).";
  if (message.length < 10)
    errors.message = "Cuéntanos un poco más sobre tu proyecto (al menos 10 caracteres).";
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    errors.email = "Revisa el formato del correo electrónico.";

  return errors;
}

export default function Contact() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [preparedUrl, setPreparedUrl] = useState(null);
  const fields = useRef({});

  function update(field, value) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
    setPreparedUrl(null);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    const firstInvalid = Object.keys(nextErrors)[0];
    if (firstInvalid) {
      fields.current[firstInvalid]?.focus();
      return;
    }

    const { url } = submitInquiry(values);
    setPreparedUrl(url);
    openWhatsApp(url);
  }

  return (
    <section
      className="section section-dark"
      data-motion-section="contact"
      id="contacto"
    >
      <Container>
        <div className="contact-grid" data-motion-group>
          <div>
            <p className="eyebrow" data-motion-text>
              {hasPortfolio ? "05" : "04"} — Contacto
            </p>
            <h2 className="section-title" data-motion-title>
              Hablemos de tu<br />próximo movimiento.
            </h2>
          </div>

          <form
            className="contact-card"
            data-motion-item
            noValidate
            onSubmit={handleSubmit}
          >
            <p data-motion-text>
              Cuéntanos qué estás construyendo y te respondemos con una propuesta clara y visual.
            </p>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="block">
                <label className={labelClasses} htmlFor="contact-name" data-motion-text>
                  Nombre *
                </label>
                <input
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                  aria-invalid={Boolean(errors.name)}
                  className={`${inputClasses} ${errors.name ? errorClasses : ""}`}
                  id="contact-name"
                  name="name"
                  onChange={(event) => update("name", event.target.value)}
                  placeholder="Tu nombre"
                  ref={(el) => (fields.current.name = el)}
                  type="text"
                  value={values.name}
                />
                {errors.name ? (
                  <span className={errorTextClasses} id="contact-name-error" role="alert">
                    {errors.name}
                  </span>
                ) : null}
              </div>

              <div className="block">
                <label className={labelClasses} htmlFor="contact-company" data-motion-text>
                  Empresa o emprendimiento
                </label>
                <input
                  className={inputClasses}
                  id="contact-company"
                  name="company"
                  onChange={(event) => update("company", event.target.value)}
                  placeholder="Nombre de tu marca"
                  type="text"
                  value={values.company}
                />
              </div>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="block">
                <label className={labelClasses} htmlFor="contact-email" data-motion-text>
                  Correo
                </label>
                <input
                  aria-describedby={errors.email ? "contact-email-error" : undefined}
                  aria-invalid={Boolean(errors.email)}
                  className={`${inputClasses} ${errors.email ? errorClasses : ""}`}
                  id="contact-email"
                  name="email"
                  onChange={(event) => update("email", event.target.value)}
                  placeholder="hola@marca.com"
                  ref={(el) => (fields.current.email = el)}
                  type="email"
                  value={values.email}
                />
                {errors.email ? (
                  <span className={errorTextClasses} id="contact-email-error" role="alert">
                    {errors.email}
                  </span>
                ) : null}
              </div>

              <div className="block">
                <label className={labelClasses} htmlFor="contact-service" data-motion-text>
                  Servicio de interés
                </label>
                <select
                  className={inputClasses}
                  id="contact-service"
                  name="service"
                  onChange={(event) => update("service", event.target.value)}
                  value={values.service}
                >
                  <option value="">Selecciona una opción</option>
                  {SERVICES.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-6 block">
              <label className={labelClasses} htmlFor="contact-message" data-motion-text>
                Mensaje o descripción del proyecto *
              </label>
              <textarea
                aria-describedby={errors.message ? "contact-message-error" : undefined}
                aria-invalid={Boolean(errors.message)}
                className={`${inputClasses} ${errors.message ? errorClasses : ""} min-h-36 sm:min-h-48 resize-none`}
                id="contact-message"
                name="message"
                onChange={(event) => update("message", event.target.value)}
                placeholder="Cuéntanos sobre tu proyecto"
                ref={(el) => (fields.current.message = el)}
                value={values.message}
              />
              {errors.message ? (
                <span className={errorTextClasses} id="contact-message-error" role="alert">
                  {errors.message}
                </span>
              ) : null}
            </div>

            <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-xs">
                <p className="text-sm leading-6 text-white/55" data-motion-text>
                  Al enviar preparamos tu mensaje en WhatsApp. Debes enviarlo desde la app para completar tu solicitud.
                </p>
                {preparedUrl ? (
                  <div className="mt-2 text-xs leading-5 text-neon-pink/80" role="status">
                    <p>Tu mensaje está listo. Envíalo desde WhatsApp; tus datos se conservaron aquí.</p>
                    <a
                      className="mt-1 inline-block font-semibold underline decoration-neon-pink/50 underline-offset-4 transition-colors hover:text-white"
                      href={preparedUrl}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      Abrir WhatsApp con el mensaje preparado →
                    </a>
                  </div>
                ) : null}
              </div>
              <Button className="w-full sm:w-auto btn-primary" type="submit">
                Solicitar propuesta
              </Button>
            </div>
          </form>
        </div>
      </Container>
    </section>
  );
}