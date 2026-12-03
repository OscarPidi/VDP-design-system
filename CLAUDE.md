# CLAUDE.md — Reglas permanentes para Claude Code

Este repositorio es el Design System **VDP System**. Estas reglas se aplican a todos los diseñadores que lo usan con Claude Code y a cualquier tarea en este repositorio: diseñar pantallas, escribir componentes, responder preguntas o editar documentación.

## Reglas obligatorias

1. **Consulta los design tokens oficiales antes de crear cualquier estilo.** La única fuente es `tokens/tokens.json` (en CSS: `css/tokens.css`). Usa los nombres semánticos (`background`, `foreground`, `primary`, `muted`, `border`, `ring`…) y nunca los pasos de paleta (`neutral-*`, `radix-*`) directamente.
2. **Reutiliza los componentes existentes siempre que sea posible.** Antes de construir algo, busca en `components/README.md`. Un modal es Dialog (o AlertDialog si pide una decisión); un formulario es Field + Input, Textarea, Select, Checkbox, RadioGroup o Switch; un chat es MessageScroller con turnos Message, cada uno con Bubble, más Attachment, Marker y Trace.
3. **No inventes colores, tipografías, tamaños ni variantes.** Si un valor no está en `tokens/tokens.json` o una variante no aparece en «Component properties in the file» del README del componente, no existe. No uses hex, px ni pesos sueltos.
4. **Respeta los nombres y convenciones del sistema.** Componentes en PascalCase tal como aparecen en `components/` (p. ej. `ContextMenu`, `InputOTP`, `Separator`); tokens con sus nombres exactos (`space-2.5`, `radius-lg`, `text-sm-medium`, `control-default`). Los enlaces a Figma conservan los nombres originales del archivo («Contex Menu», «Seperator», «Input OPT», «Roudness»): no los «corrijas».
5. **No modifiques foundations ni tokens oficiales sin autorización.** `tokens/`, `css/tokens.css` y `foundations/` solo cambian mediante un pull request aprobado (ver `CONTRIBUTING.md`). Si una tarea parece requerirlo, detente y pregunta.
6. **Si falta un componente, documenta la necesidad antes de crearlo.** Abre un issue (o una propuesta en el PR) con: el caso de uso, por qué no sirve un componente existente y qué tokens usaría. No crees componentes nuevos sin esa aprobación.
7. **Prioriza la consistencia visual y la reutilización** por encima de soluciones a medida.
8. **Consulta la documentación antes de implementar cualquier componente:** lee `components/<Nombre>/README.md` completo (reglas, propiedades, ejemplos) y las foundations relacionadas.

## Cómo responder «¿cómo construyo…?»

Sigue `guidelines/building-ui.md`. En resumen:

1. Lee el README de cada componente que vayas a usar.
2. Responde con los imports, el JSX, una frase de contexto y **el enlace a Figma** de cada componente.
3. Usa las props y partes de este kit, **no shadcn/ui genérico**: esta librería difiere a propósito (p. ej. botón por defecto de 32 px, destructive con fondo suave, Tabs con `variant="line"`).
4. Si la documentación no cubre algo, dilo explícitamente en lugar de rellenarlo con shadcn genérico.

## Qué archivos son la fuente oficial

| Información | Fuente oficial |
|---|---|
| Valores de tokens | `tokens/tokens.json` |
| Variables CSS | `css/tokens.css` (derivado de `tokens.json`) |
| Reglas visuales | `foundations/*.md` |
| Reglas, propiedades y ejemplos de cada componente | `components/<Nombre>/README.md` |
| Iconos | `assets/icons/lucide/` (Lucide, trazo 2 px, `currentColor`) |
| Diseño original | El archivo de Figma (enlaces en cada README) |

Detalle completo en `SOURCES.md`.

## Al terminar un cambio

- Si cambiaste `tokens/tokens.json`, regenera `css/tokens.css` con `node scripts/build-tokens-css.mjs`.
- Anota el cambio en `CHANGELOG.md`, en «[Sin publicar]».
- Para subirlo a GitHub usa `/publicar-cambios`: nunca hagas push directo a `main`.

## Límites

- `preview/` y `css/components.css` son **recreaciones** para ver los componentes, no el código fuente del kit. No los copies como implementación de producción.
- Solo los registros `theme` y `button` están confirmados; los demás nombres de instalación son un patrón sin verificar.
- No edites `artifact/` ni `archive/`: son espejo y copia histórica.
- No añadas React, TypeScript ni dependencias al repositorio sin una necesidad aprobada.
- No guardes credenciales, tokens de acceso ni datos personales en el repositorio.
