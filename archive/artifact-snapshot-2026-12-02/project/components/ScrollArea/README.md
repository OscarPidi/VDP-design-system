# ScrollArea

A scroll container with styled scrollbars.

**In Figma:** [Scroll-area page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-1985)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/scroll-area.json
```

The file only spells out the `theme` and `button` registry items; `scroll-area.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/scroll-area` (the shadcn CLI default alias).

## Component properties in the file

The kit says its properties match the code API. Variant axes are listed as the file names them; "Dir" = LTR/RTL and "Roudness"/"Roundness" = `rounded-full`.

- **[Scrollbar](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2070-219)** (3 variants) — Orientation: Vertical, Horizontal, Orientation3

## Examples in the file

- [Horizontal](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-23040) — Use ScrollBar with orientation="horizontal" for horizontal scrolling.
- [RTL](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-23041) — To enable RTL support in shadcn/ui, see the RTL configuration guide.
