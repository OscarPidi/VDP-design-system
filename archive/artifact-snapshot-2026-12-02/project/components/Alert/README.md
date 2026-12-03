# Alert

An inline callout for a status message, with an optional icon, description and action button.

**In Figma:** [Alert page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=72-2633)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/alert.json
```

The file only spells out the `theme` and `button` registry items; `alert.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/alert` (the shadcn CLI default alias).

## Rules
- `card` surface, `border` hairline, `radius-lg`, padding `space-2` × `space-2.5`, `space-2` gap; a 16px Lucide icon sits beside AlertTitle.
- Variants: `default` and `destructive` (destructive text colour). An optional action button sits at the end.

## Component properties in the file

The kit says its properties match the code API. Variant axes are listed as the file names them; "Dir" = LTR/RTL and "Roudness"/"Roundness" = `rounded-full`.

- **[Alert](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1774-1994)** (4 variants) — State: Default, Destructive · Dir: LTR, RTL · toggles: Button, Alert description, Icon

## Examples in the file

- [Alert](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1759-1941) — Displays a callout for user attention. View in Shadcn
- [Basic](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2459-7693) — A basic alert with an icon, title and description.
- [Destructive](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2459-7697) — Use variant="destructive" to create a destructive alert.
- [Action](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2459-7699) — Use AlertAction to add a button or other action element to the alert.
- [Custom Colors](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2459-7703) — You can customize the alert colors by adding custom classes such as bg-amber-50 dark:bg-amber-950 to the Alert component.
- [RTL](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2459-7707) — To enable RTL support in shadcn/ui, see the RTL configuration guide.
