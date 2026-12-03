<!-- Texto trasladado sin cambios desde la sección «Colour» del README original del Design System (archive/artifact-snapshot-2026-12-02/project/README.md). -->

# Colour


- The palette is neutral first: Tailwind `neutral` steps carry almost every surface and text colour. The only hue is blue, used for charts, the dark sidebar accent and chat bubbles.
- Use the semantic tokens, never the palette steps: `background`/`foreground` for the page, `card`, `popover`, `primary`, `secondary`, `muted`, `accent` and their `-foreground` partners, plus `border`, `input` and `ring`.
- Destructive is a soft treatment: `destructive-subtle` fill with `text-destructive` text, on buttons, badges and bubbles. Invalid controls get a `text-destructive` border and `focus-ring-destructive`.
- Charts use `chart-1` to `chart-5` (Radix blue 8–12). The sidebar has its own `sidebar-*` set. Overlays dim the page with `background-color` (black at 30%).
- Text contrast passes in both themes except for pairs the file itself sets, which are flagged in their token notes: the dark-mode primary and tinted bubbles, the dark `sidebar-primary`, and `muted-foreground` on `muted`.
