# CodeBlock

Displays code, terminal output or diffs, with optional header, line numbers, highlights and copy action.

**In Figma:** [Code Block page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2712-2)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/code-block.json
```

The file only spells out the `theme` and `button` registry items; `code-block.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/code-block` (the shadcn CLI default alias).

## Rules
- Mono text (`mono-sm`), optional header with a file title and actions (copy), line numbers, highlighted lines, diff colouring, wrap and max-height with "Show more". A destructive version shows failing output.

## Component properties in the file

The kit says its properties match the code API. Variant axes are listed as the file names them; "Dir" = LTR/RTL and "Roudness"/"Roundness" = `rounded-full`.

- **[Code block line](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2718-578)** (4 variants) — State: Default, Highlighted · Dir: LTR, RTL · toggles: Empty line, Block line number
- **[Code block header](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2727-3145)** (2 variants) — Dir: LTR, RTL · toggles: Code block title, showActions, action1
- **[Code block footer](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2727-3208)** (2 variants) — Dir: LTR, RTL

## Examples in the file

- [Basic](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2712-122) — Pass a string to CodeBlockContent. It renders as one text node, so it stays cheap while output streams.
- [Header](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2718-634) — CodeBlockHeader holds a CodeBlockTitle and CodeBlockActions. CodeBlockCopyButton copies its value.
- [Actions](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2718-694) — CodeBlockActions holds any number of buttons. For a wrap toggle, keep the state yourself and pass it to wrap.
- [Floating Actions](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2718-664) — Without a header, put CodeBlockActions directly inside CodeBlock. The actions float at the top end and stay hidden until the block is hovered or focused. They always show on touch screens.
- [Line Numbers](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2718-724) — Add lineNumbers to CodeBlockContent. A string child is split into lines, and the numbers are not copied with a selection.
- [Start Line](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2720-988) — Set startLine to number lines from a given line, for a snippet from the middle of a file. The gutter grows to fit the widest number.
- [Wrap](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2720-1155) — Long lines scroll by default. Add wrap to wrap them, which suits tool output and error messages. To let the reader toggle it, see Actions.
- [Highlighted Lines](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2720-1236) — Render each line as a CodeBlockLine and set variant="highlighted" on the lines to call out.
- [Diff](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2722-1583) — Set variant="added" or variant="removed" on a CodeBlockLine. Each one adds a + or − marker.
- [Height](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2722-1699) — Cap the height with a max-h-* class on CodeBlockContent. The content scrolls inside the block.
- [Show More](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2722-2015) — CodeBlockFooter is a slot below the content. For Show More, cap the content while it is collapsed and put a ghost xs Button in the footer.
- [Max Height](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2727-2478) — To keep a long block from taking over the page, raise the cap instead of removing it. The expanded content scrolls, and the edges fade as you scroll.
- [Size](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2727-2548) — Use size="sm" for tool and Trace output. It has tighter padding and text-xs text.
- [Destructive](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2727-2650) — Use variant="destructive" for errors and failed output.
- [Trace](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2727-2690) — Put a CodeBlock with size="sm" in TraceCollapsibleContent for tool and terminal output. Add wrap and a max-h-64 class to CodeBlockContent so long output wraps and scrolls inside the trace. The block sets its own text color, so TraceCollapsibleContent does not mute it.
- [Tabs](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2727-2788) — Show several files with Tabs, one CodeBlock in each TabsContent.
- [Message](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2727-2858) — Put a CodeBlock between paragraphs inside a Message.
- [Typeset](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2727-3003) — A CodeBlock inside a typeset container keeps its own styles and gets the same space above as a paragraph.
- [RTL](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2727-3089) — To enable RTL support in shadcn/ui, see the RTL configuration guide. Code always reads left to right. The header follows the page direction.
