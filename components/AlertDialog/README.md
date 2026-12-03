# AlertDialog

A modal that interrupts to ask for a decision; it cannot be dismissed by clicking outside.

**In Figma:** [Alert Dialog page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=72-2675)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/alert-dialog.json
```

The file only spells out the `theme` and `button` registry items; `alert-dialog.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/alert-dialog` (the shadcn CLI default alias).

## Rules
- 320px wide, `radius-xl`, `border`, gap `space-4`. The header pads `space-4` and can show Media (an icon tile) above the title.
- The footer matches Dialog's muted band. Sizes: default and `sm`; a destructive version uses the destructive Button for the confirm action.

## Component properties in the file

The kit says its properties match the code API. Variant axes are listed as the file names them; "Dir" = LTR/RTL and "Roudness"/"Roundness" = `rounded-full`.

- **[AlertDialogHeader](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2192-484)** (3 variants) — Dir: None, LTR, RTL · toggles: Media, AlertDialogDescription
- **[Alertdialogfooter](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2192-908)** (3 variants) — Dir: None, LTR, RTL
- **[Alert Dialog](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1861-670)** — single component

## Examples in the file

- [Basic](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2459-7955) — A basic alert dialog with a title, description, and cancel and continue buttons.
- [Small](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2459-7983) — Use the size="sm" prop to make the alert dialog smaller.
- [Media](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2459-7992) — Use the AlertDialogMedia component to add a media element such as an icon or image to the alert dialog.
- [Small with Media](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2459-8001) — Use the size="sm" prop to make the alert dialog smaller and the AlertDialogMedia component to add a media element such as an icon or image to the alert dialog.
- [Destructive](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2459-8014) — Use the AlertDialogAction component to add a destructive action button to the alert dialog.
- [RTL](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2459-8034) — To enable RTL support in shadcn/ui, see the RTL configuration guide.
