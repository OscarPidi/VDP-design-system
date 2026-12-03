# Badge

A small pill label for status or metadata.

**In Figma:** [Badge page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=72-2718)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/badge.json
```

The file only spells out the `theme` and `button` registry items; `badge.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/badge` (the shadcn CLI default alias).

## Rules
- A pill: `radius-4xl`, padding `space-0.5` × `space-2`, `space-1` gap, `text-xs-medium`, 22px tall.
- Variants: `default` (primary), `secondary`, `destructive` (`destructive-subtle` + `text-destructive`), `outline` (`border` hairline), `ghost`.
- Optional left/right icon; a `<Spinner />` can sit inside for a pending status.

```tsx
import { Badge } from "@/components/ui/badge"
<Badge variant="secondary">Secondary</Badge>
```

## Component properties in the file

The kit says its properties match the code API. Variant axes are listed as the file names them; "Dir" = LTR/RTL and "Roudness"/"Roundness" = `rounded-full`.

- **[Badge](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1868-495)** (5 variants) — State: Default, Secondary, Destructive, Outline, Ghost · toggles: Left icon, Right icon

## Examples in the file

- [With Icon](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-8697) — You can render an icon inside the badge. Use data-icon="inline-start" to render the icon on the left and data-icon="inline-end" to render the icon on the right.
- [With Spinner](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-8701) — You can render a spinner inside the badge. Remember to add the data-icon="inline-start" or data-icon="inline-end" prop to the spinner.
- [Link](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-8703) — Use the asChild prop to render a link as a badge.
- [Custom Colors](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-8714) — You can customize the colors of a badge by adding custom classes such as bg-green-50 dark:bg-green-800 to the Badge component.
- [RTL](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-8729) — To enable RTL support in shadcn/ui, see the RTL configuration guide.
