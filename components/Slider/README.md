# Slider

Picks a value or range by dragging a thumb along a track.

**In Figma:** [Slider page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-2895)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/slider.json
```

The file only spells out the `theme` and `button` registry items; `slider.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/slider` (the shadcn CLI default alias).

## Component properties in the file

The kit says its properties match the code API. Variant axes are listed as the file names them; "Dir" = LTR/RTL and "Roudness"/"Roundness" = `rounded-full`.

- **[SliderThumb](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2013-282)** (2 variants) — State: Default, Hover/Focus
- **[SliderTrack](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2015-429)** (2 variants) — Orientation: Horizontal, Vertical
- **[SliderRange](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2015-434)** (2 variants) — Orientation: Horizontal, Vertical

## Examples in the file

- [Range](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-23327) — Use an array with two values for a range slider.
- [Multiple Thumbs](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-23328) — Use an array with multiple values for multiple thumbs.
- [Vertical](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-23329) — Use orientation="vertical" for a vertical slider.
- [Controlled](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-23330)
- [Disabled](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-23331) — Use the disabled prop to disable the slider.
- [RTL](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-23332) — To enable RTL support in shadcn/ui, see the RTL configuration guide.
