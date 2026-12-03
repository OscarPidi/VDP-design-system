# Dialog

A modal window over the page, with header, scrollable body and a muted footer.

**In Figma:** [Dialog page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-227)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/dialog.json
```

The file only spells out the `theme` and `button` registry items; `dialog.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/dialog` (the shadcn CLI default alias).

## Rules
- Content surface `background` with `border` and `radius-xl`; overlay `background-color` (black 30%).
- DialogTitle is `text-base-medium` in `popover-foreground`; DialogDescription `text-sm-regular` in `muted-foreground`. Close is a Lucide `x` in the header.
- DialogFooter is a muted band (`muted` at 50%) with a top `border`, `space-4` padding, `space-2` gap; the primary button comes first in LTR, the outline Cancel after.
- Options in the file: custom close button, no close button (`showCloseButton={false}`), sticky footer, scrollable content.

```tsx
import { Button } from "@/components/ui/button"
import {
  Dialog, DialogClose, DialogContent, DialogDescription,
  DialogFooter, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog"

<Dialog>
  <DialogTrigger asChild><Button variant="outline">Open</Button></DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Login to your account</DialogTitle>
      <DialogDescription>Enter your email below to login to your account</DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <Button>Login</Button>
      <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

## Component properties in the file

The kit says its properties match the code API. Variant axes are listed as the file names them; "Dir" = LTR/RTL and "Roudness"/"Roundness" = `rounded-full`.

- **[Dialog header](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2136-6736)** (2 variants) — Dir: RTL, LTR · toggles: Icon
- **[DialogFooter](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2136-7033)** (2 variants) — Dir: LTR, RTL · toggles: One button

## Examples in the file

- [Custom Close Button](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-15579) — Replace the default close control with your own button.
- [No Close Button](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-15581) — Use showCloseButton={false} to hide the close button.
- [Sticky Footer](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-15603) — Keep actions visible while the content scrolls.
- [Scrollable Content](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-15604) — Long content can scroll while the header stays in view.
- [RTL](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-15617) — To enable RTL support in shadcn/ui, see the RTL configuration guide.
