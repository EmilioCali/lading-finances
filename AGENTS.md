# AGENTS.md · lading-finances

Landing pública e indexable de Finances (repo `finances-com/lading-finances`). Emilio es el product owner. **Ningún agente mergea** a `main`.

Este archivo documenta las **skills de diseño** (issue #13). Las convenciones de producto (nada hardcodeado, `lib/env.ts`, `config/site.ts`, `messages/es.json`, SEO/GEO, estructura de carpetas) las completa el issue #3: extendé este archivo ahí, no lo reemplaces entero.

## Alcance actual

Hasta que Emilio elija paleta y logo en Figma, el trabajo es **solo estructura**: placeholders y variables CSS neutras. Las skills se instalan ahora; se usan para el **diseño después**. No diseñar visuales (sin paleta, logo ni tipografía de marca) hasta esa decisión.

Figma: https://www.figma.com/design/UsNi6eaTaA0jfuK0NcCiEA

## Skills de diseño

Copiadas tal cual desde `finances-com/app-finances` (`main`). No editar el contenido de las skills. Objetivo de calidad cuando toque visuales: nivel Copilot Money / Monarch.

| Skill | Rutas |
| --- | --- |
| Impeccable (`impeccable`) | `.agents/skills/impeccable`, `.cursor/skills/impeccable` |
| UI UX Pro Max (`ui-ux-pro-max`) | `.agents/skills/ui-ux-pro-max`, `.cursor/skills/ui-ux-pro-max` |
| unslop (`unslop`) | `.agents/skills/unslop`, `.cursor/skills/unslop` |

Agentes Cursor de Impeccable (`.cursor/agents/`):

- `impeccable-asset-producer.md`
- `impeccable-documenter.md`
- `impeccable-finish-reviewer.md`
- `impeccable-manual-edit-applier.md`
- `impeccable-motion-reviewer.md`

Hook de Impeccable: `.cursor/hooks.json`.

No hay `.claude/` ni `.codex/` versionados. No instalar `awesome-design-md` como skill (en app-finances solo se menciona como inspiración).

### Cuándo usarlas

- **Ahora (solo estructura):** no las uses para inventar marca.
- **Después de la marca:** Creative Director / UX / Developer las usan para proponer, dar forma, pulir y destilar UI. Impeccable (`polish`, `harden`, `shape`, `critique`, `init`/`document`/`extract` según el rol), UI UX Pro Max para patrones y direcciones, unslop para quitar look de IA.

### Precedencia

`docs/design/brand.md` y `styles/tokens.css` de la marca que elija Emilio **mandan sobre cualquier skill**. Ninguna skill los sobrescribe, ni un `DESIGN.md` de la raíz, sin esa marca.
