# Progress

A bar showing how far a task has progressed.

**In Figma:** [Progress page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-1983)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/progress.json
```

The file only spells out the `theme` and `button` registry items; `progress.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/progress` (the shadcn CLI default alias).

## Examples in the file

- [Label](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-23028) — Use a Field component to add a label to the progress bar.
- [Controlled](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-23029) — A progress bar that can be controlled by a slider.
- [RTL](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-23030) — To enable RTL support in shadcn/ui, see the RTL configuration guide.
