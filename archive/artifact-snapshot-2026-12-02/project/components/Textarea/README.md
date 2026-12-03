# Textarea

A multi-line text input.

**In Figma:** [Textarea page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-2900)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/textarea.json
```

The file only spells out the `theme` and `button` registry items; `textarea.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/textarea` (the shadcn CLI default alias).

## Rules
- Same surface as Input (`radius-lg`, `border`, `background`), padding `space-2` × `space-2.5`, 64px minimum height, with a resize grip at 50% opacity.
- Invalid: `text-destructive` border plus `focus-ring-destructive`.

## Component properties in the file

The kit says its properties match the code API. Variant axes are listed as the file names them; "Dir" = LTR/RTL and "Roudness"/"Roundness" = `rounded-full`.

- **[Textarea](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1984-1854)** (8 variants) — State: Default, Focus, Destructive, Disabled · Dir: LTR, RTL

## Examples in the file

- [Field](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2467-23927) — Use Field, FieldLabel, and FieldDescription to create a textarea with a label and description.
- [Disabled](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2467-23936) — Use the disabled prop to disable the textarea. To style the disabled state, add the data-disabled attribute to the Field component.
- [Invalid](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2467-23945) — Use the aria-invalid prop to mark the input as invalid. To style the invalid state, add the data-invalid attribute to the Field component.
- [Button](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2467-23950) — Pair with Button to create a textarea with a submit button.
- [RTL](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2467-23959) — To enable RTL support in shadcn/ui, see the RTL configuration guide.
