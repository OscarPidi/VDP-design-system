# Tabs

Switches between panels shown one at a time, as pills or underlined.

**In Figma:** [Tabs page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-2899)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/tabs.json
```

The file only spells out the `theme` and `button` registry items; `tabs.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/tabs` (the shadcn CLI default alias).

## Rules
- Two styles: default (segmented pills; the selected tab is `background` with `shadow-sm`) and line, set with `variant="line"` on TabsList (the Figma axis calls it Underline). Vertical tabs use `orientation="vertical"`.
- Tab triggers: padding `space-1` × `space-2.5`, `space-1.5` gap, `radius-md`, `text-sm-medium`; unselected text `muted-foreground`, selected `foreground`. They can hold an icon and a Badge.

## Component properties in the file

The kit says its properties match the code API. Variant axes are listed as the file names them; "Dir" = LTR/RTL and "Roudness"/"Roundness" = `rounded-full`.

- **[Tab](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2003-2319)** (32 variants) — Variant: Default, Underline · Selected: Off, On · State: Default, Hover, Focus, Disabled · Dir: LTR, RTL · toggles: Icon, Badge

## Examples in the file

- [Line](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2467-23846) — Use the variant="line" prop on TabsList for a line style.
- [Vertical](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2467-23880) — Use orientation="vertical" for vertical tabs.
- [Disabled](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2467-23901)
- [Icons](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2467-23914)
- [RTL](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2467-23915) — To enable RTL support in shadcn/ui, see the RTL configuration guide.
