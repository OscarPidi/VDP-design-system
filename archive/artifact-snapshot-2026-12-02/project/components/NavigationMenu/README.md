# NavigationMenu

Top-level site navigation with dropdown content panels.

**In Figma:** [Navigation Menu page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-1980)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/navigation-menu.json
```

The file only spells out the `theme` and `button` registry items; `navigation-menu.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/navigation-menu` (the shadcn CLI default alias).

## Component properties in the file

The kit says its properties match the code API. Variant axes are listed as the file names them; "Dir" = LTR/RTL and "Roudness"/"Roundness" = `rounded-full`.

- **[NavigationMenuItem](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2111-6527)** (4 variants) — State: Default, Hover · Dir: LTR, RTL · toggles: Item content

## Examples in the file

- [RTL](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-22694) — To enable RTL support in shadcn/ui, see the RTL configuration guide.
