---
description: Sube a GitHub los cambios de diseño ya aprobados, en una rama y con un pull request
argument-hint: [resumen corto del cambio]
---

Publica en GitHub los cambios de este repositorio. Resumen del cambio: $ARGUMENTS

Sigue estos pasos y detente si alguno falla:

1. Ejecuta `git status`. Si no hay cambios, dilo y termina.
2. Ejecuta `node scripts/build-tokens-css.mjs --check`. Si falla, ejecuta `node scripts/build-tokens-css.mjs` para regenerar `css/tokens.css`.
3. Revisa que `CHANGELOG.md` tenga los cambios anotados en «[Sin publicar]». Si faltan, añádelos a partir del diff (Añadido / Cambiado / Corregido) y muéstrame el texto.
4. Si estás en `main`, crea una rama con un nombre corto según el cambio: `feature/<tema>`, `fix/<tema>` o `docs/<tema>`.
5. Muéstrame la lista de archivos cambiados y el mensaje de commit propuesto. Espera mi confirmación.
6. Haz el commit, sube la rama (`git push -u origin <rama>`) y abre un pull request hacia `main` con `gh pr create`. El título es el resumen y la descripción incluye el detalle del CHANGELOG.
7. Dame el enlace del pull request.

No hagas push directo a `main`, no fusiones el pull request y no cambies la visibilidad del repositorio.
