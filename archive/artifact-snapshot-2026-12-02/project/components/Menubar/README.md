# Menubar

A persistent desktop-style menu bar.

**In Figma:** [Menubar page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-1979)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/menubar.json
```

The file only spells out the `theme` and `button` registry items; `menubar.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/menubar` (the shadcn CLI default alias).

## Component properties in the file

The kit says its properties match the code API. Variant axes are listed as the file names them; "Dir" = LTR/RTL and "Roudness"/"Roundness" = `rounded-full`.

- **[MenubarItem](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2162-786)** (6 variants) — State: Default, Hover, Disabled · Dir: LTR, RTL · toggles: Left icon, Right icon, Shortcut
- **[MenubarGroup](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2162-829)** (1 variants) — Type: Default

## Examples in the file

- [Checkbox](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-21827) — Use MenubarCheckboxItem for toggleable options.
- [Radio](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-21828) — Use MenubarRadioGroup and MenubarRadioItem for single-select options.
- [Submenu](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-21829) — Use MenubarSub, MenubarSubTrigger, and MenubarSubContent for nested menus.
- [With Icons](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-21830)
- [RTL](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-21831) — To enable RTL support in shadcn/ui, see the RTL configuration guide.
