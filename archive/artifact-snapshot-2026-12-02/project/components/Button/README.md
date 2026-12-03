# Button

The primary action control, in six variants and four sizes, with icon, spinner, kbd and rounded options.

**In Figma:** [Button page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=72-2719)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/button.json
```

This registry URL is the one the file itself gives. Add the tokens first: `npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/theme.json` writes `globals.css` with both themes.

## Rules
- Sizes map to heights: `xs` 24px, `sm` 28px, `default` 32px, `lg` 36px (`control-*` tokens). This kit's default is 32px, not stock shadcn's 36px.
- Corners: `xs`/`sm` use `radius-sm` (6px); `default`/`lg` use `radius-lg` (10px). The file's "Rounded" axis is `className="rounded-full"`.
- Padding is `space-2` (xs) or `space-2.5` (sm and up), with a `space-1` gap. Text is `text-xs-medium` for xs/sm and `text-sm-medium` for default/lg.
- Variants: `default` = `primary` on `primary-foreground`; `outline` = `background` with a `border` hairline; `secondary`; `ghost` (transparent until hovered); `destructive` = `destructive-subtle` fill with `text-destructive` text, not a solid red; `link`.
- Hover: default, secondary and destructive drop to 80% opacity; outline and ghost fill with `muted`. Focus: the border turns `ring` and `focus-ring` shows (destructive uses `focus-ring-destructive`). Disabled: 50% opacity.
- Icons: put `data-icon="inline-start"` or `data-icon="inline-end"` on the icon (or on a `<Spinner />`) so spacing is right. Icon-only buttons are the Icon Button set: 24, 28, 32, 36px squares.
- To make a link look like a button, use `asChild`.
- To group buttons, use ButtonGroup.

```tsx
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { ArrowUpRight } from "lucide-react"

<Button>Button</Button>
<Button variant="outline" size="sm">
  Open <ArrowUpRight data-icon="inline-end" />
</Button>
<Button variant="secondary" disabled>
  <Spinner data-icon="inline-start" /> Saving
</Button>
<Button variant="outline" className="rounded-full">Rounded</Button>
<Button asChild><a href="/login">Login</a></Button>
```

## Component properties in the file

The kit says its properties match the code API. Variant axes are listed as the file names them; "Dir" = LTR/RTL and "Roudness"/"Roundness" = `rounded-full`.

- **[Button](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1872-3230)** (192 variants) — Variant: Default, Outline, Secondary, Ghost, Destructive, Link · Size: xs, sm, default, lg · State: Default, Hover, Focus, Disabled · Roudness: Default, Rounded · toggles: Left icon, Right icon, Kbd
- **[Icon Button](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1892-615)** (160 variants) — Variant: Default, Outline, Secondary, Ghost, Destructive · Size: xs, sm, default, lg · State: Focused, Disabled, Default, Hover · Roundness: Default, Rounded

## Examples in the file

- [Size](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1881-425) — Use the size prop to change the size of the button.
- [Default](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-9491)
- [Outline](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-9500)
- [Secondary](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-9509)
- [Ghost](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-9518)
- [Destructive](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-9527)
- [Link](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-9532)
- [Icon](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-9533)
- [With Icon](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-9537) — Remember to add the data-icon="inline-start" or data-icon="inline-end" attribute to the icon for the correct spacing.
- [Rounded](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-9538) — Use the rounded-full class to make the button rounded.
- [Spinner](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-9551) — Render a <Spinner /> component inside the button to show a loading state. Remember to add the data-icon="inline-start" or data-icon="inline-end" attribute to the spinner for the correct spacing.
- [Button Group](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-9552) — To create a button group, use the ButtonGroup component. See the Button Group documentation for more details.
- [As Child](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-9557) — You can use the asChild prop on <Button /> to make another component look like a button. Here's an example of a link that looks like a button.
- [RTL](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-9573) — To enable RTL support in shadcn/ui, see the RTL configuration guide.
