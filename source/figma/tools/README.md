# Scripts de extracción (Node 22+)

Son los scripts que generaron el Design System a partir del `.fig`. Se conservan **tal cual** se ejecutaron, como registro del proceso. Contienen rutas absolutas del entorno donde se ejecutaron (`/home/claude/fig/...`): hay que ajustarlas para volver a usarlos. No tienen dependencias npm. Las pruebas usan Playwright.

| Script | Función |
|---|---|
| `decode.js` | Decodifica `canvas.fig` (formato kiwi; zstd/deflate) a JSON: `node decode.js canvas.fig doc.json` |
| `ana.js` | Carga `doc.json` y construye el árbol de nodos |
| `vars.js` | Resuelve variables de Figma (colecciones, modos, alias) |
| `desc.js` | Describe un nodo: medidas, rellenos, trazos, efectos y variables enlazadas |
| `comps.js`, `pages.js` | Generan `extract/comps.json` y `extract/pages.json` |
| `icons.js` | Exporta iconos Lucide a SVG desde la geometría del archivo |
| `mktokens.js` | Genera `tokens.json` a partir de las variables |
| `meta.js`, `rules.js` | Resúmenes y reglas de cada componente (texto redactado a partir del archivo) |
| `mkdocs.js` | Genera `components/<Nombre>/README.md` |
| `mkpreviews.js`, `mkpreviews2.js` | Generan `components/<Nombre>/preview.html` |
| `behaviors2.js` | Segunda tanda de comportamientos, ya incorporada en `preview/vdp-preview.js` |
| `tcss.js` | Compila un `tokens.css` de prueba para las pruebas |
| `tests/itest.js`, `tests/itest2.js` | Pruebas de interacción de las vistas previas (Playwright) |
| `tests/shot.js` | Capturas de las vistas previas en tema claro y oscuro (Playwright) |

`doc.json` (unos 243 MB) no se guarda en el repositorio: se regenera con `decode.js` a partir del `.fig`.
