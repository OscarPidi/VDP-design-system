# Cómo contribuir

## Flujo diario (el más sencillo)

1. **Diseña y previsualiza en Cowork (claude.ai).** Conecta tu carpeta `design-system` a una conversación de Cowork y pide los cambios («cambia el color primario a…», «crea un componente…»). Claude edita los archivos de esta carpeta y actualiza la vista del Design System en claude.ai para que veas el resultado. Repite hasta que te guste.
2. **Publica en GitHub desde Claude Code.** Abre Claude Code en la misma carpeta y escribe `/publicar-cambios <resumen>`. Crea la rama, regenera `css/tokens.css`, actualiza el `CHANGELOG.md`, hace el commit, sube la rama y abre el pull request.
3. **Revisión.** Un compañero revisa el pull request en GitHub y lo aprueba.
4. **Fusión.** En Claude Code: `/fusionar-cambios`.
5. **Tus compañeros se actualizan.** En Claude Code: `/actualizar` (o `git pull`).

Herramientas de apoyo (Node, sin dependencias):

- `node scripts/build-tokens-css.mjs` regenera `css/tokens.css` desde `tokens/tokens.json`; con `--check` solo comprueba que esté al día.
- `node scripts/build-artifact.mjs` arma en `.artifact-build/` (ignorado por git) los archivos con la estructura del Design System de claude.ai, para sincronizar la vista publicada.

## Flujo de trabajo

1. Crea una rama desde `main`: `feature/<tema>`, `fix/<tema>` o `docs/<tema>`.
2. Haz el cambio y anótalo en `CHANGELOG.md`, sección **[Sin publicar]**.
3. Abre un pull request hacia `main`, con una descripción del cambio y, si aplica, el enlace al nodo de Figma.
4. Otra persona del equipo lo revisa y aprueba antes de fusionar. No se hace push directo a `main`.

## Qué requiere aprobación explícita

- **Tokens** (`tokens/tokens.json`, `css/tokens.css`) y **foundations** (`foundations/`): requieren un PR aprobado y la referencia en Figma que justifique el valor.
- **Componentes nuevos:** primero un issue que documente la necesidad (caso de uso, por qué no sirve un componente existente, tokens que usaría). Solo después, un PR con su `README.md` y su `preview.html`.
- **Renombrar o eliminar** un token, componente o variante es un cambio mayor (MAJOR en `CHANGELOG.md`).

## Reglas al editar

- No inventes valores: todo color, tamaño, radio, sombra o tipo debe existir en `tokens/tokens.json`.
- No edites `artifact/` ni `archive/`.
- No edites `css/tokens.css` a mano: se genera con `node scripts/build-tokens-css.mjs` a partir de `tokens/tokens.json`.
- Mantén el formato de `tokens.json`: listas `{"tokens":[{"name","value","usage"}]}`, que es la forma que lee el artefacto de claude.ai. Una conversión a otro formato (p. ej. W3C/DTCG) se añade como archivo derivado, nunca como reemplazo.
- Cada componente conserva su carpeta `components/<Nombre>/` con `README.md` y `preview.html`.
- No subas credenciales, archivos `.env`, datos personales ni configuraciones locales (ver `.gitignore`).

## Comprobar las vistas previas

```bash
python3 -m http.server 8000
# abre http://localhost:8000/preview/
```

Revisa tus cambios en los temas claro y oscuro.
