<!-- Texto trasladado sin cambios desde la sección «Depth and states» del README original del Design System (archive/artifact-snapshot-2026-12-02/project/README.md). -->

# Depth and states


- Mostly flat: surfaces separate with hairlines, not shadows. Shadows are kept for floating layers (`shadow-lg` on toasts, popovers and menus), `shadow-sm` on the active tab and `shadow-xs` on the native select.
- Hover: filled buttons drop to 80% opacity; outline and ghost controls, toggles and outline items fill with `muted`; menu items fill with `accent`.
- Focus: the border turns `ring` plus `focus-ring` (a 3px ring at 50% neutral) on buttons, toggles, tabs and checks. Inputs, textareas and selects focus with a `ring` border and `shadow-xs` only. Invalid: a `text-destructive` border (`focus-ring-destructive` on checks and textareas). Disabled: 50% opacity.
- Dialog, AlertDialog and Sheet footers are a muted band (`muted` at 50%) with a top hairline. Card footers use solid `muted`.
- Every component has an LTR and an RTL variant. Use logical properties (start/end) so layouts mirror.
