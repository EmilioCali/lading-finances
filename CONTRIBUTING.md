# Contribuir · lading-finances

Landing pública de Finances (Next.js). Emilio es el product owner y el único que mergea a `main` (vía Agents). Ningún agente mergea.

## Antes de tocar código

1. Leé `AGENTS.md` (cuando exista) y `docs/branching.md`.
2. Tomá **un** issue. La rama lleva el número de ese issue.
3. Un worktree por agente y por rama, desde `origin/main` actualizado.

```text
git fetch origin
git switch -c docs/1-ejemplo origin/main
```

## Nombres

- Ramas: `feat/<n>-<corto>`, `fix/<n>-<corto>`, `docs/<n>-<corto>`, `chore/<n>-<corto>`.
- Commits: Conventional Commits en inglés.
- Archivos en kebab-case; componentes en PascalCase.
- Rutas en inglés; textos en es-GT vía `messages/es.json` (nada escrito en el JSX).

## PR

1. Developer abre el PR a `main` con la plantilla (incluye checklist SEO/GEO).
2. Architecture Guardian y Security & QA revisan. Security puede bloquear.
3. `pnpm lint`, `pnpm typecheck` y `pnpm build` en verde.
4. Emilio/Agents mergea cuando ambos aprobaron.

Detalle: [docs/branching.md](docs/branching.md). Checklist SEO: [docs/seo-geo-checklist.md](docs/seo-geo-checklist.md).

## Alcance actual

Solo **estructura**. Sin diseño visual (sin colores, logo, tipografía de marca). Placeholders y variables neutras en `styles/tokens.css` hasta que Emilio elija paleta y logo en Figma.

Sin dependencias nuevas sin aprobación de Emilio. Sin librerías de tests ni Prettier salvo que Emilio las autorice.
