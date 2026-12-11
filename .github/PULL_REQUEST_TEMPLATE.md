## Summary

- Issue: #<número>
- Rol:
- Qué cambia (estructura; sin diseño visual):

## Test plan

- [ ] `pnpm lint`
- [ ] `pnpm typecheck`
- [ ] `pnpm build`
- [ ] Sin diseño visual: solo placeholders y variables CSS neutras (`styles/tokens.css`)
- [ ] Sin texto hardcodeado en JSX; copy en `messages/es.json`
- [ ] Sin secretos ni `NEXT_PUBLIC_*` indebidos
- [ ] Sin dependencias nuevas no aprobadas por Emilio

## SEO / GEO

- [ ] Metadata (título, descripción, canonical) desde `config/site.ts` / `lib/env.ts`
- [ ] Open Graph y Twitter
- [ ] `lang="es-GT"`
- [ ] `sitemap.ts` y `robots.ts` (rastreo **permitido**)
- [ ] JSON-LD tipado (Organization, WebSite, FAQPage, SoftwareApplication/WebApplication) si el PR toca esas superficies
- [ ] `public/llms.txt` si aplica
- [ ] Un solo `h1`, landmarks, jerarquía de encabezados
- [ ] Core Web Vitals considerados (sin librerías nuevas)

Detalle: `docs/seo-geo-checklist.md`.

## Review

- [ ] Architecture Guardian
- [ ] Security & QA
- [ ] Emilio / Agents (merge)

Nadie mergea este PR salvo Emilio/Agents.
