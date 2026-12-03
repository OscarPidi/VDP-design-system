# Collapsible

Shows and hides one region of content behind a trigger.

**In Figma:** [Collapsible page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=72-2724)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/collapsible.json
```

The file only spells out the `theme` and `button` registry items; `collapsible.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/collapsible` (the shadcn CLI default alias).

## Component properties in the file

The kit says its properties match the code API. Variant axes are listed as the file names them; "Dir" = LTR/RTL and "Roudness"/"Roundness" = `rounded-full`.

- **[Collapsible](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2124-440)** (2 variants) — Dir: LTR, RTL
- **[CollapsibleContent](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2124-2672)** (4 variants) — Dir: LTR, RTL · Variant: Key-value, Title-description

## Examples in the file

- [Basic](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-12074)
- [Settings Panel](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-12075) — Use a trigger button to reveal additional settings.
- [File Tree](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-12076) — Use nested collapsibles to build a file tree.
- [RTL](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-12077) — To enable RTL support in shadcn/ui, see the RTL configuration guide.
