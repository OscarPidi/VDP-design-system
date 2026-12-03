# Combobox

A text input with a filtered suggestion list; supports multiple selection as chips.

**In Figma:** [Combobox page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-187)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/combobox.json
```

The file only spells out the `theme` and `button` registry items; `combobox.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/combobox` (the shadcn CLI default alias).

## Component properties in the file

The kit says its properties match the code API. Variant axes are listed as the file names them; "Dir" = LTR/RTL and "Roudness"/"Roundness" = `rounded-full`.

- **[ComboboxChip](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1952-1633)** (4 variants) — Dir: LTR, RTL · State: Default, Disabled
- **[ComboboxItem](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1953-2539)** (6 variants) — State: Default, Hover, Disabled · Dir: LTR, RTL · toggles: Icon, ItemDescription
- **[ComboboxList](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1961-1118)** (4 variants) — Type: Default, Seperator, Search, Label · toggles: ScrollButton
- **[ComboboxLabel](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1970-1343)** (2 variants) — Dir: LTR, RTL
- **[ComboboxLabel](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2215-1320)** (2 variants) — Dir: LTR, RTL

## Examples in the file

- [Basic](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-13015) — A simple combobox with a list of frameworks.
- [Multiple](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-13026) — A combobox with multiple selection using multiple and ComboboxChips.
- [Clear Button](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-13109) — Use the showClear prop to show a clear button.
- [Groups](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-13232) — Use ComboboxGroup and ComboboxSeparator to group items.
- [Custom Items](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-13311) — You can render custom component inside ComboboxItem.
- [Invalid](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-13466) — You can render custom component inside ComboboxItem.
- [Disabled](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-13609) — Use the disabled prop to disable the combobox.
- [Auto Highlight](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-13692) — Use the autoHighlight prop automatically highlight the first item on filter.
- [Popup](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-13802) — You can trigger the combobox from a button or any other component by using the render prop. Move the ComboboxInput inside the ComboboxContent.
- [Input Group](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-13889) — You can add an addon to the combobox by using the InputGroupAddon component inside the ComboboxInput.
- [RTL](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-13898) — To enable RTL support in shadcn/ui, see the RTL configuration guide.
