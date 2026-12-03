# Command

A searchable command menu with groups and keyboard shortcuts.

**In Figma:** [Command page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-223)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/command.json
```

The file only spells out the `theme` and `button` registry items; `command.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/command` (the shadcn CLI default alias).

## Component properties in the file

The kit says its properties match the code API. Variant axes are listed as the file names them; "Dir" = LTR/RTL and "Roudness"/"Roundness" = `rounded-full`.

- **[CommandItem](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1970-1232)** (4 variants) — State: Default, Hover · Dir: LTR, RTL · toggles: Icon, Command shortcut
- **[CMDKGroupHeading](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1970-1400)** (2 variants) — Dir: LTR, RTL

## Examples in the file

- [Basic](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-14292) — A simple command menu in a dialog.
- [Shortcuts](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-14293)
- [Groups](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-14294) — A command menu with groups, icons and separators.
- [Scrollable](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-14295) — Scrollable command menu with multiple items.
- [RTL](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-14296) — To enable RTL support in shadcn/ui, see the RTL configuration guide.
