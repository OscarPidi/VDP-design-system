# Cómo contribuir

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
- No edites `css/tokens.css` a mano: se deriva de `tokens/tokens.json`.
- Mantén el formato de `tokens.json`: listas `{"tokens":[{"name","value","usage"}]}`, que es la forma que lee el artefacto de claude.ai. Una conversión a otro formato (p. ej. W3C/DTCG) se añade como archivo derivado, nunca como reemplazo.
- Cada componente conserva su carpeta `components/<Nombre>/` con `README.md` y `preview.html`.
- No subas credenciales, archivos `.env`, datos personales ni configuraciones locales (ver `.gitignore`).

## Comprobar las vistas previas

```bash
python3 -m http.server 8000
# abre http://localhost:8000/preview/
```

Revisa tus cambios en los temas claro y oscuro.
