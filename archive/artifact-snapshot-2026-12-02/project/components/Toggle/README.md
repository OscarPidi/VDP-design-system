# Toggle

A two-state button, alone or joined into a ToggleGroup.

**In Figma:** [Toggle & Toggle Group page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-2902)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/toggle.json
```

The file only spells out the `theme` and `button` registry items; `toggle.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/toggle` (the shadcn CLI default alias).

## Rules
- Same geometry as Button: sm 28px, default 32px, large 36px; padding `space-2.5`. Variants `outline` and `ghost`; On and hover share one look, a `muted` fill. Focus: `ring` border + `focus-ring`. Disabled: 50% opacity.
- In a ToggleGroup, positions Left / Middle / Right (or Top / Bottom vertically) square the inner corners; set `spacing` to separate them.

## Component properties in the file

The kit says its properties match the code API. Variant axes are listed as the file names them; "Dir" = LTR/RTL and "Roudness"/"Roundness" = `rounded-full`.

- **[Toggle](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1988-5238)** (96 variants) — Variant: Outline, Ghost · Size: sm, default, large · State: Off, On/Hover, Focus, Disabled · Position: Single, Left, Right, Middle · toggles: Left icon, Right icon
- **[ToggleIcon](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2276-19742)** (120 variants) — Variant: Outline, Ghost · Size: sm, default, large · State: Off, On/Hover, Focus, Disabled · Position: Single, Left, Right, Top, Bottom

## Examples in the file

- [Toggle](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1988-4003) — Outline Use variant="outline" for an outline style.
- [With Text](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1988-4022)
- [Size](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1988-4025)
- [Disabled](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1988-4028)
- [RTL](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1988-4077) — To enable RTL support in shadcn/ui, see the RTL configuration guide.
- [Toggle Group](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1997-1708) — Outline Use variant="outline" for an outline style.
- [Size](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1997-1743) — Use the size prop to change the size of the toggle group.
- [Spacing](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1997-2547) — Use spacing to add spacing between toggle group items.
- [Vertical](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1997-2612) — Use orientation="vertical" for vertical toggle groups.
- [Disabled](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1998-3182)
- [RTL](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1998-3207) — To enable RTL support in shadcn/ui, see the RTL configuration guide.
