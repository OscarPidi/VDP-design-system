# Message

One turn in a conversation: optional avatar, header, bubble content, footer and actions.

**In Figma:** [Message page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2360-5131)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/message.json
```

The file only spells out the `theme` and `button` registry items; `message.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/message` (the shadcn CLI default alias).

## Rules
- A Message lines up avatar, MessageHeader (`text-sm-regular`, `muted-foreground`, `space-3` inset), the content (usually a Bubble), and a MessageFooter: text (`text-xs-regular`) or a row of ghost icon buttons (copy, retry…).
- Align user turns to the end and assistant turns to the start. Attachments sit above the bubble.

## Component properties in the file

The kit says its properties match the code API. Variant axes are listed as the file names them; "Dir" = LTR/RTL and "Roudness"/"Roundness" = `rounded-full`.

- **[Message footer](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2394-2053)** (2 variants) — Type: Text, Actions · toggles: Icon
- **[Message header](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2394-1608)** — single component

## Examples in the file

- [Avatar](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2393-715) — Use MessageAvatar to render an avatar next to the message. Set align="end" on the message to align the avatar to the end of the message.
- [Group](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2393-726) — Use MessageGroup to stack consecutive messages from the same sender. Render an empty MessageAvatar on the earlier messages to keep them aligned with the avatar on the last one.
- [Header and Footer](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2393-733) — Use MessageHeader for a sender name and MessageFooter for metadata such as a delivery or read status.
- [Actions](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2394-1679) — Place message-level actions in MessageFooter, such as copy, retry, or feedback buttons.
- [Attachment](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2394-2086)
