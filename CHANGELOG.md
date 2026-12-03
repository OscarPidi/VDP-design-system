# Changelog

Todos los cambios relevantes del Design System se registran aquí.
Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/); versiones según [SemVer](https://semver.org/lang/es/):

- **MAJOR:** se elimina o renombra un token, un componente o una variante.
- **MINOR:** se añade un token, un componente, una variante o una foundation.
- **PATCH:** correcciones de documentación, vistas previas o valores que no coincidían con Figma.

## [Sin publicar]

### Añadido
- `scripts/build-tokens-css.mjs`: genera `css/tokens.css` desde `tokens/tokens.json` (resultado idéntico al del artefacto de claude.ai); `--check` para verificar.
- `scripts/build-artifact.mjs`: arma los archivos del Design System de claude.ai a partir del repositorio, para mantener sincronizada la vista publicada.
- Comandos de Claude Code: `/publicar-cambios`, `/fusionar-cambios` y `/actualizar`.
- Plantilla de pull request en `.github/pull_request_template.md`.
- Flujo de trabajo diario en `CONTRIBUTING.md`.

## [1.0.0] — 2026-12-02

### Añadido
- Estructura inicial del repositorio: `tokens/`, `css/`, `foundations/`, `guidelines/`, `components/`, `assets/`, `preview/`, `artifact/`, `source/figma/`, `archive/`.
- `README.md`, `CLAUDE.md`, `SOURCES.md`, `CONTRIBUTING.md` y este `CHANGELOG.md`.
- Design tokens desde Figma: 55 colores con temas claro y oscuro, 2 familias y 41 estilos de texto, 32 espaciados, 10 radios, 11 sombras, 4 alturas de control y 2 grosores.
- Documentación de 62 componentes con propiedades, ejemplos y enlaces a Figma.
- Vistas previas interactivas de los 62 componentes y visor local en `preview/index.html`.
- 53 iconos Lucide usados por los componentes (y 11 iconos adicionales usados solo en las vistas previas).
- Archivo `.fig` original, datos extraídos y scripts de extracción en `source/figma/`.
- Instantánea íntegra del sistema publicado en claude.ai en `archive/artifact-snapshot-2026-12-02/`.

### Cambiado
- La guía de marca (`README.md` del artefacto) se dividió, sin cambiar el texto, en `foundations/` y `guidelines/`.
