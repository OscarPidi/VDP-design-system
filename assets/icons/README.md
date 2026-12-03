# Iconos

## `lucide/` — 53 iconos oficiales

Los 53 iconos Lucide que usan los componentes de VDP System, exportados desde la página Lucide del archivo de Figma: 24×24 y trazo de 2 px convertido en relleno. Son idénticos byte a byte a los publicados en el artefacto de claude.ai (grupo de assets «Icons»). En `lucide/README.md` está la nota de uso original.

- Cada icono es de una sola tinta en `currentColor`: insértalo inline, o usa `lucide-react` con el mismo nombre, y toma el color del token de texto donde va (`foreground` por defecto, `muted-foreground` para iconos secundarios). Como `<img>` se ven negros.
- Tamaños: 16 px dentro de los controles por defecto y 12 px en botones xs/sm y en badges (`size-3` a `size-6`).

## `preview-only/` — 11 iconos adicionales

`chevron-left`, `copy`, `folder`, `inbox`, `mail`, `ellipsis-vertical`, `arrow-up-down`, `upload`, `send`, `circle-alert` y `sparkles`. Se exportaron del mismo archivo de Figma y aparecen incrustados en algunas vistas previas, pero **no** forman parte del grupo oficial de iconos del artefacto. Añadirlos a `lucide/` requiere un PR.

## Otras librerías del archivo de Figma

El archivo también incluye las librerías completas de Lucide, Tabler, HugeIcons, Phosphor y Remix (unos 14.000 iconos), que no se exportaron. Enlaces en `../../foundations/iconography.md`.
