# Label

An accessible label tied to a control.

**In Figma:** [Label page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-1978)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/label.json
```

The file only spells out the `theme` and `button` registry items; `label.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/label` (the shadcn CLI default alias).

## Examples in the file

- [Label in Field](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-21259) — For form fields, use the Field component which includes built-in FieldLabel, FieldDescription, and FieldError components.
- [RTL](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-21268) — To enable RTL support in shadcn/ui, see the RTL configuration guide.
