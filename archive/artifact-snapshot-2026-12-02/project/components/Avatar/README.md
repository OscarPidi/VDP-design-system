# Avatar

A round user image with a fallback, an optional status or icon badge, and stacked groups with a count.

**In Figma:** [Avatar page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=72-2717)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/avatar.json
```

The file only spells out the `theme` and `button` registry items; `avatar.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/avatar` (the shadcn CLI default alias).

## Rules
- Sizes: `sm` 24px, `default` 32px, `lg` 40px; always `radius-full`.
- AvatarBadge sits bottom-right: a status dot or an icon. AvatarGroup overlaps avatars; AvatarGroupCount ends the group with "+3" or an icon.

## Component properties in the file

The kit says its properties match the code API. Variant axes are listed as the file names them; "Dir" = LTR/RTL and "Roudness"/"Roundness" = `rounded-full`.

- **[AvatarGroup](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2118-11510)** (2 variants) — Dir: LTR, RTL · toggles: Count
- **[AvatarBadge](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2192-2532)** (6 variants) — Type: Icon, Status · Size: xs, default, lg
- **[Avatar](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2192-2550)** (6 variants) — Size: sm, default, lg · Dir: LTR, RTL · toggles: Badge
- **[Avatar](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2197-696)** (6 variants) — Size: sm, default, lg · Type: Icon, Count

## Examples in the file

- [Basic](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-8544) — A basic avatar component with an image and a fallback.
- [Badge](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-8545) — Use the AvatarBadge component to add a badge to the avatar. The badge is positioned at the bottom right of the avatar.
- [Badge with Icon](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-8546) — You can also use an icon inside <AvatarBadge>.
- [Avatar Group](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-8554) — Use the AvatarGroup component to add a group of avatars.
- [Avatar Group Count](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-8558) — Use <AvatarGroupCount> to add a count to the group.
- [Avatar Group with Icon](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-8562) — You can also use an icon inside <AvatarGroupCount>.
- [Sizes](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-8566) — Use the size prop to change the size of the avatar.
- [Dropdown](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-8567) — Use the size prop to change the size of the avatar.
- [RTL](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-8575) — To enable RTL support in shadcn/ui, see the RTL configuration guide.
