## Qué cambia

<!-- Resumen en una o dos frases -->

## Tipo

- [ ] Token o foundation (requiere aprobación explícita)
- [ ] Componente nuevo (enlaza el issue que documenta la necesidad)
- [ ] Ajuste de componente existente
- [ ] Documentación

## Comprobaciones

- [ ] Enlace al nodo de Figma: 
- [ ] Los valores existen en `tokens/tokens.json` (no hay colores, tamaños ni tipos inventados)
- [ ] `node scripts/build-tokens-css.mjs --check` pasa
- [ ] Revisado en tema claro y oscuro (vista de claude.ai o `preview/`)
- [ ] Contraste de texto de al menos 4.5:1 donde cambió un color
- [ ] `CHANGELOG.md` actualizado en «[Sin publicar]»
