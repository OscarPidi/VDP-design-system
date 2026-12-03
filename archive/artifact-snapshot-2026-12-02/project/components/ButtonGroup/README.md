# ButtonGroup

Joins related buttons, inputs or selects into one segmented control.

**In Figma:** [Button Group page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1185-1979)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/button-group.json
```

The file only spells out the `theme` and `button` registry items; `button-group.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/button-group` (the shadcn CLI default alias).

## Rules
- Children take `Position` Left / Middle / Right (or Top / Bottom vertical): only the outer corners round; inner edges stay square and share one `border` hairline.
- Variants available in a group: outline, secondary, ghost. Sizes sm, default, large (28/32/36px).
- Nest ButtonGroups to get spaced clusters; put Input, InputGroup, Select or DropdownMenu triggers inside a group to fuse them with buttons.

## Component properties in the file

The kit says its properties match the code API. Variant axes are listed as the file names them; "Dir" = LTR/RTL and "Roudness"/"Roundness" = `rounded-full`.

- **[ButtonGroupButton](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1882-4083)** (144 variants) — Variant: Outline, Secondary, Ghost · Size: sm, default, large · State: Default, Hover, Focus, Disabled · Position: Left, Middle, Single, Right · Roundness: Default, Rounded · toggles: Left icon, Right icon
- **[ButtonGroupIconButton](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2201-6503)** (168 variants) — Variant: Outline, Secondary, Ghost · Size: sm, default, large · State: Default, Hover, Focus, Disabled · Position: Single, Left, Right, Top, Bottom · Roundness: Default, Rounded

## Examples in the file

- [Orientation](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-10000) — Set the orientation prop to change the button group layout.
- [Size](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-10001) — Control the size of buttons using the size prop on individual buttons.
- [Nested](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-10193) — Nest <ButtonGroup> components to create button groups with spacing.
- [Separator](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-10202) — The ButtonGroupSeparator component visually divides buttons within a group. Buttons with variant outline do not need a separator since they have a border. For other variants, a separator is recommended to improve the visual hierarchy.
- [Split](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-10207) — Create a split button group by adding two buttons separated by a ButtonGroupSeparator.
- [Input](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-10213) — Wrap an Input component with buttons.
- [Input Group](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-10354) — Wrap an InputGroup component to create complex input layouts.
- [Dropdown Menu](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-10355) — Create a split button group with a DropdownMenu component.
- [Select](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-10356) — Pair with a Select component.
- [Popover](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-10357) — Use with a Popover component.
- [RTL](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-10358) — To enable RTL support in shadcn/ui, see the RTL configuration guide.
