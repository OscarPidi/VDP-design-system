# Trace

Rows for reasoning steps, tool calls, sources and commits in an AI turn.

**In Figma:** [Trace page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2731-3260)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/trace.json
```

The file only spells out the `theme` and `button` registry items; `trace.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/trace` (the shadcn CLI default alias).

## Rules
- One TraceLine per step: icon, title, description and a diff stat (e.g. "+48 −12"). Default: title `text-sm-medium` in `muted-foreground`, stat `muted-foreground` at 70%. Hover: title turns `foreground`. Destructive: title and stat `text-destructive`. Lines group, collapse and open to show sources, reasoning or tool output.

## Component properties in the file

The kit says its properties match the code API. Variant axes are listed as the file names them; "Dir" = LTR/RTL and "Roudness"/"Roundness" = `rounded-full`.

- **[Trace line](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2731-3856)** (3 variants) — State: Default, Hover, Destructive · toggles: Trace icon, Trace title, Trace description

## Examples in the file

- [Trace Line](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2731-3325) — Use a TraceLine on its own for a step with no detail to show. It reads as plain text.
- [Status](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2731-3890) — Set status on TraceLine when a step is running, has failed or hasn't started yet.
- [Description](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2731-3928) — Put secondary text such as a diff stat, a duration or a count in a TraceDescription after the TraceTitle. It does not truncate.
- [Collapsible](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2731-3962) — Wrap the line in a TraceCollapsible to show more detail when it expands. Put the TraceLine inside TraceCollapsibleTrigger and the detail in TraceCollapsibleContent.
- [Open State](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2731-4012) — Rows start closed. Use defaultOpen on TraceCollapsible to start open, or open with onOpenChange to control a row.
- [Link](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2731-4058) — Wrap the TraceLine in an anchor. For a new tab, use an arrow-up-right icon and sr-only "(opens in a new tab)".
- [Group](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2731-4089) — Put rows that sit next to each other in a Trace. It also styles any trigger or link that wraps a TraceLine.
- [Sources](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2746-4146) — A collapsible row whose detail is a Trace of link rows.
- [Chain of Thought](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2746-4222) — A chain of thought is a collapsible row with step rows inside. Set the parent's status and title from its children.
- [Commit](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2746-4267) — A commit is a collapsible row with a line for each changed file. Say what changed in the title, Added, Edited or Deleted, and put the line counts in the description. Each file opens its diff in a Sheet.
- [Whole Turn](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2746-4309) — Three levels: the turn, a summary, and the rows. Text between steps sits between two Trace lists.
- [Reasoning](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2749-980) — Render a reasoning part from the AI SDK. The row is a TraceLine until the first text arrives. See Open State.
- [Tool](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2750-1171) — Render tool parts from the AI SDK. Map the tool part as in Tool.
