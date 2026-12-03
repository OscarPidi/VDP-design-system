# Attachment

A file or image chip with media, title and description, used in chat composers and messages.

**In Figma:** [Attachment page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2360-4588)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/attachment.json
```

The file only spells out the `theme` and `button` registry items; `attachment.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/attachment` (the shadcn CLI default alias).

## Rules
- Horizontal: `card` surface, `border`, `radius-2xl`, `space-2` padding and gap; 40px `muted` media tile, title `text-sm-medium`, description `muted-foreground`. Vertical orientation stacks media above the text.
- Media sizes Large / Medium / Small; a Destructive state flags a failed upload. An optional remove button sits at the end.

## Component properties in the file

The kit says its properties match the code API. Variant axes are listed as the file names them; "Dir" = LTR/RTL and "Roudness"/"Roundness" = `rounded-full`.

- **[Attachment Media](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2376-1161)** (6 variants) — Size: Large, Medium, Small · State: Default, Destructive · toggles: Icon
- **[Attachment](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2376-1343)** (4 variants) — Dir: LTR, RTL · Data orientation: Horizontal, Vertical · toggles: Attachment description, Icon, Attachment content, Button

## Examples in the file

- [Attachment](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2374-293) — Displays a file or image attachment with media, metadata, upload state, and actions. View in Shadcn
- [Image](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-8356) — Set variant="image" on AttachmentMedia and render an <img> inside it. Use orientation="vertical" to stack the media above the content.
- [States](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-8365) — Set state to reflect the upload lifecycle. uploading and processing shimmer the title, and error switches to a destructive treatment.
- [Sizes](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-8379) — Use size to switch between default, sm, and xs.
- [Group](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-8389) — Wrap attachments in AttachmentGroup to lay them out in a horizontally scrollable, snapping row with an edge fade.
- [Trigger](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-8390) — Add an AttachmentTrigger to make the whole card open a link or dialog. It fills the card behind the actions, so the actions stay clickable.
