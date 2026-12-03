# Table

A responsive table with header, body, footer and row actions.

**In Figma:** [Table page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-2898)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/table.json
```

The file only spells out the `theme` and `button` registry items; `table.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/table` (the shadcn CLI default alias).

## Component properties in the file

The kit says its properties match the code API. Variant axes are listed as the file names them; "Dir" = LTR/RTL and "Roudness"/"Roundness" = `rounded-full`.

- **[Table head](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1945-4070)** (4 variants) — Dir: LTR, RTL · State: Default, Hover · toggles: Checkbox, Button, Text
- **[Table cell](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1945-4087)** (4 variants) — Dir: LTR, RTL · State: Default, Hover · toggles: Button, Checkbox, Text, Badge, Input

## Examples in the file

- [Footer](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2467-23804) — Use the <TableFooter /> component to add a footer to the table.
- [Actions](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2467-23805) — A table showing actions for each row using a <DropdownMenu /> component.
- [RTL](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2467-23806) — To enable RTL support in shadcn/ui, see the RTL configuration guide.
