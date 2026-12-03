# Espejo del artefacto de claude.ai

Copia exacta de los archivos que pertenecen al artefacto «VDP System» (tipo Design System) en claude.ai, a fecha 2026-12-02. **No editar a mano.**

| Archivo | Qué es | Quién lo escribe |
|---|---|---|
| `design-system.json` | Índice del artefacto: título, namespace `VDP`, grupos de assets (con identificadores `blob` válidos solo en claude.ai) y último cambio | El artefacto y Claude |
| `manifest.json` | Catálogo de componentes (nombre, grupo, resumen) y librerías | Generado por la página |
| `api/tokens.md`, `api/components/*.md`, `api/assets/Icons.md` | Fichas de consulta | Generado por la página |
| `README.generated.md` | Sección «Consuming this system / Index» que la página añade al final del README del artefacto | Generado por la página |

En el artefacto, los archivos de este repositorio corresponden a estas rutas: `tokens/tokens.json` → `project/tokens.json`; `css/tokens.css` → `project/tokens.css`; `css/components.css` → `project/components/bundle.css`; `preview/vdp-preview.js` → `project/components/bundle.js`; `components/` → `project/components/`; `assets/icons/lucide/` → assets «Icons». La guía de marca (`project/README.md`) se dividió en `foundations/`, `guidelines/` y `components/README.md`.

En `api/components/*.md` solo hay ficha de `Button`, porque la página las genera bajo demanda.
