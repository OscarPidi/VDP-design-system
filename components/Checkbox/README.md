# Checkbox

A two-state check control, usually paired with a label and description inside a Field.

**In Figma:** [Checkbox page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=72-2723)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/checkbox.json
```

The file only spells out the `theme` and `button` registry items; `checkbox.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/checkbox` (the shadcn CLI default alias).

## Rules
- 16px box, 4px corners. Unchecked: `background` + `border`. Checked: `primary` fill with a 14px Lucide `check`. Focus: `ring` border + `focus-ring`.
- Invalid: `text-destructive` border + `focus-ring-destructive`. Disabled: `disabled` prop and `data-disabled` on the parent Field.
- Always label it through a Field (label + optional description).

## Component properties in the file

The kit says its properties match the code API. Variant axes are listed as the file names them; "Dir" = LTR/RTL and "Roudness"/"Roundness" = `rounded-full`.

- **[Checkbox](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1939-2183)** (9 variants) — Interaction: Default, Focus, Disabled, Invalid · Data state: Unchecked, Checked, Invalid-unchecked, Invalid-checked
- **[Checkbox](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1944-482)** (6 variants) — State: Default, Disabled, Invalid · Dir: LTR, RTL · toggles: Field description

## Examples in the file

- [Basic](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-11750) — Pair the checkbox with Field and FieldLabel for proper layout and labeling.
- [Description](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-11759) — Use FieldContent and FieldDescription for helper text.
- [Disabled](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-11779) — Use the disabled prop to prevent interaction and add the data-disabled attribute to the <Field> component for disabled styles.
- [Group](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-11780) — Use multiple fields to create a checkbox list.
- [Table](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-11781)
- [RTL](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-11828) — To enable RTL support in shadcn/ui, see the RTL configuration guide.
