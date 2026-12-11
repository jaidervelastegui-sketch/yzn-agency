/**
 * Portfolio Data — Centralized source of truth
 * Distinguishes between accredited (approved) projects and reference material.
 * Only accredited projects appear in public catalog, routes, and sitemaps.
 */

// Accredited projects — approved for public display
export const accreditedProjects = [
  // Add accredited projects here when authorized
  // Example structure:
  // {
  //   slug: "proyecto-real",
  //   title: "Nombre Real",
  //   client: "Cliente Real",
  //   category: "Categoría",
  //   year: "2026",
  //   description: "Descripción real...",
  //   services: ["Servicio 1", "Servicio 2"],
  //   challenge: "...",
  //   solution: "...",
  //   results: ["Resultado 1", "Resultado 2"],
  //   accent: "fuchsia",
  //   visual: "...",
  //   panel: "...",
  //   status: "accredited",
  //   thumbnail: "/proyecto-real-thumb.jpg",
  // },
];

// Reference material — local only, pending authorization
// These are NOT included in public routes, sitemaps, or catalog
export const referenceProjects = [
  {
    slug: "dom",
    title: "Dôm",
    client: "Dôm Sushi & Cultura",
    category: "Identidad de marca",
    year: "2026",
    description:
      "Un sistema visual que fusiona la precisión japonesa con la calidez brasileña. Desde el logotipo hasta la experiencia en mesa, cada detalle fue pensado para que dos culturas conversaran a través del diseño.",
    services: ["Branding", "Diseño Gráfico"],
    challenge:
      "Crear una identidad de marca que unificara la estética japonesa —minimalista, precisa— con la calidez y el color de la cultura brasileña, sin que ninguna de las dos perdiera su esencia.",
    solution:
      "Diseñamos un sistema visual completo que integra tipografía japonesa y latina, una paleta de colores que cruza el blanco minimalista con tonos tropicales, y una experiencia de empaque que cuenta una historia bicultural.",
    results: [
      "Identidad visual completa",
      "Sistema de empaque",
      "Experiencia en mesa",
      "Guía de marca",
    ],
    accent: "fuchsia",
    visual:
      "bg-[radial-gradient(circle_at_18%_22%,rgba(255,255,255,0.55),transparent_18%),radial-gradient(circle_at_68%_72%,rgba(217,70,239,0.38),transparent_32%),linear-gradient(135deg,rgba(255,255,255,0.12),rgba(217,70,239,0.18)_42%,rgba(0,0,0,0.12))]",
    panel:
      "bg-[radial-gradient(circle_at_40%_30%,rgba(255,255,255,0.3),rgba(217,70,239,0.16)_50%,transparent_80%)] shadow-[0_0_130px_rgba(217,70,239,0.35)]",
    status: "reference",
    thumbnail: "/dom-thumb.jpg",
    referenceSource: "Chinambí",
    referenceNote: "Fotograma de referencia — pendiente de autorización",
  },
  {
    slug: "ritual",
    title: "Ritual",
    client: "Ritual Platform",
    category: "Branding sensorial",
    year: "2026",
    description:
      "Una identidad digital construida desde el silencio, el movimiento consciente y la luz suave. Definimos la interfaz, el tono de voz y el universo visual completo para una plataforma de bienestar emocional.",
    services: ["Branding", "Contenido Digital"],
    challenge:
      "Traducir conceptos intangibles como el silencio, la calma y el bienestar emocional a una interfaz digital funcional sin perder profundidad sensorial.",
    solution:
      "Construimos una identidad digital basada en movimientos ultra suaves, una paleta de colores tenues y una arquitectura de contenido que prioriza la pausa y la respiración como parte de la navegación.",
    results: [
      "Interfaz de plataforma",
      "Tono de voz",
      "Universo visual",
      "Sistema de componentes",
    ],
    accent: "violet",
    visual:
      "bg-[radial-gradient(circle_at_50%_80%,rgba(255,255,255,0.5),transparent_22%),radial-gradient(circle_at_30%_20%,rgba(196,181,253,0.4),transparent_35%),linear-gradient(145deg,rgba(255,255,255,0.1),rgba(168,85,247,0.2)_50%,rgba(0,0,0,0.12))]",
    panel:
      "bg-[radial-gradient(circle_at_50%_60%,rgba(255,255,255,0.3),rgba(168,85,247,0.16)_50%,transparent_80%)] shadow-[0_0_130px_rgba(168,85,247,0.35)]",
    status: "reference",
    thumbnail: "/ritual-thumb.jpg",
    referenceSource: "Tulcanquer",
    referenceNote: "Fotograma de referencia — pendiente de autorización",
  },
  {
    slug: "taller-de-bosque",
    title: "Taller de Bosque",
    client: "Taller de Bosque",
    category: "Contenido digital",
    year: "2025",
    description:
      "Un ecosistema de contenido modular para una marca de diseño artesanal en Guadalajara. Creamos piezas editoriales, dirección de redes y una campaña de lanzamiento centrada en el proceso, la madera y la luz natural.",
    services: ["Contenido Digital", "Diseño Gráfico"],
    challenge:
      "Desarrollar un ecosistema de contenido escalable para una marca artesanal sin perder la calidez y autenticidad del trabajo manual.",
    solution:
      "Creamos un sistema modular de contenido que combina fotografía de proceso, piezas editoriales y una estrategia de redes que pone la materia prima y el taller en el centro de la narrativa.",
    results: [
      "Sistema de contenido modular",
      "Dirección de redes",
      "Campaña de lanzamiento",
      "Piezas editoriales",
    ],
    accent: "emerald",
    visual:
      "bg-[radial-gradient(circle_at_75%_15%,rgba(255,255,255,0.52),transparent_20%),radial-gradient(circle_at_20%_70%,rgba(16,185,129,0.4),transparent_30%),linear-gradient(145deg,rgba(255,255,255,0.1),rgba(16,185,129,0.2)_40%,rgba(0,0,0,0.12))]",
    panel:
      "bg-[radial-gradient(circle_at_60%_30%,rgba(255,255,255,0.3),rgba(16,185,129,0.16)_50%,transparent_80%)] shadow-[0_0_130px_rgba(16,185,129,0.35)]",
    status: "reference",
    thumbnail: "/taller-de-bosque-thumb.jpg",
    referenceSource: "Chinambí",
    referenceNote: "Fotograma de referencia — pendiente de autorización",
  },
  {
    slug: "club-milan",
    title: "Club Milán",
    client: "Club Milán Roma",
    category: "Campaña premium",
    year: "2026",
    description:
      "Una campaña de alto impacto para el lanzamiento de un club privado en la Roma. Dirección creativa, piezas gráficas, invitaciones y activación digital con un lenguaje visual audaz y contemporáneo.",
    services: ["Producción Audiovisual", "Branding"],
    challenge:
      "Capturar la exclusividad y el espíritu contemporáneo de un club privado en una campaña de lanzamiento que destacara en un mercado saturado.",
    solution:
      "Desarrollamos una campaña 360° con dirección creativa audaz, piezas gráficas de alto contraste, invitaciones físicas con acabados premium y una activación digital que generó expectativa antes del lanzamiento.",
    results: [
      "Campaña 360°",
      "Piezas gráficas",
      "Invitaciones premium",
      "Activación digital",
    ],
    accent: "sky",
    visual:
      "bg-[radial-gradient(circle_at_85%_50%,rgba(255,255,255,0.5),transparent_20%),radial-gradient(circle_at_20%_30%,rgba(56,189,248,0.38),transparent_32%),linear-gradient(135deg,rgba(255,255,255,0.12),rgba(56,189,248,0.2)_45%,rgba(0,0,0,0.12))]",
    panel:
      "bg-[radial-gradient(circle_at_30%_40%,rgba(255,255,255,0.3),rgba(56,189,248,0.16)_50%,transparent_80%)] shadow-[0_0_130px_rgba(56,189,248,0.35)]",
    status: "reference",
    thumbnail: "/club-milan-thumb.jpg",
    referenceSource: "Tulcanquer",
    referenceNote: "Fotograma de referencia — pendiente de autorización",
  },
];

// Legacy export for backward compatibility with existing detail pages
// Only includes reference projects for now (detail pages exist for them)
export const portfolioProjects = referenceProjects;

// Helper functions
export function getAccreditedProjects() {
  return accreditedProjects;
}

export function getReferenceProjects() {
  return referenceProjects;
}

export function getAllProjects() {
  return [...accreditedProjects, ...referenceProjects];
}

export function getPublicProjects() {
  // Only accredited projects go to public catalog, routes, sitemaps
  return accreditedProjects;
}

export function getProjectBySlug(slug) {
  const all = getAllProjects();
  return all.find((p) => p.slug === slug) || null;
}

export function getPublicProjectBySlug(slug) {
  return accreditedProjects.find((p) => p.slug === slug) || null;
}

export function getAdjacentPublicProjects(slug) {
  const projects = accreditedProjects;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) return { prev: null, next: null };

  return {
    prev: index > 0 ? projects[index - 1] : null,
    next: index < projects.length - 1 ? projects[index + 1] : null,
  };
}

export const portfolioAccents = {
  emerald:
    "bg-emerald-200/80 shadow-[0_0_34px_rgba(110,231,183,0.38)]",
  fuchsia:
    "bg-fuchsia-200/80 shadow-[0_0_34px_rgba(245,208,254,0.38)]",
  sky: "bg-sky-200/80 shadow-[0_0_34px_rgba(186,230,253,0.38)]",
  violet:
    "bg-violet-200/80 shadow-[0_0_34px_rgba(221,214,254,0.38)]",
};