# Bubble

A chat message bubble with six variants, grouping, reactions and collapsible long content.

**In Figma:** [Bubble page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2360-4701)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/bubble.json
```

The file only spells out the `theme` and `button` registry items; `bubble.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/bubble` (the shadcn CLI default alias).

## Rules
- Padding `space-2.5` × `space-3`, `radius-3xl`, `text-sm-regular`.
- Variants: primary (`bubble-primary` + `primary-foreground`, set in Inter Light), secondary and muted (`secondary`), tinted (`bubble-tinted` + `foreground`), outline (`border` hairline), destructive (`destructive-subtle` + `text-destructive`).
- Reactions attach as a `muted` pill with a 3px `card`-coloured ring at the bubble's edge. Long content collapses behind "Show more". Bubbles group with tightened corners and can carry a tooltip or popover.
- Watch dark mode: primary and tinted bubbles keep their light fills, so their text fails contrast there (see the tokens).

## Component properties in the file

The kit says its properties match the code API. Variant axes are listed as the file names them; "Dir" = LTR/RTL and "Roudness"/"Roundness" = `rounded-full`.

- **[Bubble](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2377-825)** (6 variants) — State: Primary, Secondary, Muted, Tinted, Outline, Destructive · toggles: Button, Collapsible
- **[Bubble reaction](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2387-391)** — single component

## Examples in the file

- [Variants](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-9162) — Use variant to change the visual treatment of the bubble.
- [Alignment](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-9163) — Use align on Bubble to align the bubble to the start or end of the conversation.
- [Bubble Group](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-9164) — Use BubbleGroup to group consecutive bubbles from the same sender. Note the align prop should be set on the Bubble component itself, not the BubbleGroup component.
- [Links and Buttons](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-9165) — You can turn a bubble into a link or button by using the asChild prop on BubbleContent.
- [Reactions](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-9166) — Use BubbleReactions for bubble reactions. You can use it to display reactions or quick action buttons. Use side and align to position the row — side="top" anchors it to the upper edge. Reactions overlap the bubble edge, so leave vertical space between rows — the examples below use a larger gap for this reason.
- [Show More / Collapsible](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-9167) — Long bubble content can be composed with Collapsible to allow for a show more or show less interaction. Use the CollapsibleTrigger component to trigger the collapsible content.
- [Tooltip](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-9168) — Wrap a bubble in a Tooltip to reveal metadata on hover, such as when a message was read.
- [Popover](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-9169) — Pair a bubble with a Popover to surface more information on demand, such as the full error message for a failed action.
