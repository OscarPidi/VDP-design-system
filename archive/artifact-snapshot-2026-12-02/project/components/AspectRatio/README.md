# AspectRatio

Holds media at a fixed width-to-height ratio.

**In Figma:** [Aspect Ratio page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1098-924)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/aspect-ratio.json
```

The file only spells out the `theme` and `button` registry items; `aspect-ratio.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/aspect-ratio` (the shadcn CLI default alias).

## Examples in the file

- [Square](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2459-8074) — A square aspect ratio component using the ratio={1 / 1} prop. This is useful for displaying images in a square format.
- [Portrait](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2459-8073) — A portrait aspect ratio component using the ratio={9 / 16} prop. This is useful for displaying images in a portrait format.
- [RTL](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2459-8072) — To enable RTL support in shadcn/ui, see the RTL configuration guide.
