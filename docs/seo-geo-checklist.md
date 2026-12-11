# Checklist SEO / GEO · lading-finances

La landing es **pública e indexable**. Completar esto en cada PR que toque HTML, metadata, JSON-LD o copy. Sin diseño visual en esta fase: estructura, semántica y placeholders.

## Metadata

- [ ] Título y descripción salen de `config/site.ts` (que lee `lib/env.ts`). Nada hardcodeado en el layout.
- [ ] `generateMetadata` / `metadata` de Next.js Metadata API en las rutas afectadas.
- [ ] Canonical absoluto (origen desde env validado con Zod).
- [ ] Open Graph (`og:title`, `og:description`, `og:url`, `og:type`, imagen placeholder si aplica).
- [ ] Twitter / `twitter:card` coherente con OG.
- [ ] `html lang="es-GT"`.
- [ ] Sin `noindex`. Esta app **sí** se indexa.

## Rastreo

- [ ] `app/sitemap.ts` lista las rutas públicas (home, privacy, terms, anclas si son URLs propias).
- [ ] `app/robots.ts` **permite** el rastreo (`allow: "/"`) y apunta al sitemap.
- [ ] `public/llms.txt` describe el producto para agentes (texto desde mensajes o config, no copy de marca final).

## JSON-LD

- [ ] Componente(s) tipado(s), no un string suelto en el layout.
- [ ] `Organization`
- [ ] `WebSite` (con `url` canónico)
- [ ] `FAQPage` cuando exista la sección FAQ
- [ ] `SoftwareApplication` o `WebApplication`
- [ ] Sin datos personales ni secretos en el JSON-LD.

## Contenido y semántica

- [ ] Textos visibles e i18n en `messages/es.json` (claves `<seccion>.<elemento>`, comunes en `common.*`). Sin texto en el JSX.
- [ ] Un solo `h1` por página. Jerarquía `h2`/`h3` sin saltos.
- [ ] Landmarks: `header`, `main`, `nav`, `footer`; secciones con headings.
- [ ] Enlaces con texto comprensible (no “click aquí” suelto en JSX).

## Rendimiento (sin librerías nuevas)

- [ ] Imágenes: `next/image` o placeholder; `width`/`height` o equivalente; lazy salvo LCP.
- [ ] No bloquear el LCP con CSS/JS extra no aprobado.
- [ ] Core Web Vitals como criterio de revisión (LCP, CLS, INP), sin añadir paquetes de medición.
