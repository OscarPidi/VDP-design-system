# Input

A single-line text input.

**In Figma:** [Input page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-1977)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/input.json
```

The file only spells out the `theme` and `button` registry items; `input.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/input` (the shadcn CLI default alias).

## Rules
- 32px tall (`control-default`), `radius-lg`, `background` fill, `border` hairline, padding `space-1` × `space-2.5`, `text-sm-regular`; placeholder in `muted-foreground`.
- States: focus turns the border `ring` with `shadow-xs` (no 3px ring on inputs); invalid (`aria-invalid`) turns the border `text-destructive` with `shadow-xs`; disabled is 50% opacity on an `input` fill at 50%.
- Wrap in a Field with a FieldLabel and FieldDescription. Labels are `text-sm-medium`; descriptions `text-sm-regular` in `muted-foreground`. FieldLabel can carry an asterisk, a Badge or an action link.
- For icons, text or buttons inside the box use InputGroup, not padding hacks. "Rounded" = `rounded-full`.

## Component properties in the file

The kit says its properties match the code API. Variant axes are listed as the file names them; "Dir" = LTR/RTL and "Roudness"/"Roundness" = `rounded-full`.

- **[Input](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1928-3990)** (32 variants) — State: Default, Destructive, Disabled, Focus/Active · Text: Placeholder, Active · Dir: LTR, RTL · Roudness: Default, Rounded · toggles: Input group addon, Input group control, Right icon, Placeholder, Left icon
- **[FieldLabel](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1928-3999)** (6 variants) — State: Default, Destructive, Disabled · Dir: LTR, RTL · toggles: Asterisk, Badge, Action
- **[FieldDescription](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1930-445)** (2 variants) — Alignment: Left, Right

## Examples in the file

- [Basic](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-17671) — Set the orientation prop to change the button group layout.
- [Field](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-17683) — Use Field, FieldLabel, and FieldDescription to create an input with a label and description.
- [Field Group](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-17684) — Use FieldGroup to show multiple Field blocks and to build forms.
- [Disabled](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-17704) — Use the disabled prop to disable the input. To style the disabled state, add the data-disabled attribute to the Field component.
- [Invalid](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-17724) — Use the aria-invalid prop to mark the input as invalid. To style the invalid state, add the data-invalid attribute to the Field component.
- [File](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-17735) — Use the type="file" prop to create a file input.
- [Inline](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-17743) — Use Field with orientation="horizontal" to create an inline input. Pair with Button to create a search input with a button.
- [Grid](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-17744) — Use a grid layout to place multiple inputs side by side.
- [Required](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-17755) — Use the required attribute to indicate required inputs.
- [Badge](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-17763) — Use Badge in the label to highlight a recommended field.
- [Input Group](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-17832) — To add icons, text, or buttons inside an input, use the InputGroup component. See the Input Group component for more examples.
- [Button Group](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-17841) — To add buttons to an input, use the ButtonGroup component. See the Button Group component for more examples.
- [Form](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-17842) — A full form example with multiple inputs, a select, and a button.
- [RTL](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-17856) — To enable RTL support in shadcn/ui, see the RTL configuration guide.
