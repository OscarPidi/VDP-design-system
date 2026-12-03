# Field

Composes a label, a control, a description and an error into one accessible form field.

**In Figma:** [Field page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1188-4205)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/field.json
```

The file only spells out the `theme` and `button` registry items; `field.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/field` (the shadcn CLI default alias).

## Rules
- A Field stacks FieldLabel, the control, FieldDescription and FieldError. Use FieldSet/FieldLegend for groups and FieldGroup to stack fields.
- For disabled fields add `data-disabled` on the Field as well as `disabled` on the control.
- "Choice card" = a Field wrapped around a checkbox, radio or switch that renders as a bordered selectable card.

## Examples in the file

- [Input](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-17089)
- [Textarea](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-17098)
- [Select](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-17173)
- [Slider](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-17182)
- [Fieldset](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-17183)
- [Checkbox](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-17192)
- [Radio](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-17193)
- [Switch](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-17202)
- [Choice card](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-17203) — Wrap Field components inside FieldLabel to create selectable field groups. This works with RadioItem, Checkbox and Switch components.
- [Field Group](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-17204) — Stack Field components with FieldGroup. Add FieldSeparator to divide them.
- [RTL](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-17205) — To enable RTL support in shadcn/ui, see the RTL configuration guide.
- [Responsive Layout](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-17206)
