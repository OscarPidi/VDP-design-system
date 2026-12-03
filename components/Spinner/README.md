# Spinner

A spinning loader icon for pending states.

**In Figma:** [Spinner page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1196-1174)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/spinner.json
```

The file only spells out the `theme` and `button` registry items; `spinner.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/spinner` (the shadcn CLI default alias).

## Rules
- Lucide `loader-circle` at `stroke-width`; sizes 12, 16, 20, 24px (`size-3` to `size-6`). Inside a Button or Badge add `data-icon="inline-start"` or `"inline-end"`.

## Component properties in the file

The kit says its properties match the code API. Variant axes are listed as the file names them; "Dir" = LTR/RTL and "Roudness"/"Roundness" = `rounded-full`.

- **[Spinner](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2009-425)** (4 variants) — Size: size-3, size-4, size-5, size-6

## Examples in the file

- [Customization](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-23643) — Use the <TableFooter /> component to add a footer to the table.
- [Size](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-23644) — Use the size-* utility class to change the size of the spinner.
- [Button](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-23663) — Add a spinner to a button to indicate a loading state. Remember to use the data-icon="inline-start" prop to add the spinner to the start of the button and the data-icon="inline-end" prop to add the spinner to the end of the button.
- [Badge](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-23668) — Add a spinner to a badge to indicate a loading state. Remember to use the data-icon="inline-start" prop to add the spinner to the start of the badge and the data-icon="inline-end" prop to add the spinner to the end of the badge.
- [Input Group](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-23755)
- [Empty](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-23760)
- [RTL](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-23787) — To enable RTL support in shadcn/ui, see the RTL configuration guide.
