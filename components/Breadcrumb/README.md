# Breadcrumb

Shows where the current page sits in a hierarchy of links.

**In Figma:** [Breadcrumb page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=101-2)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/breadcrumb.json
```

The file only spells out the `theme` and `button` registry items; `breadcrumb.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/breadcrumb` (the shadcn CLI default alias).

## Component properties in the file

The kit says its properties match the code API. Variant axes are listed as the file names them; "Dir" = LTR/RTL and "Roudness"/"Roundness" = `rounded-full`.

- **[BreadcrumbItem](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1871-361)** (4 variants) — State: Default, Hover/Active · Dir: RTL, LTR · toggles: Icon, BreadcrumbLink
- **[Breadcrumb separator](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2198-2610)** (2 variants) — Type: chevron-right, dot

## Examples in the file

- [Basic](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-8850) — A basic breadcrumb with a home link and a components link.
- [Custom separator](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-8857) — Use a custom component as children for <BreadcrumbSeparator /> to create a custom separator.
- [Dropdown](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-8863) — You can compose <BreadcrumbItem /> with a <DropdownMenu /> to create a dropdown in the breadcrumb.
- [Collapsed](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-8871) — We provide a <BreadcrumbEllipsis /> component to show a collapsed state when the breadcrumb is too long.
- [Link component](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-8878) — To use a custom link component from your routing library, you can use the asChild prop on <BreadcrumbLink />.
- [RTL](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2462-8886) — To enable RTL support in shadcn/ui, see the RTL configuration guide.
