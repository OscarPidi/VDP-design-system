# Vistas previas

| Archivo | Qué es |
|---|---|
| `index.html` | Visor local: muestra las 62 vistas previas de `../components/<Nombre>/preview.html` con tema claro u oscuro, filtro por nombre y grupo |
| `vdp-preview.js` | Comportamiento de las vistas previas (menús, selects, calendario, slider, diálogos, pestañas…). JavaScript de navegador sin dependencias: define `window.VDP.enhance(root)`, que conecta los elementos con atributo `data-vdp` |

`vdp-preview.js` es una copia de `components/bundle.js` del artefacto de claude.ai. Es una **recreación** del comportamiento a partir de Figma, no el código fuente del kit.

## Cómo verlas

```bash
# desde la raíz del repositorio
python3 -m http.server 8000
```

Abre `http://localhost:8000/preview/`. Como `file://` no funciona, hace falta un servidor.

Cada `preview.html` empieza con un marcador `<!-- @dsCard group="…" height=N -->`, que usa el artefacto de claude.ai para agruparlas y dimensionarlas. No lo quites.
