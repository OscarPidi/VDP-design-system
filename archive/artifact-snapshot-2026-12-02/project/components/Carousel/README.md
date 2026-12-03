# Carousel

A swipeable row (or column) of slides built on Embla.

**In Figma:** [Carousel page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=72-2722)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/carousel.json
```

The file only spells out the `theme` and `button` registry items; `carousel.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/carousel` (the shadcn CLI default alias).

## Component properties in the file

The kit says its properties match the code API. Variant axes are listed as the file names them; "Dir" = LTR/RTL and "Roudness"/"Roundness" = `rounded-full`.

- **[Card](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1936-552)** (2 variants) — Layout: Vertical, Horizontal

## Examples in the file

- [Sizes](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-11420) — To set the size of the items, you can use the basis utility class on the <CarouselItem />.
- [Spacing](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-11421) — To set the spacing between the items, we use a pl-[VALUE] utility on the <CarouselItem /> and a negative -ml-[VALUE] on the <CarouselContent />.
- [Orientation](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-11422) — Use the orientation prop to set the orientation of the carousel.
- [API](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-11423) — Use a state and the setApi props to get an instance of the carousel API.
