# CSS

| Archivo | Qué es | Fuente | ¿Editar? |
|---|---|---|---|
| `tokens.css` | Todos los tokens como variables `--*`: colores en `:root, [data-theme="light"]` y `[data-theme="dark"]`, espaciados, radios, sombras, alturas, grosores, familias (`--font-sans`, `--font-mono`) y una clase por estilo de texto (`.text-sm-medium`, …) | Generado desde `../tokens/tokens.json` por el artefacto de claude.ai (primera línea: `/* VDP System — generated from tokens.json */`) | No: cambia `tokens.json` |
| `components.css` | Estilos de las vistas previas de los 62 componentes (`.btn`, `.input`, `.menu`, `.calendar`…). Solo usa variables de `tokens.css`, salvo tres valores fijos heredados de Figma o del diseño de las vistas previas: `#ffffff` (pulgar del slider), `#fafafa` (botón de enviar del chat) y algunos radios de 2, 4 y 6 px | Copia de `components/bundle.css` del artefacto | Sí, mediante PR |

Orden de carga: `tokens.css` → `components.css` → `../preview/vdp-preview.js`.

`components.css` importa Inter y Geist Mono desde Google Fonts.

`components.css` es una recreación para las vistas previas, **no** la hoja de estilos del kit en producción, que usa Tailwind CSS v4 a través del registro de shadcn.
