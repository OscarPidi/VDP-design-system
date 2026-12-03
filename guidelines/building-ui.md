<!-- Texto trasladado sin cambios desde la sección «Answering "how do I build…" questions, Setup» del README original del Design System (archive/artifact-snapshot-2026-12-02/project/README.md). -->

# Building UI with VDP System

## Answering "how do I build…" questions

When someone asks how to build a component, dialog, form or chat layout with this library:

1. Read that component's guidelines (`components/<Name>/README.md`). It holds the install command, the import path, the props and parts the Figma file defines, rules with token names, and links to the component and each example in Figma.
2. Answer with the imports, the JSX, one sentence of context and the Figma link for each component you use.
3. Use this kit's props and parts, not stock shadcn/ui. This library deliberately differs from it. Where the file is silent, say so instead of filling the gap from stock shadcn.
4. Compose existing parts. A modal is Dialog (or AlertDialog for confirmations). A form is Field plus Input, Textarea, Select, Checkbox, RadioGroup or Switch. A chat is MessageScroller holding Message turns, each with a Bubble, plus Attachment, Marker and Trace for system output.

## Setup

- Add the tokens before any component: `npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/theme.json`. This writes `globals.css` with the light and dark themes.
- Then add components one at a time: `npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/button.json`. Dependencies come along; for example, the sidebar also brings Separator, Skeleton and Tooltip.
- The stack is React 18 or 19 with Tailwind CSS v4. Import components from `@/components/ui/<name>`.
- The file names only the `theme` and `button` registry items. Every other component's `<name>.json` follows that pattern, but it's unconfirmed.
