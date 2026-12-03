# Sheet

A side panel built on Dialog for content that complements the page.

**In Figma:** [Sheet page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-1988)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/sheet.json
```

The file only spells out the `theme` and `button` registry items; `sheet.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/sheet` (the shadcn CLI default alias).

## Component properties in the file

The kit says its properties match the code API. Variant axes are listed as the file names them; "Dir" = LTR/RTL and "Roudness"/"Roundness" = `rounded-full`.

- **[SheetHeader](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2055-1040)** (2 variants) — Dir: LTR, RTL · toggles: Icon
- **[SheetFooter](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2055-1051)** — single component

## Examples in the file

- [Side](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-23297) — Use the side prop on SheetContent to set the edge of the screen where the sheet appears. Values are top, right, bottom, or left.
- [No Close Button](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-23300) — Use showCloseButton={false} on SheetContent to hide the close button.
- [RTL](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-23301) — To enable RTL support in shadcn/ui, see the RTL configuration guide.
