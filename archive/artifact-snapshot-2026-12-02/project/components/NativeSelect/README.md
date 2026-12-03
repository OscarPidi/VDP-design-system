# NativeSelect

A styled native select element.

**In Figma:** [Native Select page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1254-65)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/native-select.json
```

The file only spells out the `theme` and `button` registry items; `native-select.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/native-select` (the shadcn CLI default alias).

## Rules
- 36px tall, `radius-md`, `border`, `shadow-xs`, padding `space-2` × `space-2.5`, Lucide `chevron-down`. Invalid: `text-destructive` border. Supports option groups.

## Component properties in the file

The kit says its properties match the code API. Variant axes are listed as the file names them; "Dir" = LTR/RTL and "Roudness"/"Roundness" = `rounded-full`.

- **[NativeSelectLabel](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2171-3408)** (2 variants) — Text alignment: Left, Right
- **[NativeSelectOption](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2172-728)** (2 variants) — Text alignment: Left, Right · toggles: Icon
- **[NativeSelect](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2172-937)** (8 variants) — State: Default, Focus, Disabled, Destructive · Dir: LTR, RTL

## Examples in the file

- [Groups](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-22580) — Use NativeSelectOptGroup to organize options into categories.
- [Disabled](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-22581) — Add the disabled prop to the NativeSelect component to disable the select.
- [Invalid](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-22582) — Use aria-invalid to show validation errors and the data-invalid attribute to the Field component for styling.
- [RTL](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-22583) — To enable RTL support in shadcn/ui, see the RTL configuration guide.
