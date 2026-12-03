# Empty

An empty state with media, title, description and actions.

**In Figma:** [Empty page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1186-3809)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/empty.json
```

The file only spells out the `theme` and `button` registry items; `empty.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/empty` (the shadcn CLI default alias).

## Examples in the file

- [Outline](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-16637) — Use the border utility class to create an outline empty state.
- [Background](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-16641) — Use the bg-* and bg-gradient-* utilities to add a background to the empty state.
- [Avatar](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-16650) — Use the EmptyMedia component to display an avatar in the empty state.
- [Avatar Group](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-16654) — Use the EmptyMedia component to display an avatar group in the empty state.
- [InputGroup](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-16655) — You can add an InputGroup component to the EmptyContent component.
- [RTL](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-16662) — To enable RTL support in shadcn/ui, see the RTL configuration guide.
