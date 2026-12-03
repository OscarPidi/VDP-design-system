# Fuentes oficiales

Qué archivo manda para cada tipo de información, de dónde salió y quién puede cambiarlo.

| Categoría | Fuente oficial | Derivados (no editar a mano) | Origen | Cambios |
|---|---|---|---|---|
| Design tokens (color, tipografía, espaciado, radio, sombra, alturas, bordes) | `tokens/tokens.json` | `css/tokens.css`, `artifact/api/tokens.md` | Variables y estilos del archivo de Figma | PR aprobado |
| Variables CSS | `css/tokens.css` | — | Generado a partir de `tokens.json` con `node scripts/build-tokens-css.mjs` (mismo formato que el artefacto de claude.ai) | Se regenera; no editar a mano |
| Foundations (reglas de color, tipo, espaciado, estados, iconografía, contenido) | `foundations/*.md` | — | Guía de marca del sistema | PR aprobado |
| Guías de construcción y límites | `guidelines/*.md` | — | Guía de marca del sistema | PR |
| Componentes: reglas, propiedades, ejemplos, enlaces a Figma | `components/<Nombre>/README.md` | `artifact/api/components/*.md`, `artifact/manifest.json` | Propiedades y notas del archivo de Figma | PR |
| Índice de componentes | `components/README.md` | `artifact/manifest.json`, `artifact/README.generated.md` | — | PR |
| Vistas previas de componentes | `components/<Nombre>/preview.html` + `css/components.css` + `preview/vdp-preview.js` | — | Recreación a partir de Figma | PR |
| Iconos | `assets/icons/lucide/*.svg` | Subidas del artefacto (`artifact/design-system.json`) | Página Lucide del archivo de Figma | PR |
| Diseño original | Archivo de Figma «VDP System» | `source/figma/VDP _ System.fig` (exportación del 2026-12-01) | — | En Figma |
| Datos extraídos de Figma | `source/figma/extract/` | — | Decodificación del `.fig` | Solo al re-extraer |
| Registro de componentes (código) | `github.com/Sitsiilia/shadcn-figma` (externo) | — | Autora del kit | Externo |

## Orden de precedencia

Si dos fuentes no coinciden:

1. **Figma** manda en valores de diseño (colores, medidas, variantes).
2. **`tokens/tokens.json`** manda sobre cualquier CSS o documento.
3. **`components/<Nombre>/README.md`** manda sobre la vista previa de ese componente.
4. **`archive/`** nunca manda: es una copia histórica.

Una discrepancia con Figma se corrige en el repositorio mediante un PR que la explique, y se anota en `CHANGELOG.md`.

## Archivos generados

El artefacto de claude.ai reescribe estos archivos cada vez que se guarda; aquí son un espejo:

- `css/tokens.css`
- `artifact/manifest.json`, `artifact/api/**`, `artifact/README.generated.md`

`artifact/design-system.json` es el índice del artefacto; sus identificadores `blob` solo tienen sentido dentro de claude.ai.
