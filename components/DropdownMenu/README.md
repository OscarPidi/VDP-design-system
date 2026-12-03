# DropdownMenu

A menu of actions opened from a button.

**In Figma:** [Dropdown Menu page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-229)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/dropdown-menu.json
```

The file only spells out the `theme` and `button` registry items; `dropdown-menu.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/dropdown-menu` (the shadcn CLI default alias).

## Component properties in the file

The kit says its properties match the code API. Variant axes are listed as the file names them; "Dir" = LTR/RTL and "Roudness"/"Roundness" = `rounded-full`.

- **[DropdownMenuLabel](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2140-2971)** (2 variants) — Dir: LTR, RTL
- **[MenuItem](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2140-3026)** (6 variants) — State: Default, Hover, Disabled · Dir: LTR, RTL · toggles: Left icon, Right icon, Shortcut
- **[Dropdown](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2140-3045)** (1 variants) — Type: Default

## Examples in the file

- [Basic](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2140-3104) — A basic dropdown menu with labels and separators.
- [Submenu](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2140-3119) — Use DropdownMenuSub to nest secondary actions.
- [Shortcuts](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2140-3126) — Add DropdownMenuShortcut to show keyboard hints.
- [Icons](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2142-1280) — Combine icons with labels for quick scanning.
- [Checkboxes](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2140-3136) — Use DropdownMenuCheckboxItem for toggles.
- [Checkboxes Icons](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2143-384) — Add icons to checkbox items.
- [Radio Group](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2143-476) — Use DropdownMenuRadioGroup for exclusive choices.
- [Radio Icons](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2143-511) — Show radio options with icons.
- [Destructive](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2143-548) — Use variant="destructive" for irreversible actions.
- [Avatar](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2144-596) — An account switcher dropdown triggered by an avatar.
- [Complex](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2145-869) — A richer example combining groups, icons, and submenus.
- [RTL](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2140-3146) — To enable RTL support in shadcn/ui, see the RTL configuration guide.
