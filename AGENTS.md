# Agent Notes — YZN Agency

## Project Overview
Landing page for YZN, a creative agency (producción audiovisual, diseño, branding y contenido digital). **Cinematic Editorial aesthetic**: 70% Cinematic Studio + 30% Creative Editorial. Dark, cinematic, minimalista con tipografía serif editorial de alto contraste y acento rosado neón (#FF36B8).

## Stack
- **Framework**: Next.js 16.2.10 (App Router, Turbopack)
- **UI Library**: React 19.2.4
- **Styling**: Tailwind CSS v4 (`@tailwindcss/postcss` — no `tailwind.config.*`, uses `@import "tailwindcss"` in CSS) + **CSS Tokens en `globals.css`** (colores, tipografía, espaciado, contenedores, bordes, botones, motion)
- **Animations**: GSAP 3.15 (`gsap`, `gsap/ScrollTrigger`) + Lenis 1.3.25 (smooth scroll) + framer-motion 12.42 (page transitions only)
- **Typography**: Geist Sans (principal, via `next/font/google`) + **Serif editorial Didone/Bodoni/Didot** (stack de sistema) para palabras destacadas y recursos expresivos
- **Linting**: ESLint 9 flat config with `eslint-config-next/core-web-vitals`
- **Package manager**: npm
- **No TypeScript, no tests, no typecheck**.

## Scripts
- `npm run dev` — dev server at http://localhost:3000
- `npm run build` — production build
- `npm run lint` — ESLint

## Routes
- `/` (`src/app/page.js`) — main landing page (Hero, Agency, Services, Process, Portfolio, Contact)
- `/servicios` (`src/app/servicios/page.js`) — **NUEVO** página completa de servicios con hero editorial, 3 categorías con especialidades, 7 modalidades, 7 FAQs, sección comercial
- `/portfolio` (`src/app/portfolio/page.js`) — índice de portfolio con hero editorial, grid asimétrico, sección comercial
- `/portfolio/[slug]` (`src/app/portfolio/[slug]/page.js`) — portfolio detail pages, uses `generateStaticParams` and `generateMetadata` (SSG) — **Solo proyectos acreditados**

## Key Architecture

### Component tree (`page.js`)
```
<PageShell>            client wrapper that mounts Loader on first visit
  <LenisController />  Lenis + GSAP ticker sync
  <MotionController /> GSAP entrance animations
  <Navbar />
  <main>
    <Hero />           composición marca (anillos/glow) + titular híbrido sans/serif+neón
    <Agency />         composición editorial, regla fina, tags
    <Services />       3 tarjetas home + CTA "Explorar servicios" → /servicios
    <Process />        5 etapas, numeración serif, tarjetas, línea visual
    <Portfolio />      grid asimétrico, estado editorial honesto
    <Contact />        formulario preservado (fases 04/05A), estilos nuevos
  </main>
  <Footer />
</PageShell>
```

### Component tree (`/servicios` page)
```
<PageShell>
  <LenisController />
  <MotionController />
  <Navbar />
  <main>
    <ServicesPage />
      Hero editorial + CTA "Solicitar propuesta" / "Explorar servicios"
      3 Categorías con especialidades (Producción, Branding, Creadores)
      7 Modalidades de contratación
      7 FAQs (acordeones accesibles + disclaimer legal)
      Sección comercial "Cada proyecto, una estrategia"
      CTA final (WhatsApp contextual + formulario)
  </main>
  <Footer />
</PageShell>
```

- `layout.js` wraps every page in `PageTransition` (framer-motion `AnimatePresence` fade, keyed by pathname).
- `PageShell` renders children immediately and mounts `Loader` (overlay with YZN text + progress bar, auto-dismisses after ~1.5s).

### Animations (GSAP + Lenis)
- **CRITICAL**: never put `transition-all` (or any CSS transition affecting `opacity`/`transform`) on a node animated by GSAP. It makes GSAP capture a wrong final value (~0.01) and leaves content invisible. Use `motionFrom()` from `@/components/animations/gsapClient` for every entrance tween: it disables CSS transitions during the tween, cancels duplicate tweens, restores transitions on completion and honours `prefers-reduced-motion`.
- `prefers-reduced-motion` also handled globally in `globals.css`.
- **MotionController.jsx** runs in `useLayoutEffect`, uses `gsap.context()`.
  - Sections are targeted by `data-motion-section` values: navbar, hero, services, portfolio, process, contact.
  - Navbar/Hero: direct `gsap.from()` via `motionFrom()` (no ScrollTrigger).
  - Services/Portfolio/Process: per-element `gsap.from()` via ScrollTrigger (`once: true`, `start: "top 78%"`).
  - Contact: grouped items via ScrollTrigger (`once: true`, `start: "top 76%"`).
  - Safety timeout at 3s forces all motion elements visible.
- **ServicesPage.jsx** (independent): owns its own `useIsomorphicLayoutEffect` with `gsap.context()` for hero, categories, modalities, FAQs, CTA sections. Uses `data-motion-hero`, `data-motion-category`, `data-motion-modality`, `data-motion-faq`, `data-motion-cta`, `data-motion-faq-section` selectors.
- **LenisController.jsx**: Lenis with `lerp: 0.08`, syncs `gsap.ticker` to Lenis RAF, calls `ScrollTrigger.update()` on scroll.
- Motion elements use `data-motion-*` attributes (section, item, group, text, title, visual, button, hero, category, modality, faq, cta). Shared defaults in `motionConfig.js`.
- Footer has `data-motion-section="footer"` but is NOT animated by MotionController (not in its query selectors).

### Design system (Centralizado en `globals.css` — `@theme` + utilidades)
- **Colores**: Negro `#030303` (dominante), Blanco editorial `#F2F1ED`, Blanco puro `#FFFFFF`, Gris oscuro `#202024`, **Rosado neón `#FF36B8` (acento único)**, Morado oscuro `#32154F`, Plateado `#C0C0C0`.
- **Tipografía**: Geist Sans (cuerpo), Serif editorial Didone/Bodoni/Didot (palabras destacadas, citas, recursos expresivos). No todos los titulares son serif.
- **Escalas tipográficas**: `--text-display` a `--text-nano` con `clamp()` responsive.
- **Espaciado**: `--space-section`, `--space-gap-*` responsive.
- **Contenedores**: `--container-max: 1400px`, `--container-padding` responsive.
- **Bordes**: `--border-hairline` (rgba 255,255,255,0.14), `--border-hairline-light`.
- **Botones**: `.btn-primary` (blanco→neón), `.btn-secondary` (outline), `.btn-dark` (negro→neón), `.btn-line` (outline currentColor).
- **Motion**: `--motion-duration: 0.9s`, `--motion-ease: cubic-bezier(0.22,1,0.36,1)`, `--motion-stagger: 0.08s`.
- **Utilidades**: `.eyebrow`, `.section-title`, `.text-accent`, `.rule`, `.small-caps`, `.wrap`, `.section`, `.section-light`, `.section-dark`, `.hero-*`, `.nav*`, `.agency-grid`, `.service-list`, `.project-grid`, `.steps`, `.commercial-grid`, `.contact-grid`, `.footer`, `.portfolio-index-*`, `.empty-portfolio`, `.empty-portfolio-index`, `.hero-brand-composition`, `.brand-ring`, `.brand-glow`, `.brand-scanline`, `.services-hero`, `.section-intro-text`, `.categories-grid`, `.category-card`, `.category-icon`, `.specialties-list`, `.specialty-dot`, `.modalities-grid`, `.modality-card`, `.faq-item`, `.faq-toggle`, `.faq-disclaimer`, `.services-home-grid`, `.service-home-card`, `.service-home-link`, `.hero-brand-composition`.

### Data
- **Portfolio Data** (`src/data/portfolio.js`): Centralizado con distinción entre:
  - `accreditedProjects[]` — aprobados para catálogo público, rutas SSG, sitemaps.
  - `referenceProjects[]` — material local pendiente autorización (Chinambí, Tulcanquer), status="reference", excluidos de build público.
  - Helpers: `getPublicProjects()`, `getAccreditedProjects()`, `getPublicProjectBySlug()`, `getAdjacentPublicProjects()`.
- Top-level `data/`, `hooks/`, `utils/`, `styles/` directories are empty.
- **Contact**: Single source of truth in `src/lib/contact.js` (`WHATSAPP_NUMBER = 593963102357`, `buildWhatsAppUrl`, `getContextMessage`, `buildPlanMessage`, `buildServiceMessage`, `buildInquiryMessage`, `submitInquiry`, `openWhatsApp`).

## Conventions
- Client components (`"use client"`) only when browser APIs needed: all animation components, Navbar, Loader, PageShell, PageTransition, Hero, Agency, Services, Process, Portfolio, Contact.
- No TypeScript. Plain JSX (`.jsx`, `.js`).
- All form inputs use `color-scheme: dark` (set in `globals.css`).
- **CSS global rules** (`a { color: inherit }`) inside `@layer base` to not beat Tailwind v4 utilities.

## Contact / WhatsApp
- Single source of truth: `src/lib/contact.js` (`WHATSAPP_NUMBER = 593963102357`, `buildWhatsAppUrl`, `getContextMessage`, `buildPlanMessage`, `buildServiceMessage`, `buildInquiryMessage`, `submitInquiry`, `openWhatsApp`).
- CTAs use official `https://wa.me/<number>?text=<encoded>` links with `target="_blank" rel="noopener noreferrer"`.
- Contact form is client-side: validates fields, opens WhatsApp with a structured message, preserves typed data, and never claims the request was sent (the user must send it in WhatsApp).
- To add another contact channel later, extend `submitInquiry()` in `src/lib/contact.js` only.

## Fase 06B — Estado actual (10 dic 2026)

### Implementado y verificado
- ✅ **Página `/servicios` completa**: Hero editorial, 3 categorías con 12+12+8 especialidades, 7 modalidades, 7 FAQs (acordeones accesibles), sección comercial, CTA final.
- ✅ **Hero principal corregido**: Composición de marca CSS (anillos pulsantes, glow, scanline) — sin poster Chinambí sin autorizar. CTA "Explorar servicios" → `/servicios`. Eliminado indicador 01/05.
- ✅ **Navbar actualizado**: "Servicios" navega a `/servicios` (página completa), tracking de sección actualizado.
- ✅ **Portfolio index actualizado**: CTA hero "Explorar servicios", sección comercial "Cada proyecto, una estrategia".
- ✅ **Sección Servicios en home**: 3 tarjetas simplificadas con enlace "Ver especialidades →" a `/servicios`, CTA general "Explorar servicios".
- ✅ **Página `/servicios` completa**: Hero editorial, 3 categorías (Producción, Branding, Creadores) con 32 especialidades totales, 7 modalidades, 7 FAQs con acordeones accesibles + disclaimer legal, sección comercial "Cada proyecto, una estrategia", CTA final contextualizado.
- ✅ **CTAs contextualizados**: Botones por categoría abren WhatsApp con mensaje prellenado via `buildServiceMessage()`.
- ✅ **Hero corregido**: Composición de marca CSS pura (anillos pulsantes, glow, scanline) — sin recursos no autorizados. `HERO_VIDEO_ENABLED = false`. `prefers-reduced-motion` respeta media query.
- ✅ **Navbar**: "Servicios" → `/servicios`, tracking de sección actualizado para ruta completa.
- ✅ **Portfolio index**: CTA hero "Explorar servicios", comercial "Cada proyecto, una estrategia", estado vacío compacto.
- ✅ **Sección Servicios en home**: 3 tarjetas con enlace a `/servicios`, CTA "Explorar servicios".
- ✅ **Contraste, tipografía, animaciones, responsive**: Todos verificados.
- ✅ **Build** ✅ · **Lint** ✅ (5 warnings `<img>` vs `<Image />`, decisión deliberada).
- ✅ **Responsive**: 1920×1080, 1366×768, 768×1024, 390×844, 360×800.
- ✅ `prefers-reduced-motion` respetado (CSS + JS).
- ✅ **Capturas validadas**: Playwright + CDP `Emulation.setDeviceMetricsOverride`. Viewports: desktop 1920×1080, mobile 390×844. Hashes SHA-256 distintos. `VALIDACION.json` con dimensiones, hashes, 27 pruebas.

### Recursos audiovisuales
- `public/hero-poster.jpg` — **NO SE USA** (composición CSS pura en hero).
- `public/hero-video.mp4` — **NO EXISTE**. `HERO_VIDEO_ENABLED = false`.
- Thumbnails portfolio: 4 archivos usando 2 fotogramas (pendientes imágenes propias por proyecto acreditado).
- Logos oficiales: `logo-white.jpg`, `logo-black.jpg` en `public/` (autorizados).
- **Material de referencia**: Chinambí / Tulcanquer en `referenceProjects[]` con `status: "reference"`, `referenceSource`, `referenceNote`. Excluidos de build público. Archivos movidos a `recursos-privados/`.

### Pendiente / Bloqueado
1. **Autorización material audiovisual** (Chinambí, Tulcanquer) para video hero y thumbnails reales.
2. **Discrepancia de precios**: web ($219/$149/$249/$379/$429) vs. tarifario oficial ($150/$240/$360). **No tocar sin decisión.**
3. **Canon tipográfico**: ¿serif Didone licenciada para titulares o mantener stack de sistema?
4. **Ruta `/planes`**: No creada. `Planes.jsx` preservado en backup. Contenido comercial pendiente validación.
5. **Testimonios**: Sección removida (sin aprobados). `Testimonials.jsx` preservado en backup.
6. **next/image**: Warnings de lint por `<img>`. Decisión deliberada; migración opcional futura.
7. **Material horizontal + música + animación logo** para showreel oficial.

### Backup recuperable
- `C:\Users\Jaide\Documents\YZN_Revision_Fase06B\yzn-agency-backup\` (copia completa pre-06B).
- `C:\Users\Jaide\Documents\YZN_Revision_Fase05E\yzn-agency-backup\` (copia completa pre-05E).
- `C:\Users\Jaide\Documents\YZN_Revision_Fase05D\yzn-agency-backup\` (copia completa pre-05D).
- `C:\Users\Jaide\Documents\YZN_Revision_Fase05C\yzn-agency-backup\` (copia completa pre-05C).
- `C:\Users\Jaide\AppData\Local\Temp\opencode\yzn-agency-backup-20261209-165354` (backup fase anterior).

## Development Workflow
- **Local dev**: `npm run dev` → http://localhost:3000
- **Build**: `npm run build`
- **Lint**: `npm run lint`
- **Preview in Brave**: http://localhost:3000
- **Git**: GitHub `jaidervelastegui-sketch/yzn-agency` (main branch)
- **Vercel**: `yzn-agency` project → https://yzn-agency.vercel.app
- **Auto-deploy**: Vercel auto-deploys on push to main (verificar integración)

## Rules for Agents
- Do not modify design without authorization.
- Do not push to production without explicit authorization.
- Do not expose secrets or tokens.
- Preserve existing local changes.
- Run build and lint before any commit.
- Use `npm.cmd` instead of `npm` in PowerShell due to execution policy restrictions.
- **No commits, pushes ni despliegues sin autorización explícita.**
- **No publicar recursos sin autorización (material Chinambí/Tulcanquer).**
- **No modificar precios ni nombres de planes sin aprobación de socios.**

## Entregables para revisión ChatGPT
- Al finalizar cualquier fase que requiera revisión por ChatGPT externo, copia todos los entregables relevantes en una única carpeta de revisión (ej. `YZN_Revision_ChatGPT`), sin subcarpetas ni archivos innecesarios.
- Abre una sola ventana del Explorador de Windows con todos los entregables nuevos seleccionados conjuntamente, listos para arrastrarlos a ChatGPT.
- Conserva los originales en sus ubicaciones correspondientes (carpetas de revisión por fase, `public/`, repositorio).
- No abras múltiples ventanas del Explorador para entregar archivos.

## Continuity
- Read `ESTADO_PROYECTO.md` at the start of every session; it records the current phase, known issues and pending decisions.
- Full audit and screenshots: `C:\Users\Jaide\Documents\YZN_Revision_Fase03\YZN_FASE_03_AUDITORIA.md`.
- Fase 05A: `C:\Users\Jaide\Documents\YZN_Revision_Fase05A\YZN_FASE_05A_DIRECCION_CREATIVA.md`.
- Fase 05B: `C:\Users\Jaide\Documents\YZN_Revision_Fase05B\YZN_FASE_05B_DIRECCION_ARTISTICA.md`.
- Fase 05C: `C:\Users\Jaide\Documents\YZN_Revision_Fase05C\YZN_FASE_05C_IMPLEMENTACION.md`.
- Fase 05D: `C:\Users\Jaide\Documents\YZN_Revision_Fase05D\YZN_FASE_05D_CONTROL_CALIDAD.md`.
- Fase 05E (esta): `C:\Users\Jaide\Documents\YZN_Revision_Fase05E\YZN_FASE_05E_CORRECCIONES.md`.
- Verified facts (do not re-diagnose): UTF-8 encoding is correct in all source files; build, lint and all 5 routes pass; GitHub CLI and Vercel CLI are authenticated and linked; no commits/pushes/deployments have been made in phases 02-05E.
- Known open issues (awaiting decision): material audiovisual authorization, price discrepancy, typographic canon, `/planes` creation.
- PowerShell console mangles accented characters when printing UTF-8 files; verify with Unicode code points, not terminal output.
- Deterministic screenshots: Playwright + CDP `Emulation.setDeviceMetricsOverride`; ScrollTrigger content requires real scrolling before capture.

## Cierre técnico 08A (11 dic 2026) — reglas operativas verificadas

- No dejar artefactos de pruebas en `public/`: los scripts escriben en `C:\Users\Jaide\Documents\YZN_Evidencias_Privadas\Lighthouse_Anteriores\` o en la carpeta de revisión `Cierre08A`.
- Lighthouse 13.8.0 es ESM; usar `import lighthouse from 'lighthouse'` en `.mjs`, nunca `require('lighthouse')`. `chrome-launcher` exporta `launch` como exportación nombrada.
- Para pruebas finales: compilar con `next dev` detenido; `next dev` reescribe `.next` y rompe los chunks de `next start`. Verificar siempre el PID y la cabecera `x-nextjs-cache` antes de medir.
- Un `app/[not-found]/page.js` es una ruta dinámica, no la página 404. La página 404 real es `app/not-found.js`.
- El overlay del Loader se descarta con `waitFor({ state: 'detached' })`; no asumir un delay fijo.
- Scripts reutilizables: `run-lighthouse-authentic.mjs`, `validate-production.mjs`, `capture-final.mjs`. Ninguno escribe dentro de `public/`.
- Entregables de revisión: `C:\Users\Jaide\Documents\YZN_Revision_ChatGPT\Cierre08A` (sin backups ni credenciales).

## Fase 08B (11 dic 2026) — trazabilidad

- Candidato: rama `release/v1.0`, commit `e9c21e15293d546fa93a08bba415cc19aed576d5`. Solo se subió esa rama; `main` y `origin/main` quedaron intactos.
- Preview de Vercel: `dpl_5vUUvvaMyaZyRGRNyTd15tcpvaNu`, entorno Preview, alias `git-release-v10`. Producción sigue en `dpl_83jZkt5ebBtN5bnLMvXnfPPLHVUo` (rama de producción `main`).
- Si el Preview está protegido, documentarlo: no sustituir auditorías remotas por locales sin etiquetarlas. En `VALIDACION_PREVIEW.json` los bloques se llaman `remotePreview` y `localCaptures`.
- Antes de cualquier commit: respaldo en `C:\Users\Jaide\Documents\YZN_Revision_Fase08B\yzn-agency-backup\`; `git add -u` más lista explícita de nuevos archivos; nunca `git add .`.
- Nunca `vercel --prod`, push a main, merge ni promoción de Preview sin autorización expresa.