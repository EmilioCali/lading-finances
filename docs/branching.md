# Estrategia de ramas · lading-finances

Landing pública de Finances. Este documento manda sobre nombres de rama, PRs y merge. El código de producto no se escribe aquí.

## Principios

- `main` es la rama protegida. **Ningún agente mergea.** Solo Emilio, a través de su asistente Agents, mergea a `main`.
- Un agente = un worktree = una rama. No se comparte worktree ni se reutiliza una rama de otro issue.
- Toda rama nace de `origin/main` actualizado (`git fetch origin` y ramificar desde `origin/main`), salvo PRs apilados, que indican la rama base en el issue.
- No usar `--force` ni reescribir historia publicada.
- Commits: [Conventional Commits](https://www.conventionalcommits.org/) en inglés, con el número de issue cuando ayude (`docs(1): add branching strategy`).
- El PR siempre apunta a `main`. No se mergea desde la terminal.

## Nombres de rama

El número es el del issue de GitHub:

| Tipo | Patrón | Ejemplo |
|---|---|---|
| Feature | `feat/<n>-<corto>` | `feat/5-root-layout` |
| Fix | `fix/<n>-<corto>` | `fix/12-canonical-url` |
| Docs | `docs/<n>-<corto>` | `docs/1-branching-strategy` |
| Chore | `chore/<n>-<corto>` | `chore/2-nextjs-scaffold` |

`<corto>` en kebab-case, en inglés. Sin nombres de agente ni fechas.

## Flujo por PR

1. **Orchestrator** crea el issue (rol, rama, archivos, criterios, dependencias).
2. **UX/UI** (cuando el issue lo pide) cierra estructura de secciones y copy en `messages/es.json`.
3. **Developer** implementa en la rama del issue y **abre el PR hacia `main`**. No mergea.
4. **Architecture Guardian** y **Security & QA** revisan **cada** PR:
   - `pnpm lint`, `pnpm typecheck` y `pnpm build` en verde.
   - Guardian: estructura, nada hardcodeado, tokens neutros, textos desde `messages/es.json`.
   - Security: secretos, `NEXT_PUBLIC_*`, dependencias no aprobadas, HTML/SEO sin fugas. **Puede bloquear.**
   - Veredicto en comentario: **APROBADO**, **CAMBIOS REQUERIDOS** o **BLOQUEADO**.
5. Merge **solo** cuando Guardian y Security aprobaron **y** Emilio/Agents da el visto bueno. Emilio/Agents hace el merge a mano.

## Orden de dependencias (estructura)

Hasta que Emilio elija paleta y logo en Figma, el trabajo es **solo estructura**. Sin diseño visual: placeholders y variables CSS neutras.

1. Branching, plantillas y CONTRIBUTING (este doc).
2. Andamiaje Next.js (stack alineado con `app-finances`) y `AGENTS.md` de la landing.
3. Layout raíz, carpetas, `config/site.ts`, `lib/env.ts`, `styles/tokens.css` neutro, plomería SEO/GEO.
4. Copy i18n (`messages/es.json`) y esqueleto de secciones (hero, features, how-it-works, pricing/FAQ, CTA, footer, privacy, terms).
5. CI (GitHub Actions) en cuanto exista `package.json` con los scripts.

Un issue no arranca su rama hasta que las dependencias del issue estén mergeadas (o, si el issue dice PR apilado, hasta que la rama base exista).

## Protección de ramas en GitHub (recomendación)

**No activar desde un agente.** Emilio debe revisar y, si está de acuerdo, activar en Settings → Branches reglas para `main`:

- Require a pull request before merging.
- Require approvals (al menos el proceso Guardian + Security; en GitHub, el mínimo práctico es 1 approval humano de Emilio/Agents).
- Require status checks to pass: jobs de CI `lint`, `typecheck`, `build` cuando el workflow exista.
- Do not allow bypassing the above except for Emilio.
- Restrict who can push to `main` (solo Emilio).
- No force pushes. No deletions of `main`.

Hasta que Emilio active esto, la regla de proceso sigue valiendo: nadie mergea salvo Emilio/Agents.

## SEO/GEO en cada PR

Usar `docs/seo-geo-checklist.md` y la plantilla de PR. La landing es **pública e indexable** (`sitemap.ts`, `robots.ts` permitiendo rastreo, `lang="es-GT"`).
