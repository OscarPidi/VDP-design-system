# Sidebar

The app sidebar: header, groups, menu buttons, sub-items and collapsed state.

**In Figma:** [Sidebar page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=269-32)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/sidebar.json
```

The file only spells out the `theme` and `button` registry items; `sidebar.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/sidebar` (the shadcn CLI default alias).

## Rules
- `sidebar` surface with `sidebar-border`; hover `sidebar-accent`; active `sidebar-primary`. Parts: SidebarHeader (collapsible), SidebarGroupLabel, SidebarMenuButton (icon, badge, checkbox, trigger icons), SidebarMenuSubButton.
- Installing the sidebar also brings Separator, Skeleton and Tooltip.

## Component properties in the file

The kit says its properties match the code API. Variant axes are listed as the file names them; "Dir" = LTR/RTL and "Roudness"/"Roundness" = `rounded-full`.

- **[SidebarHeader](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2018-365)** (3 variants) — Collapsed: True, False · State: Default, Hover · toggles: Icon, Subtext
- **[LeadingVisual](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2022-205)** (2 variants) — Type: Icon, Avatar
- **[MenuButton](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2023-271)** (8 variants) — Menu button: True, False · State: Default, Hover, Focus, Disabled · toggles: Right Trigger Icon, Menu Icon, Badge, Checkbox, Left Trigger Icon
- **[SidebarGroupLabel](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2026-283)** (2 variants) — State: Default, Focus · toggles: Icon
- **[SidebarMenuSubButton](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2026-300)** (4 variants) — State: Default, Hover, Focus, Disabled

## Examples in the file

- [Sidebar](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-23308)
