# RadioGroup

A set of options where exactly one can be selected.

**In Figma:** [Radio Group page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-1984)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/radio-group.json
```

The file only spells out the `theme` and `button` registry items; `radio-group.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/radio-group` (the shadcn CLI default alias).

## Rules
- 16px circle (`radius-full`). Checked: `primary` fill with an 8px `primary-foreground` dot.
- Invalid: `text-destructive` border + `focus-ring-destructive`. Use FieldSet for the group label; "Choice card" for bordered options.

## Component properties in the file

The kit says its properties match the code API. Variant axes are listed as the file names them; "Dir" = LTR/RTL and "Roudness"/"Roundness" = `rounded-full`.

- **[Radio](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2064-573)** (10 variants) — Interaction: Default, Focus, Disabled, Error, Error disabled · Data state: Unchecked, Invalid-unchecked, Checked, Invalid-checked
- **[RadioGroup](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2066-286)** (6 variants) — State: Default, Disabled, Invalid · Dir: LTR, RTL · toggles: Field description, Left Radio, Right Radio

## Examples in the file

- [Description](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2454-7240) — Radio group items with a description using the Field component.
- [Choice Card](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2454-7241) — Use FieldLabel to wrap the entire Field for a clickable card-style selection.
- [Fieldset](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2454-7242) — Use FieldSet and FieldLegend to group radio items with a label and description.
- [Disabled](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2454-7287) — Use the disabled prop on RadioGroupItem to disable individual items.
- [Invalid](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2454-7288) — Use aria-invalid on RadioGroupItem and data-invalid on Field to show validation errors.
- [RTL](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2454-7327) — To enable RTL support in shadcn/ui, see the RTL configuration guide.
