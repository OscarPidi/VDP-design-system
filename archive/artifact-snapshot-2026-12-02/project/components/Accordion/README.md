# Accordion

Stacked headings that each expand to reveal a section of content.

**In Figma:** [Accordion page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=72-2591)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/accordion.json
```

The file only spells out the `theme` and `button` registry items; `accordion.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/accordion` (the shadcn CLI default alias).

## Component properties in the file

The kit says its properties match the code API. Variant axes are listed as the file names them; "Dir" = LTR/RTL and "Roudness"/"Roundness" = `rounded-full`.

- **[AccordionTrigger](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1827-3337)** (8 variants) — State: Default, Focus, Disabled, Hover · Dir: LTR, RTL
- **[AccordionContent](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2179-558)** (2 variants) — Dir: LTR, RTL
- **[AccordionItem](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2182-521)** (4 variants) — Dir: LTR, RTL · Data State: Closed, Open · toggles: Divider

## Examples in the file

- [Basic](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2456-7568) — A basic accordion that shows one item at a time. The first item is open by default.
- [Multiple](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2456-7569) — Use type="multiple" to allow multiple items to be open at the same time.
- [Disabled](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2456-7570) — Use the disabled prop on AccordionItem to disable individual items.
- [Borders](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2456-7571) — Add border to the Accordion and border-b last:border-b-0 to the AccordionItem to add borders to the items.
- [Card](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2456-7589) — Wrap the Accordion in a Card component.
- [RTL](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2456-7590) — To enable RTL support in shadcn/ui, see the RTL configuration guide.
