/**
 * Configuración centralizada de contacto comercial de YZN.
 * Un único lugar para el número, los mensajes y la generación de enlaces.
 */

export const WHATSAPP_NUMBER = "593963102357";

export const SERVICES = [
  "Producción Audiovisual",
  "Diseño Gráfico",
  "Branding",
  "Contenido Digital",
];

const CONTEXT_MESSAGES = {
  hero:
    "Hola YZN, llegué desde su página web y me gustaría conversar sobre un proyecto para mi marca.",
  navbar:
    "Hola YZN, me gustaría conocer cómo pueden ayudar a mi marca. ¿Podemos conversar?",
  portfolio:
    "Hola YZN, vi su portafolio y me gustaría hablar sobre un proyecto con un enfoque similar.",
  footer:
    "Hola YZN, quisiera recibir información sobre sus servicios creativos.",
  general:
    "Hola YZN, me gustaría conversar sobre un proyecto. ¿Podemos agendar una llamada?",
};

/** Genera un enlace oficial de wa.me con el mensaje codificado en UTF-8. */
export function buildWhatsAppUrl(message) {
  const text = String(message || "").trim();
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

/** Mensaje breve según el punto de origen del contacto. */
export function getContextMessage(source = "general") {
  return CONTEXT_MESSAGES[source] || CONTEXT_MESSAGES.general;
}

/** Enlace listo para usar en un CTA contextual. */
export function getWhatsAppHref(source = "general") {
  return buildWhatsAppUrl(getContextMessage(source));
}

/** Mensaje para una consulta sobre un plan concreto. */
export function buildPlanMessage(planName) {
  return `Hola YZN, me interesa el plan "${planName}". ¿Podrían enviarme más información y ayudarme a decidir?`;
}

/** Mensaje para una consulta sobre un servicio concreto. */
export function buildServiceMessage(serviceName) {
  return `Hola YZN, me interesa el servicio de ${serviceName}. Me gustaría conversar sobre cómo pueden ayudar a mi marca.`;
}

/** Normaliza y limita una entrada de texto para evitar datos inválidos. */
function clean(value, maxLength = 1200) {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

/**
 * Construye el mensaje comercial estructurado del formulario de contacto.
 * Ejemplo de `inquiry`: { name, company, email, service, message }.
 */
export function buildInquiryMessage(inquiry = {}) {
  const name = clean(inquiry.name, 120);
  const company = clean(inquiry.company, 120);
  const email = clean(inquiry.email, 160);
  const service = clean(inquiry.service, 120);
  const message = clean(inquiry.message, 1200);

  const lines = ["Hola YZN, quiero solicitar una propuesta.", ""];
  if (name) lines.push(`Nombre: ${name}`);
  if (company) lines.push(`Empresa: ${company}`);
  if (email) lines.push(`Correo: ${email}`);
  if (service) lines.push(`Servicio de interés: ${service}`);
  lines.push("", "Sobre el proyecto:", message || "(sin descripción)");

  return lines.join("\n");
}

/**
 * Punto de entrada único para enviar una consulta.
 * Hoy abre WhatsApp; mañana puede enrutarse a otro canal sin tocar los componentes.
 */
export function submitInquiry(inquiry, channel = "whatsapp") {
  const message = buildInquiryMessage(inquiry);
  if (channel === "whatsapp") {
    return { channel, message, url: buildWhatsAppUrl(message) };
  }
  throw new Error(`Canal de contacto no soportado: ${channel}`);
}

/** Abre WhatsApp en una pestaña nueva sin exponer el objeto opener. */
export function openWhatsApp(url) {
  if (typeof window === "undefined") return;
  window.open(url, "_blank", "noopener,noreferrer");
}
