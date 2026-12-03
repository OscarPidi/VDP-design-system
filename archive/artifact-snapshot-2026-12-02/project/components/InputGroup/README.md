# InputGroup

Wraps an input or textarea with addons: icons, text, buttons, kbd or a spinner.

**In Figma:** [Input Group page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1188-5363)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/input-group.json
```

The file only spells out the `theme` and `button` registry items; `input-group.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/input-group` (the shadcn CLI default alias).

## Component properties in the file

The kit says its properties match the code API. Variant axes are listed as the file names them; "Dir" = LTR/RTL and "Roudness"/"Roundness" = `rounded-full`.

- **[InputGroupAddon](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2159-1928)** (2 variants) — Dir: LTR, RTL · toggles: Left icon, Right icon, Text, Left Button, Left Kbd, Right Button, Right Kbd, Combobox Chip
- **[InputGroup](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2159-2541)** (16 variants) — State: Default, Focus, Destructive, Disabled · Roudness: Default, Rounded · Dir: LTR, RTL · toggles: Left InputGroupAddon, Right InputGroupAddon, InputGroupControl
- **[InputGroupControl](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2261-2396)** (2 variants) — Dir: LTR, RTL · toggles: Text

## Examples in the file

- [inline-start](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-18646) — Use align="inline-start" to position the addon at the start of the input. This is the default.
- [inline-end](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-18726) — Use align="inline-end" to position the addon at the end of the input.
- [block-start](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-18744) — Use align="block-start" to position the addon above the input.
- [block-end](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-18762) — Use align="block-end" to position the addon below the input.
- [Icon](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-19035)
- [Text](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-19227)
- [Button](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-19405)
- [KBD](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-19465)
- [Dropdown](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-19599)
- [Spinner](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-19851)
- [Textarea](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-19905)
- [Custom Input](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-19934) — Add the data-slot="input-group-control" attribute to your custom input for automatic focus state handling. Here's an example of a custom resizable textarea from a third-party library.
- [RTL](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-20152) — To enable RTL support in shadcn/ui, see the RTL configuration guide.
