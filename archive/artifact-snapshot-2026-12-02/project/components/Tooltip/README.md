# Tooltip

A short label shown on hover or focus, optionally with a keyboard shortcut.

**In Figma:** [Tooltip page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-2904)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/tooltip.json
```

The file only spells out the `theme` and `button` registry items; `tooltip.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/tooltip` (the shadcn CLI default alias).

## Rules
- `primary` surface with `primary-foreground` `text-sm-regular`, padding `space-2` × `space-3`, with an arrow. Placement top, bottom, left or right.
- Can show a Kbd at the start or end for a shortcut.

## Component properties in the file

The kit says its properties match the code API. Variant axes are listed as the file names them; "Dir" = LTR/RTL and "Roudness"/"Roundness" = `rounded-full`.

- **[Tooltip](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1987-1467)** (4 variants) — Placement: Top, Bottom, Left, Right · toggles: Left Kbd, Right Kbd

## Examples in the file

- [Side](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2467-24038) — Use the side prop to change the position of the tooltip.
- [With Keyboard Shortcut](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2467-24041)
- [Disabled Button](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2467-24050) — Show a tooltip on a disabled button by wrapping it with a span.
- [RTL](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2467-24051) — To enable RTL support in shadcn/ui, see the RTL configuration guide.
