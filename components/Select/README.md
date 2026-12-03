# Select

A custom dropdown for choosing one value from a list.

**In Figma:** [Select page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-1986)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/select.json
```

The file only spells out the `theme` and `button` registry items; `select.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/select` (the shadcn CLI default alias).

## Examples in the file

- [Align Item With Trigger](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-23042) — Use the position prop on SelectContent to control alignment. When position="item-aligned" (default), the popup positions so the selected item appears over the trigger. When position="popper", the popup aligns to the trigger edge.
- [Groups](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-23161) — Use SelectGroup, SelectLabel, and SelectSeparator to organize items.
- [Scrollable](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-23162) — A select with many items that scrolls.
- [Disabled](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-23167)
- [Invalid](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-23256) — Add the data-invalid attribute to the Field component and the aria-invalid attribute to the SelectTrigger component to show an error state.
- [RTL](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-23257) — To enable RTL support in shadcn/ui, see the RTL configuration guide.
