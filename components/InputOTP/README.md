# InputOTP

A segmented one-time-password input with paste support.

**In Figma:** [Input OPT page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=101-698)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/input-otp.json
```

The file only spells out the `theme` and `button` registry items; `input-otp.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/input-otp` (the shadcn CLI default alias).

## Component properties in the file

The kit says its properties match the code API. Variant axes are listed as the file names them; "Dir" = LTR/RTL and "Roudness"/"Roundness" = `rounded-full`.

- **[InputOPT](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2160-8026)** (12 variants) — Position: Left, Middle, Right · State: Default, Disabled, Focus, Destructive

## Examples in the file

- [Separator](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-20328) — Use the disabled prop to disable the input.
- [Disabled](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-20329) — Use FieldContent and FieldDescription for helper text.
- [Controlled](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-20330) — Use the value and onChange props to control the input value.
- [Invalid](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-20331) — Use aria-invalid on the slots to show an error state.
- [Four Digits](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-20332) — A common pattern for PIN codes. This uses the pattern={REGEXP_ONLY_DIGITS} prop.
- [Alphanumeric](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-20333) — Use REGEXP_ONLY_DIGITS_AND_CHARS to accept both letters and numbers.
- [Form](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-20356)
- [RTL](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-20365) — To enable RTL support in shadcn/ui, see the RTL configuration guide.
