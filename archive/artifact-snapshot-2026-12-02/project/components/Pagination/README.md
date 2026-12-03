# Pagination

Previous, next and numbered page links.

**In Figma:** [Pagination page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-1981)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/pagination.json
```

The file only spells out the `theme` and `button` registry items; `pagination.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/pagination` (the shadcn CLI default alias).

## Examples in the file

- [Simple](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-22811) — A simple pagination with only page numbers.
- [Icons Only](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-22812) — Use just the previous and next buttons without page numbers. This is useful for data tables with a rows per page selector.
- [RTL](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-22822) — To enable RTL support in shadcn/ui, see the RTL configuration guide.
