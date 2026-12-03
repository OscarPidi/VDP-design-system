# Calendar

A month grid for picking a date or range, with booked, disabled and week-number states.

**In Figma:** [Calendar page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=72-2720)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/calendar.json
```

The file only spells out the `theme` and `button` registry items; `calendar.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/calendar` (the shadcn CLI default alias).

## Component properties in the file

The kit says its properties match the code API. Variant axes are listed as the file names them; "Dir" = LTR/RTL and "Roudness"/"Roundness" = `rounded-full`.

- **[Date](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1901-1739)** (72 variants) — State: Default, Hover/Current, Selected, Disabled, Focused, Booked · Position: Single, Left, Right, Middle · Size: sm, default, lg · toggles: Subtext
- **[Calendar header](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2203-2505)** (6 variants) — Dir: LTR, RTL · Type: MonthYear, Month, Year · toggles: Navigation left, Navigation right, Selector

## Examples in the file

- [Persian / Hijri / Jalali Calendar](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-11085) — To use the Persian calendar, edit components/ui/calendar.tsx and replace react-day-picker with react-day-picker/persian.
- [Basic](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-11088) — A basic calendar component. We used className="rounded-lg border" to style the calendar.
- [Range Calendar](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-11089) — Use the mode="range" prop to enable range selection.
- [Month and Year Selector](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-11094) — Use captionLayout="dropdown" to show month and year dropdowns.
- [Presets](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-11095)
- [Date and Time Picker](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-11096)
- [Booked dates](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-11099)
- [Custom Cell Size](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-11102)
- [Week Numbers](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-11105) — Use showWeekNumber to show week numbers.
- [RTL](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-11110) — To enable RTL support in shadcn/ui, see the RTL configuration guide. See also the Hijri Guide for enabling the Persian / Hijri / Jalali calendar.
