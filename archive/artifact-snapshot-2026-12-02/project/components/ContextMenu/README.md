# ContextMenu

A right-click menu of actions, with submenus, checkboxes, radios and shortcuts.

**In Figma:** [Contex Menu page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-224)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/context-menu.json
```

The file only spells out the `theme` and `button` registry items; `context-menu.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/context-menu` (the shadcn CLI default alias).

## Component properties in the file

The kit says its properties match the code API. Variant axes are listed as the file names them; "Dir" = LTR/RTL and "Roudness"/"Roundness" = `rounded-full`.

- **[Menuitem](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2127-1965)** (12 variants) — Variant: Default, Hover · State: Default, Disabled, Destructive · Dir: LTR, RTL · toggles: Kbd, Left icon, Right icon
- **[Context-menu-label](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2128-2308)** (2 variants) — Dir: LTR, RTL

## Examples in the file

- [Basic](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-15389) — A simple context menu with a few actions.
- [Submenu](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-15390) — Use ContextMenuSub to nest secondary actions.
- [Shortcuts](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-15391) — Add ContextMenuShortcut to show keyboard hints.
- [Groups](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-15392) — Group related actions and separate them with dividers.
- [Icons](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-15393) — Combine icons with labels for quick scanning.
- [Checkboxes](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-15394) — Use ContextMenuCheckboxItem for toggles.
- [Radio](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-15395) — Use ContextMenuRadioItem for exclusive choices.
- [Destructive](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-15396) — Use variant="destructive" to style the menu item as destructive.
- [RTL](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-15397) — To enable RTL support in shadcn/ui, see the RTL configuration guide.
