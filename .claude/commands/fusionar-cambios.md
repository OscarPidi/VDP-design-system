---
description: Fusiona en main un pull request ya aprobado y deja main actualizado
argument-hint: [número del pull request, opcional]
---

Fusiona el pull request aprobado $ARGUMENTS (si no indico número, usa el de la rama actual).

1. Ejecuta `gh pr view` y comprueba que tiene al menos una aprobación y que no tiene conflictos. Si no la tiene, dilo y detente.
2. Fusiónalo con `gh pr merge --squash --delete-branch`.
3. Cambia a `main` y ejecuta `git pull`.
4. Confírmame qué se fusionó y el último commit de `main`.
