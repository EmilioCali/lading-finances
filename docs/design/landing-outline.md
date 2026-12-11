# Esquema de la landing · lading-finances

Mapa de **secciones, rutas y jerarquía**. Copy provisional en `messages/es.json`. Fuente de producto: `docs/design/product-brief.md` en `app-finances`.

**Fuera de alcance (este PR y esta fase):** colores, logo, tipografía, componentes `.tsx`, Figma. Emilio elige paleta y logo aparte. El Developer conecta estas claves en #5, #6 y #8.

Textos: español **es-GT**, voseo, frases cortas. Sin nombre de producto final y sin eslóganes de paleta. Claves `<seccion>.<elemento>`; comunes en `common.*`.

## Rutas (inglés)

| Ruta | Página | `h1` (clave) |
|---|---|---|
| `/` | Home (esta landing) | `hero.title` |
| `/privacy` | Aviso de privacidad (borrador) | `privacy.title` |
| `/terms` | Términos (borrador) | `terms.title` |

Anclas de la home (no son URLs propias para el sitemap): `#features`, `#how-it-works`, `#pricing`, `#faq`, `#cta`.

El CTA **Entrar** no es una ruta de este repo: el `href` sale de `config/site.ts` / `lib/env.ts` (URL de la app privada). No hardcodear el origen en JSON ni en JSX.

## Home: orden de scroll (móvil primero)

Landmarks: `header` (marca textual + `nav`) → `main` → `footer`. Un enlace `common.skipToContent` al inicio de `main`.

| # | Bloque | Landmark / tag | `id` | Encabezado visible | Claves |
|---|---|---|---|---|---|
| 0 | Barra | `header` + `nav` | — | Sin `h1`. Nombre: `common.productName` (texto, no logo). | `nav.*`, `common.productName` |
| 1 | Hero | `section` en `main` | — | **Único `h1` de `/`:** `hero.title` | `hero.*` |
| 2 | Features | `section` | `features` | `h2` `features.title`. Cada ítem: `h3`. | `features.*` |
| 3 | How it works | `section` | `how-it-works` | `h2` `howItWorks.title`. Cada paso: `h3`. | `howItWorks.*` |
| 4 | Pricing | `section` | `pricing` | `h2` `pricing.title` | `pricing.*` |
| 5 | FAQ | `section` | `faq` | `h2` `faq.title`. Cada pregunta: `h3`. | `faq.*` |
| 6 | CTA | `section` | `cta` | `h2` `cta.title` | `cta.*` |
| 7 | Footer | `footer` | — | Sin heading de sección. Nav legal. | `footer.*`, `nav.privacy`, `nav.terms` |

**Por qué este orden:** en el pulgar, primero la promesa citable (qué es), luego prueba concreta (qué hace), luego el mecanismo (tres pasos), luego honestidad de precio, luego preguntas reales (GEO / `FAQPage`), y al final un solo CTA. Pricing y FAQ van juntos en el scroll, como pide el issue; son dos `section` para landmarks y JSON-LD, no una tabla de planes.

No hay testimonios, cifras de usuarios, badges de tienda, ni bloques de “partners”. No hay captura de producto con marca.

### Páginas legales

Misma cáscara (`header` / `main` / `footer`). Un `h1` por página. Cuerpo: `h2` por apartado (`privacy.*Title` / `terms.*Title`). Banner de borrador **antes** del `h1` o inmediatamente debajo; no sustituye el `h1`.

## Jerarquía de encabezados

- **Un solo `h1` por página.** En `/` vive en el hero. En legales, el título de la política.
- `h2` = título de sección. `h3` = ítem, paso o pregunta. Sin saltar a `h4`.
- El nombre en el header no es heading.
- Preguntas del FAQ: `h3` visible (mismo texto que `faq.*Question`) para que `FAQPage` cite lo que se ve.

## Claves i18n

Patrón: `<seccion>.<elemento>` en camelCase, igual que `app-finances` (`common.skipToContent`). Listas nombradas (`faq.bankQuestion`), no arrays: el Developer y el JSON-LD las enumeran con una lista fija en código.

| Sección JSON | Uso |
|---|---|
| `common` | Skip link, `productName` genérico (reemplazable), `legalName` placeholder, `retry` / errores de cáscara |
| `nav` | Rótulos e `href` semánticos (`/`, anclas, `/privacy`, `/terms`). Menú móvil: abrir/cerrar |
| `seo` | Title/description por ruta y texto de `llms.txt`. El Developer los lee hacia `generateMetadata` / `config/site.ts`; el origen canónico sigue siendo env |
| `hero` | `h1`, lead, CTA primario (entrar) y secundario (ancla a cómo funciona) |
| `features` | Cuatro capacidades del brief + bloque “qué no es” |
| `howItWorks` | Tres pasos |
| `pricing` | Sin tarifas: una respuesta citable |
| `faq` | Diez preguntas reales (misma fuente que `FAQPage`) |
| `cta` | Cierre; un solo botón primario |
| `footer` | Copyright con `{year}`, nota corta, eco de legales |
| `privacy` / `terms` | Borradores. No tratarlos como política vigente |

`common.productName` **no es marca final**. Hoy: “App de finanzas personales”. Cuando Emilio nombre el producto, se cambia esa clave (y `seo.*` si hace falta). No interpolar un eslogan.

## Copy: SEO, GEO y promesas

Pensado para snippet y para cita de un modelo: la primera frase de cada bloque responde la pregunta, sin rodeos.

**Se afirma (sale del brief y de la app):**

- App de finanzas personales para **una persona**.
- Uso diario en el **celular**, textos **es-GT**, Guatemala.
- Registrar gastos e ingresos; límites por categoría con avisos al **80, 90 y 100 %**; metas de ahorro; facturas y garantías.
- Las cuentas de la app son **etiquetas** (efectivo, banco, tarjeta), no una cuenta bancaria conectada.
- La moneda la define el perfil; en Guatemala, en la práctica, quetzales. **Nunca** hardcodear “Q” en JSX.
- La app es **privada** (hace falta entrar). Esta landing es **pública e indexable**.
- Tono: vos. En metas se puede alentar. En gastos y límites se informa, no se juzga.

**No se afirma (no está en el brief o no se puede cumplir):**

- Nombre, logo o paleta de marca.
- Precio, “gratis”, prueba, planes.
- Banco, SPEI/ACH, inversión, cripto, crédito, multi-usuario.
- Sincronizar bancos de Guatemala ni ningún agregado.
- App nativa en App Store / Play Store (hoy es web móvil).
- Fechas de lanzamiento, número de usuarios, testimonios, SLAs, certificaciones (ISO, PCI, “grado bancario”).
- “Nunca vendemos tus datos” u otras cláusulas legales firmes: los avisos son **borrador**.

El JSON-LD (`Organization`, `WebSite`, `FAQPage`, `SoftwareApplication` / `WebApplication`) reutiliza `seo.*`, `common.productName`, `hero.lead` y `faq.*`. Sin datos personales ni secretos.

## Qué conecta cada issue

| Issue | Usa este esquema |
|---|---|
| #5 | `common.*`, `nav.*`, `seo.homeTitle` / `seo.homeDescription`, `lang=es-GT` |
| #6 | Secciones y legales; textos **solo** desde estas claves; un `h1`; landmarks |
| #8 | Metadata, sitemap (`/`, `/privacy`, `/terms`), `robots` allow, `FAQPage` = `faq.*`, `llms.txt` = `seo.llmsTxt` |

## Preguntas para Emilio (no bloquean)

1. Nombre de producto para sustituir `common.productName`.
2. ¿Hay tarifa, lista de espera o alta abierta? Hoy el copy dice que no hay precio publicado.
3. ¿El CTA apunta a la app (login WorkOS) o a un form de espera? Hoy: URL de la app por env.
4. Razón social, correo de contacto y domicilio para privacidad/términos.
5. ¿Se nombra al proveedor de identidad en el aviso, o se deja genérico?

Mientras tanto, los placeholders de `common.legalName` y `privacy.contactBody` / `terms.contactBody` se quedan explícitos como “por completar”.
