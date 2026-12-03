# Item

A flexible row with media, title, description and actions, for lists and settings.

**In Figma:** [Item page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1196-923)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/item.json
```

The file only spells out the `theme` and `button` registry items; `item.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/item` (the shadcn CLI default alias).

## Rules
- Variants `outline` (border), `default` and `muted`; sizes `default`, `sm` and `xs` (the Figma set shows Default and Extra small). Padding `space-2.5` × `space-3`, `radius-lg`.
- ItemTitle `text-sm-medium`, ItemDescription `text-sm-regular` in `muted-foreground`; media can be an icon, Avatar or image; actions sit at the end. Media goes in ItemMedia with `variant="icon" | "avatar" | "image"`. Use ItemGroup for lists, ItemHeader for image-topped cards and `asChild` to render an item as a link.

## Component properties in the file

The kit says its properties match the code API. Variant axes are listed as the file names them; "Dir" = LTR/RTL and "Roudness"/"Roundness" = `rounded-full`.

- **[Item](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2118-8884)** (24 variants) — Type: Outline, Default, Muted · State: Default, Hover · Size: Default, Extra small · Dir: LTR, RTL · toggles: Avatar, Image, Left icon, Right icon, Button, Item description
- **[ItemHeader](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2118-12022)** — single component

## Examples in the file

- [Variant](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-20758) — Use the variant prop to change the visual style of the item.
- [Size](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-20813) — Use the size prop to change the size of the item. Available sizes are default, sm, and xs.
- [Icon](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-20822) — Use ItemMedia with variant="icon" to display an icon.
- [Avatar](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-20837) — You can use ItemMedia with variant="avatar" to display an avatar.
- [Image](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-20859) — Use ItemMedia with variant="image" to display an image.
- [Group](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-20869) — Use ItemGroup to group related items together.
- [Header](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-20928) — Use ItemHeader to add a header above the item content.
- [Link](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-20944) — Use the asChild prop to render the item as a link. The hover and focus states will be applied to the anchor element.
