# Kbd

Shows a key or key combination.

**In Figma:** [Kbd page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1196-1097)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/kbd.json
```

The file only spells out the `theme` and `button` registry items; `kbd.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/kbd` (the shadcn CLI default alias).

## Rules
- 20px tall (min 20px wide), `muted` fill, `radius-sm`, padding `space-1`, `text-xs-regular` in `muted-foreground`. Combine with KbdGroup, and place inside Button, Tooltip or InputGroup.

## Component properties in the file

The kit says its properties match the code API. Variant axes are listed as the file names them; "Dir" = LTR/RTL and "Roudness"/"Roundness" = `rounded-full`.

- **[Kbd](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1986-1863)** — single component

## Examples in the file

- [Group](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-21049) — Use the KbdGroup component to group keyboard keys together.
- [Button](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-21052) — Use the Kbd component inside a Button component to display a keyboard key inside a button.
- [Tooltip](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-21057) — You can use the Kbd component inside a Tooltip component to display a tooltip with a keyboard key.
- [Input Group](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-21115) — You can use the Kbd component inside a InputGroupAddon component to display a keyboard key inside an input group.
- [RTL](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-21116) — To enable RTL support in shadcn/ui, see the RTL configuration guide.
