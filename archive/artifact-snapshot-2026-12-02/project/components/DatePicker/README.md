# DatePicker

A Popover plus Calendar pattern for a single date, a range, presets or time.

**In Figma:** [Date Picker page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-226)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/date-picker.json
```

The file only spells out the `theme` and `button` registry items; `date-picker.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/date-picker` (the shadcn CLI default alias).

## Examples in the file

- [Basic](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-15401) — A basic date picker component.
- [Range Picker](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-15402) — A date picker component for selecting a range of dates.
- [Date of Birth](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-15403) — A date picker component for selecting a date of birth. This component includes a dropdown caption layout for date and month selection.
- [Input](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-15404) — A date picker component with an input field for selecting a date.
- [Time Picker](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-15405) — A date picker component with a time input field for selecting a time.
- [Natural Language Picker](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-15406) — This component uses the chrono-node library to parse natural language dates.
- [RTL](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-15409) — To enable RTL support in shadcn/ui, see the RTL configuration guide.
