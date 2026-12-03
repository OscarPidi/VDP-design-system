# Separator

A horizontal or vertical divider.

**In Figma:** [Seperator page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-1987)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/separator.json
```

The file only spells out the `theme` and `button` registry items; `separator.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/separator` (the shadcn CLI default alias).

## Rules
- A 1px `border`-coloured line, horizontal or vertical.

## Component properties in the file

The kit says its properties match the code API. Variant axes are listed as the file names them; "Dir" = LTR/RTL and "Roudness"/"Roundness" = `rounded-full`.

- **[Seperator](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2056-1084)** (2 variants) — Direction: Vertical, Horizontal

## Examples in the file

- [Vertical](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-23265) — Use orientation="vertical" for a vertical separator.
- [Menu](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-23266) — Vertical separators between menu items with descriptions.
- [List](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-23267) — Horizontal separators between list items.
- [RTL](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-23268) — To enable RTL support in shadcn/ui, see the RTL configuration guide.
