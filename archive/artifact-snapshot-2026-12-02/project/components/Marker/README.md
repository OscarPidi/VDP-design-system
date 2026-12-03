# Marker

An inline status line, system note or labelled separator inside a conversation.

**In Figma:** [Marker page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2360-4844)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/marker.json
```

The file only spells out the `theme` and `button` registry items; `marker.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/marker` (the shadcn CLI default alias).

## Rules
- A single 20px row: hairline `border` rules either side, optional 16px icon, `text-sm-regular` in `muted-foreground`.
- Variants in the file: status, shimmer (in progress), separator, bordered row, with icon, with links and buttons.

## Component properties in the file

The kit says its properties match the code API. Variant axes are listed as the file names them; "Dir" = LTR/RTL and "Roudness"/"Roundness" = `rounded-full`.

- **[Marker](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2388-3047)** — single component

## Examples in the file

- [Variants](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-21491) — Use variant to switch between an inline marker, bordered row, and labeled separator.
- [Status](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-21496) — Set role="status" and include a Spinner for streaming or in-progress markers so updates are announced.
- [Shimmer](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-21505) — Add the shimmer utility class to MarkerContent for an animated streaming-text effect. The utility ships with the shadcn package — see the shimmer docs for installation.
- [Separator](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-21518) — Use the separator variant for labeled dividers, such as dates or section breaks, in a conversation.
- [Border](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-21525) — Use the border variant for status rows that should keep the default marker alignment while separating the next row.
- [With Icon](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-21532) — Use MarkerIcon to render an icon alongside the content. Use flex-col to stack the icon above the content.
- [Links and Buttons](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-21537) — Turn a marker into a link or button with the asChild prop on Marker.
