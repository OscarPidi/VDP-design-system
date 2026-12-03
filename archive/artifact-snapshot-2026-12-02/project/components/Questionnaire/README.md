# Questionnaire

A multi-step survey with single, multiple, freeform and skippable questions and keyboard shortcuts.

**In Figma:** [Questionnaire page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2484-76)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/questionnaire.json
```

The file only spells out the `theme` and `button` registry items; `questionnaire.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/questionnaire` (the shadcn CLI default alias).

## Component properties in the file

The kit says its properties match the code API. Variant axes are listed as the file names them; "Dir" = LTR/RTL and "Roudness"/"Roundness" = `rounded-full`.

- **[Questionnaire choice](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2486-1542)** (6 variants) — State: Default, Hover, Data checked · Dir: LTR, RTL · toggles: Data shortcut, Choice description, Choice label

## Examples in the file

- [Multiple Selection](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2484-106) — Use multiple for an item that accepts more than one fixed answer.
- [Freeform Answer](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2491-11599) — Compose QuestionnaireInput with fixed choices when the user can provide another answer.
- [Explicit Skip](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2491-11655) — Add QuestionnaireSkip when an optional item may be intentionally left unanswered.
- [Shortcuts](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2491-11726) — Assign a letter or number key to each answer with shortcuts.
- [Custom Validation](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2492-11986) — Combine controlled navigation with an external schema such as Zod to return to an invalid item and present its error.
- [Controlled](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2492-12137) — Control the active item from host state, such as returning to an invalid step.
- [Resume](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2492-12224) — Restore a saved active item and default answers, then reset changes back to that saved state.
- [Conditional Items](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2492-12314) — Disable items that do not apply to the user's earlier answers.
- [Navigation State](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2492-12362) — Read item status to opt into disabled navigation and custom action styling.
- [Custom Progress](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2492-12425) — Use the Progress render state to build a custom progress indicator.
- [Animated Items](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2492-12495) — Animate the active item while keeping progress and navigation stationary.
- [Card](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2492-12546) — Compose Questionnaire with Card slots while keeping the question title and description semantic.
- [Dialog](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2492-12597) — Compose Questionnaire inside a Dialog while keeping cancellation and dismissal host-owned.
