# VDP System — Design System

Design System del equipo, construido a partir del kit de Figma **VDP System**, una reconstrucción de shadcn/ui organizada según su API real de componentes. Reúne en un solo repositorio los design tokens, las foundations, la documentación de los 62 componentes, sus vistas previas interactivas y el material de origen de Figma.

- **Figma (fuente de diseño):** [VDP System](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=0-1)
- **Vista publicada en claude.ai:** el artefacto «VDP System» (Design System), que se mantiene sincronizado con este repositorio.

## Propósito

1. Ser la **fuente única** de tokens, reglas visuales y componentes para todo el equipo.
2. Que Claude Code, usado por cada diseñador con su propia cuenta, responda y construya **con los componentes y tokens de este sistema**, no con shadcn/ui genérico ni con valores inventados (ver [`CLAUDE.md`](CLAUDE.md)).
3. Conservar la trazabilidad con Figma: cada componente enlaza a su página, a sus conjuntos de variantes y a cada ejemplo del archivo.

## Estructura

```
.
├── README.md            Este documento
├── CLAUDE.md            Reglas permanentes para Claude Code
├── SOURCES.md           Qué archivo es la fuente oficial de cada tipo de información
├── CONTRIBUTING.md      Cómo proponer y revisar cambios
├── CHANGELOG.md         Historial de versiones
│
├── tokens/              Design tokens oficiales (JSON) + documentación
├── css/                 Variables CSS de los tokens y estilos de componentes
├── foundations/         Color, tipografía, espaciado/forma, profundidad y estados, iconografía, contenido
├── guidelines/          Cómo construir UI con el sistema; qué no se importó de Figma
├── components/          62 componentes: README.md (reglas, propiedades, ejemplos) + preview.html
├── assets/icons/        Iconos Lucide en SVG
├── preview/             Comportamiento de las vistas previas + visor local
├── artifact/            Espejo de los archivos que genera el artefacto de claude.ai
├── source/figma/        Archivo .fig original, datos extraídos y scripts de extracción
├── scripts/             Generar css/tokens.css y sincronizar con claude.ai (Node, sin dependencias)
├── .claude/commands/    Comandos de Claude Code: /publicar-cambios, /fusionar-cambios, /actualizar
├── .github/             Plantilla de pull request
└── archive/             Instantánea completa del sistema tal como estaba publicado (2026-12-02)
```

Detalle de cada carpeta:

| Carpeta | Contenido | Formato |
|---|---|---|
| `tokens/` | `tokens.json`: 55 colores (light/dark), 2 familias y 41 estilos de texto, 32 espaciados, 10 radios, 11 sombras, 4 alturas de control, 2 grosores | JSON |
| `css/` | `tokens.css` (todas las variables `--*`, clases de texto y temas) y `components.css` (estilos de las vistas previas) | CSS |
| `foundations/` | Reglas de uso de cada foundation, con nombres de token | Markdown |
| `guidelines/` | `building-ui.md` (cómo responder «¿cómo construyo…?», instalación) y `not-synced.md` | Markdown |
| `components/` | `README.md` índice + una carpeta por componente | Markdown + HTML |
| `assets/icons/lucide/` | 53 iconos usados por los componentes (mismo contenido que los publicados) | SVG |
| `assets/icons/preview-only/` | 11 iconos que solo aparecen incrustados en las vistas previas | SVG |
| `preview/` | `vdp-preview.js` (JS sin dependencias) e `index.html` (visor) | JS + HTML |
| `artifact/` | `design-system.json`, `manifest.json`, `api/` y la sección generada del README | JSON + Markdown |
| `source/figma/` | `VDP _ System.fig` (Git LFS), `extract/` y `tools/` | .fig, JSON, Node |
| `archive/` | Copia íntegra y sin modificar de los 136 archivos publicados + los 53 iconos | Varios |

## Cómo usarlo

### Para diseñar o construir UI

1. Lee [`CLAUDE.md`](CLAUDE.md): son las reglas que siguen todos, personas y Claude Code.
2. Busca el componente en [`components/README.md`](components/README.md) y lee su `components/<Nombre>/README.md` antes de usarlo.
3. Toma colores, tipografía, espacios, radios y sombras **solo** de [`tokens/tokens.json`](tokens/tokens.json) (o de sus variables en `css/tokens.css`).
4. Consulta las foundations en [`foundations/`](foundations/) para las reglas de uso.

### Con Claude Code

Abre Claude Code en la raíz del repositorio: lee `CLAUDE.md` automáticamente. Ejemplos de peticiones:

- «¿Cómo construyo un modal de confirmación?»
- «Arma un formulario de registro con validación.»
- «Diseña un layout de chat con mensajes y adjuntos.»

### Para hacer cambios

Diseña y previsualiza en Cowork (claude.ai), con esta carpeta conectada, y publica desde Claude Code con `/publicar-cambios`. El flujo completo está en [`CONTRIBUTING.md`](CONTRIBUTING.md).

### En código

El sistema replica el kit, que se instala con el CLI de shadcn (React 18/19 + Tailwind CSS v4):

```bash
# 1. Tokens primero (escribe globals.css con los temas claro y oscuro)
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/theme.json
# 2. Después, componente a componente
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/button.json
```

Solo `theme` y `button` están confirmados por el archivo de Figma; los demás nombres de registro siguen el mismo patrón pero **no están verificados** (ver [`guidelines/not-synced.md`](guidelines/not-synced.md)).

### Ver las vistas previas

Las vistas previas necesitan un servidor local (los navegadores bloquean la carga como `file://`):

```bash
# desde la raíz del repositorio
python3 -m http.server 8000
# o: npx serve .
```

Abre `http://localhost:8000/preview/` para ver los 62 componentes en tema claro u oscuro, con filtro por nombre y grupo.

## Fuentes oficiales

Ver [`SOURCES.md`](SOURCES.md). En resumen: los tokens viven en `tokens/tokens.json`; las reglas visuales, en `foundations/`; las reglas de cada componente, en `components/<Nombre>/README.md`; los valores de diseño originales, en Figma.

## Qué es exacto y qué es una recreación

- **Exacto, de Figma:** valores de tokens, nombres de componentes, variantes, propiedades, notas de los ejemplos, enlaces a nodos y los iconos Lucide.
- **Redactado o recreado:** resúmenes y reglas de los README de componentes (escritos a partir de los valores del archivo), notas de uso de los tokens, avisos de contraste, las vistas previas y su comportamiento (`preview/`). **No es el código fuente del kit.**

## Licencia y origen

El kit «VDP System» de Figma es obra de su autora (Sitsiilia; registro de componentes en `github.com/Sitsiilia/shadcn-figma`). Este repositorio es privado y de uso interno. Revisa los términos del kit antes de redistribuir el archivo `.fig` o su contenido fuera del equipo.
