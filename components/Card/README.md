# Card

A bordered surface with header, content and a muted footer.

**In Figma:** [Card page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=72-2721)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/card.json
```

The file only spells out the `theme` and `button` registry items; `card.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/card` (the shadcn CLI default alias).

## Rules
- Surface `card`, `border` hairline, `radius-xl`. Header and content pad `space-4` horizontally.
- CardTitle is `text-sm-semibold`; CardDescription `text-sm-regular` in `muted-foreground`. The header can hold a CardAction (button or badge) or an image.
- CardFooter is a `muted` band with a top `border` and `space-4` padding; footer buttons go full width.
- `size="sm"` tightens spacing. Put an image before CardHeader for an image card.

## Component properties in the file

The kit says its properties match the code API. Variant axes are listed as the file names them; "Dir" = LTR/RTL and "Roudness"/"Roundness" = `rounded-full`.

- **[Card header](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1932-860)** (7 variants) — Type: Button, Badge, Image · Dir: LTR, RTL, None, Middle · toggles: Button, Badge
- **[Card header](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2203-7511)** (5 variants) — Type: Image, Button, Badge · Dir: None, LTR, RTL · toggles: Button, Badge
- **[Card footer](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1932-931)** — single component

## Examples in the file

- [Size](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-11293) — Use the size="sm" prop to set the size of the card to small. The small size variant uses smaller spacing.
- [Image](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-11316) — Add an image before the card header to create a card with an image.
- [RTL](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-11334) — To enable RTL support in shadcn/ui, see the RTL configuration guide.
