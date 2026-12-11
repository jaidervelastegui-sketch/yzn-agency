# Estado del proyecto YZN — Registro de continuidad

**Última actualización:** 11 de diciembre de 2026  
**Fase actual:** 08B completada. Rama `release/v1.0` con commit `e9c21e15293d546fa93a08bba415cc19aed576d5`, Preview de Vercel `Ready`, producción intacta. Sin publicación en producción.

## Fase 08B — hechos verificados

- Commit desplegado en Preview: `e9c21e15293d546fa93a08bba415cc19aed576d5` (`feat: prepare YZN website v1.0 release candidate`). Único push: `release/v1.0`.
- Preview: `https://yzn-agency-k3b5g4zlv-alexisger25-1433s-projects.vercel.app`, `dpl_5vUUvvaMyaZyRGRNyTd15tcpvaNu`, entorno Preview, alias `git-release-v10`.
- Producción: `https://yzn-agency.vercel.app` sigue en `dpl_83jZkt5ebBtN5bnLMvXnfPPLHVUo`. Rama de producción de Vercel: `main`.
- El Preview está protegido con contraseña (`Login - Vercel`); no se eludió. Las auditorías remotas no sustituyeron a las locales: `VALIDACION_PREVIEW.json` separa ambos bloques.
- Build/lint ✅ (4 warnings `<img>`). Suite local 80/80 sobre el mismo código del commit. Lighthouse local: Perf 92/100/92/100, Acc/BP/SEO 100.
- Correcciones menores: numeración 01–04 con portafolio oculto, `hyphens:none` en modalidades y `scroll-margin-top:96px` para anclas.
- `origin/main` (`86582d8`) tiene 3 commits posteriores a la base del candidato (`ad13dd5`); no integrados. Requieren revisión antes de cualquier merge.
- Entregables: `C:\Users\Jaide\Documents\YZN_Revision_ChatGPT\Fase08B`. Respaldo: `C:\Users\Jaide\Documents\YZN_Revision_Fase08B\yzn-agency-backup\`.

## Cierre técnico 08A — hechos verificados (11 dic 2026)

- Servidor de producción local: `next start` en `http://localhost:3001` (puerto 3000 liberado; `next dev` detenido durante las pruebas).
- Eliminado el `PageShell` anidado en `ServicesPage.jsx` y el import `usePathname` sin uso. `Footer` sigue montado una sola vez por ruta.
- `src/app/not-found.js` sustituye a la ruta dinámica `src/app/[not-found]/page.js`: rutas desconocidas devuelven 404 real.
- `.brand-glow` limitado a `80vw` en móvil y recortado en el compositor de marca: sin desbordamiento horizontal del documento.
- Portfolio sigue oculto en home cuando `accreditedProjects` está vacío.
- Artefactos de pruebas retirados de `public/` y redirigidos a `C:\Users\Jaide\Documents\YZN_Evidencias_Privadas\Lighthouse_Anteriores\`; `.gitignore` los excluye.
- Lighthouse 13.8.0 es ESM: `import lighthouse from 'lighthouse'` funciona; `require()` no. Script `run-lighthouse-authentic.mjs`.
- Validación: `validate-production.mjs` genera `VALIDACION_REAL.json` con IDs únicos verificados. Capturas: `capture-final.mjs`.
- Entregables: `C:\Users\Jaide\Documents\YZN_Revision_ChatGPT\Cierre08A`.

## Datos fijos

- Ruta local: `C:\Users\Jaide\Documents\Proyectos Personales\yzn-agency`
- Repositorio: https://github.com/jaidervelastegui-sketch/yzn-agency
- Producción: https://yzn-agency.vercel.app (rama `main`)
- Revisión 06B: `C:\Users\Jaide\Documents\YZN_Revision_Fase06B`
- WhatsApp: `593963102357` (centralizado en `src/lib/contact.js`)

## Recuperación post-reinicio

- Cambios de las fases 01–06B preservados íntegramente.
- Respaldos permanentes disponibles: Fase 03, Fase 04, Fase 05C (`YZN_Revision_Fase05C\yzn-agency-backup\`), Fase 05D (`YZN_Revision_Fase05D\yzn-agency-backup\`), Fase 05E (`YZN_Revision_Fase05E\yzn-agency-backup\`), Fase 06B (`YZN_Revision_Fase06B\yzn-agency-backup\`).
- Dev server en `localhost:3000`; Brave abierto allí.
- No se reinstalaron dependencias ni se repitieron autenticaciones.

## Recursos oficiales localizados

- `Branding productora.docx` (17 pág.), `YZN_Manual_comercial_y_tarifario.docx` v1.0 y `Auditoria_Web_YZN.docx`.
- Logotipos YZN (JPG + AI) y fotogramas de Chinambí / Tulcanquer extraídos con FFmpeg.
- Copias en `YZN_Revision_Fase05A\documentos-oficiales\` y `recursos-visuales\`.
- ⚠️ El tarifario oficial ($30/$60/$90 y $150/$240/$360) no coincide con los precios de la web ($219/$149/$249/$379/$429). **No modificar sin decisión de ChatGPT.**

## Fase 06B — Desarrollo Comercial y Servicios Oficiales (10 dic 2026)

### Resumen
Implementación completa de la página `/servicios` con contenido comercial oficial basado en el manual v1.0. Corrección del hero principal, navegación, portfolio y sección servicios en home. Nueva arquitectura de servicios con 3 categorías, 32 especialidades, 7 modalidades, 7 FAQs y CTAs contextualizados.

### Implementado y verificado
- ✅ **Página `/servicios` completa**: Hero editorial, 3 categorías (Producción, Branding, Creadores) con 32 especialidades totales, 7 modalidades, 7 FAQs (acordeones accesibles + disclaimer legal), sección comercial "Cada proyecto, una estrategia", CTA final.
- ✅ **Hero principal corregido**: Composición de marca CSS (anillos pulsantes, glow, scanline) — sin poster Chinambí sin autorizar. CTA "Explorar servicios" → `/servicios`. Eliminado indicador 01/05.
- ✅ **Navbar actualizado**: "Servicios" navega a `/servicios` (página completa), tracking de sección actualizado.
- ✅ **Portfolio index actualizado**: CTA hero "Explorar servicios", sección comercial "Cada proyecto, una estrategia".
- ✅ **Sección Servicios en home**: 3 tarjetas simplificadas con enlace "Ver especialidades →" a `/servicios`, CTA general "Explorar servicios".
- ✅ **Página `/servicios` completa**: Hero editorial, 3 categorías (Producción, Branding, Creadores) con 32 especialidades totales, 7 modalidades, 7 FAQs (acordeones accesibles + disclaimer legal), sección comercial "Cada proyecto, una estrategia", CTA final.
- ✅ **CTAs contextualizados**: Botones por categoría abren WhatsApp con mensaje prellenado via `buildServiceMessage()`.
- ✅ **Hero corregido**: Composición de marca CSS pura (anillos pulsantes, glow, scanline) — sin recursos no autorizados. `HERO_VIDEO_ENABLED = false`. `prefers-reduced-motion` respeta media query.
- ✅ **Navbar**: "Servicios" → `/servicios` (página completa), tracking de sección actualizado.
- ✅ **Portfolio index**: CTA hero "Explorar servicios", sección comercial "Cada proyecto, una estrategia", estado vacío compacto.
- ✅ **Sección Servicios en home**: 3 tarjetas con enlace "Ver especialidades →" a `/servicios`, CTA general "Explorar servicios".
- ✅ **Contraste, tipografía, animaciones, responsive**: Todos verificados.
- ✅ **Build** ✅ · **Lint** ✅ (5 warnings `<img>` vs `<Image />`, decisión deliberada).
- ✅ **Responsive**: 1920×1080, 1366×768, 768×1024, 390×844, 360×800.
- ✅ `prefers-reduced-motion` respetado (CSS + JS).
- ✅ **Capturas validadas**: Playwright + CDP `Emulation.setDeviceMetricsOverride`. Viewports: desktop 1920×1080, mobile 390×844. Hashes SHA-256 distintos. `VALIDACION.json` con dimensiones, hashes, 27 pruebas.

### Archivos principales modificados
| Archivo | Cambio |
|---------|--------|
| `src/components/sections/Hero.jsx` | Composición de marca CSS (anillos, glow, scanline), CTA "Explorar servicios", sin indicador 01/05 |
| `src/app/globals.css` | Hero brand composition, estilos ServicesPage completo, Services home grid, utilidades FAQs, modalidades, categorías |
| `src/components/sections/Services.jsx` | Tarjetas home simplificadas con enlace a `/servicios`, CTA "Explorar servicios" |
| `src/components/sections/ServicesPage.jsx` | **Nuevo** — Página completa `/servicios` con hero, categorías, modalidades, FAQs, comercial, CTA |
| `src/app/servicios/page.js` | **Nuevo** — Ruta `/servicios` con PageShell, Lenis, Motion, Navbar, Footer |
| `src/app/portfolio/page.js` | CTA hero "Explorar servicios", sección comercial "Cada proyecto, una estrategia" |
| `src/components/sections/Services.jsx` | Tarjetas home simplificadas con enlace a `/servicios`, CTA "Explorar servicios" |
| `src/components/layout/Navbar.jsx` | Enlace Servicios → `/servicios`, tracking de sección actualizado |
| `src/app/portfolio/page.js` | Sección comercial "Cada proyecto, una estrategia", CTA hero "Explorar servicios" |

### Recursos audiovisuales usados
| Recurso | Origen | Uso | Estado |
|---------|--------|-----|--------|
| `public/hero-poster.jpg` | — | **NO SE USA** (composición CSS pura en hero) | N/A |
| `public/hero-video.mp4` | — | Video hero | **NO EXISTE** — `HERO_VIDEO_ENABLED=false` |
| Thumbnails portfolio | Chinambí / Tulcanquer | Portfolio thumbs (referencias) | **Referencia — pendiente autorización** |
| `logo-white.jpg` / `logo-black.jpg` | Oficial (copia) | Navbar, Footer, Logo component | **Autorizado** |

> **No se publicó material sin autorización.** `HERO_VIDEO_ENABLED=false` evita solicitudes a video inexistente. Composición de marca CSS pura en hero. Referencias en `referenceProjects[]` con `status="reference"`, excluidas de build público. Archivos movidos a `recursos-privados/`.

## Pendiente (requiere aprobación / acción)

1. **Autorización material audiovisual** (Chinambí, Tulcanquer) para video hero y thumbnails reales.
2. **Resolver discrepancia de precios** web vs. tarifario oficial antes de crear `/planes`.
3. **Canon tipográfico**: ¿serif Didone licenciada para titulares o mantener stack de sistema (`Bodoni MT`, `Didot`, `Georgia`, `Times New Roman`)?
4. **Ruta `/planes`**: No creada. `Planes.jsx` preservado en `src/components/sections/Planes.jsx` y backups. Contenido comercial pendiente validación por socios.
5. **Testimonios**: Sección removida (sin testimonios aprobados). `Testimonials.jsx` preservado en backups.
6. **next/image**: Warnings de lint por `<img>`. Decisión deliberada para control total hero/video. Migración opcional futura.
7. **Generar `hero-video.mp4` optimizado** (FFmpeg: H.264, CRF 23, 1080p, loop seamless, <5MB) cuando se autorice material.
8. **Validar contenido comercial completo** con socios antes de publicar planes/precios.
9. **Material horizontal + música + animación logo** para showreel oficial.

## Reglas operativas

- Usar siempre `motionFrom()` para animaciones GSAP; nunca `gsap.from()` directo sobre nodos con transiciones CSS.
- Reglas de elementos globales dentro de `@layer base`.
- No alterar precios, nombres ni entregables. No inventar clientes ni testimonios.
- Para capturas: Playwright + CDP `Emulation.setDeviceMetricsOverride`, viewports reales.
- **No commits, pushes ni despliegues sin autorización explícita.**
- **No publicar recursos sin autorización (material Chinambí/Tulcanquer).**
- **No modificar precios ni nombres de planes sin aprobación de socios.**
- Preservar todo el trabajo anterior (backups en `YZN_Revision_Fase06B\yzn-agency-backup\`, `YZN_Revision_Fase05E\yzn-agency-backup\`, `YZN_Revision_Fase05D\yzn-agency-backup\`, `YZN_Revision_Fase05C\yzn-agency-backup\` y `AppData\Local\Temp\opencode\`).

## Próximos pasos recomendados

1. Obtener autorización escrita para material Chinambí / Tulcanquer.
2. Generar `hero-video.mp4` y thumbnails por proyecto con FFmpeg.
3. Decidir canon tipográfico (serif Didone licenciada vs. stack de sistema).
4. Resolver precios con socios → crear `/planes` y publicar sección comercial con tarifas.
5. (Opcional) Migrar a `next/image` para optimización automática.
6. Validar contenido comercial completo con socios.
7. Commit, push y deploy a Vercel tras aprobación.