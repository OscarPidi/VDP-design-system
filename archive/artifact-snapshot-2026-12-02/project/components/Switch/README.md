# Switch

An on/off toggle for settings that apply immediately.

**In Figma:** [Switch page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-2897)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/switch.json
```

The file only spells out the `theme` and `button` registry items; `switch.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/switch` (the shadcn CLI default alias).

## Rules
- Two sizes: Small 24×14 and Default 32×18; 1px inset, `radius-full`.
- Off track is `input`, on track is `primary`; thumb `background`. Focus adds a 1px `ring` stroke (no 3px ring). Invalid adds a `text-destructive` stroke.
- Use for settings that apply immediately; use Checkbox when a submit is needed.

## Component properties in the file

The kit says its properties match the code API. Variant axes are listed as the file names them; "Dir" = LTR/RTL and "Roudness"/"Roundness" = `rounded-full`.

- **[Switch](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2004-1928)** (16 variants) — Size: Small, Default · State: Default, Focus, Disabled, Destructive · Data state: Unchecked, Checked

## Examples in the file

- [Description](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2467-23793)
- [Choice Card](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2467-23794) — Card-style selection where FieldLabel wraps the entire Field for a clickable card pattern.
- [Disabled](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2467-23795) — Add the disabled prop to the Switch component to disable the switch. Add the data-disabled prop to the Field component for styling.
- [Invalid](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2467-23796) — Add the aria-invalid prop to the Switch component to indicate an invalid state. Add the data-invalid prop to the Field component for styling.
- [Invalid](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2467-23797) — Add the aria-invalid prop to the Switch component to indicate an invalid state. Add the data-invalid prop to the Field component for styling.
- [RTL](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2467-23798) — To enable RTL support in shadcn/ui, see the RTL configuration guide.
