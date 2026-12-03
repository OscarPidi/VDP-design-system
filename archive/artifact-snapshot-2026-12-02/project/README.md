VDP System is a Figma UI kit rebuilt on shadcn/ui's real component API. Components are organised by their code API, Figma properties match the code props, and every colour, spacing, radius and type value is a variable with light and dark modes. It covers 60+ components, including an AI-chat set (Bubble, Message, Attachment, Marker, Trace, Code Block, Questionnaire, Message Scroller), with full LTR/RTL support.

**Source of truth:** [VDP System in Figma](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=0-1) · [About the library](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=663-1166) · [Components overview](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2429-55) · [Claude skill page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2688-3905)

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

## Content

- Write UI copy in sentence case, short and plain: "Login to your account", "Share this project?", "Account updated successfully", "Upload failed".
- Titles are one short line. Descriptions are one sentence that says what happens next ("Anyone with the link will be able to view and edit this project.").
- Address the user as "you" and "your". Buttons are verbs: Continue, Cancel, Login, Enable.
- No emoji in UI text. The only emoji appear as user content in Bubble reactions.

## Colour

- The palette is neutral first: Tailwind `neutral` steps carry almost every surface and text colour. The only hue is blue, used for charts, the dark sidebar accent and chat bubbles.
- Use the semantic tokens, never the palette steps: `background`/`foreground` for the page, `card`, `popover`, `primary`, `secondary`, `muted`, `accent` and their `-foreground` partners, plus `border`, `input` and `ring`.
- Destructive is a soft treatment: `destructive-subtle` fill with `text-destructive` text, on buttons, badges and bubbles. Invalid controls get a `text-destructive` border and `focus-ring-destructive`.
- Charts use `chart-1` to `chart-5` (Radix blue 8–12). The sidebar has its own `sidebar-*` set. Overlays dim the page with `background-color` (black at 30%).
- Text contrast passes in both themes except for pairs the file itself sets, which are flagged in their token notes: the dark-mode primary and tinted bubbles, the dark `sidebar-primary`, and `muted-foreground` on `muted`.

## Type

- Inter is the only UI face (`--font-sans`); Geist Mono is for code (`--font-mono`). Both are hosted Google fonts, not bundled files.
- `text-sm-medium` (14/20, 500) is the workhorse: buttons, labels, titles and tabs. `text-sm-regular` is body, inputs and descriptions. `text-xs-medium` is for xs/sm buttons and badges, and `text-xs-regular` for Kbd, toasts and message footers.
- Titles stay small: `text-sm-semibold` for cards and `text-base-medium` for dialogs and sheets. Sizes follow Tailwind's text-xs to text-9xl scale.
- The primary chat bubble is the one place Inter Light (300) appears.

## Spacing, size and shape

- Spacing is Tailwind's 4px scale (`space-0.5` = 2px … `space-96` = 384px). Controls pad `space-2.5` horizontally with a `space-1` icon gap. Cards, dialogs and toasts pad `space-4`.
- Control heights: `control-xs` 24, `control-sm` 28, `control-default` 32, `control-lg` 36. The default button and input are 32px tall.
- Radius scale: `radius-sm` 6 (xs/sm buttons, Kbd), `radius-md` 8 (tabs, select), `radius-lg` 10 (default buttons, inputs, alerts, items), `radius-xl` 14 (cards, dialogs), `radius-2xl` 18 (attachments, toasts), `radius-3xl` 22 (bubbles), `radius-4xl` 26 (badges), `radius-full` (avatars, switches, the "Rounded" option via `rounded-full`).
- Borders are one 1px `border` hairline (`border-width`). Icons stroke at `stroke-width` 2px.

## Depth and states

- Mostly flat: surfaces separate with hairlines, not shadows. Shadows are kept for floating layers (`shadow-lg` on toasts, popovers and menus), `shadow-sm` on the active tab and `shadow-xs` on the native select.
- Hover: filled buttons drop to 80% opacity; outline and ghost controls, toggles and outline items fill with `muted`; menu items fill with `accent`.
- Focus: the border turns `ring` plus `focus-ring` (a 3px ring at 50% neutral) on buttons, toggles, tabs and checks. Inputs, textareas and selects focus with a `ring` border and `shadow-xs` only. Invalid: a `text-destructive` border (`focus-ring-destructive` on checks and textareas). Disabled: 50% opacity.
- Dialog, AlertDialog and Sheet footers are a muted band (`muted` at 50%) with a top hairline. Card footers use solid `muted`.
- Every component has an LTR and an RTL variant. Use logical properties (start/end) so layouts mirror.

## Iconography

- Lucide is the default icon set: 24px grid, 2px stroke, `currentColor`. In code, use `lucide-react`. Size icons with `size-3` to `size-6` (16px inside default controls, 12px in xs/sm buttons and badges).
- The `Icons` asset group holds the 53 Lucide icons the components use, exported from the file.
- The file also carries full [Lucide](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=135-2), [Tabler](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=642-97), [HugeIcons](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1361-5869), [Phosphor](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1528-9) and [Remix](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1603-3) libraries. The kit's plugin can swap the whole file to one of them; if a project does, use that set consistently.
- Put `data-icon="inline-start"` or `"inline-end"` on an icon or spinner inside a Button or Badge so spacing is right.
- There is no logo: VDP System is a kit, not a brand mark. Set the name in plain Inter.

## Components

- **Layout:** [Accordion](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=72-2591), [AspectRatio](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1098-924), [Card](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=72-2721), [Collapsible](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=72-2724), [ScrollArea](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-1985), [Separator](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-1987)
- **Feedback:** [Alert](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=72-2633), [Empty](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1186-3809), [Progress](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-1983), [Skeleton](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-1989), [Spinner](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1196-1174), [Toast](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-2896)
- **Overlays:** [AlertDialog](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=72-2675), [ContextMenu](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-224), [Dialog](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-227), [Drawer](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-228), [DropdownMenu](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-229), [HoverCard](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-231), [Popover](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-1982), [Sheet](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-1988), [Tooltip](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-2904)
- **Chat:** [Attachment](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2360-4588), [Bubble](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2360-4701), [CodeBlock](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2712-2), [Marker](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2360-4844), [Message](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2360-5131), [MessageScroller](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2360-5132), [Questionnaire](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2484-76), [Trace](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2731-3260)
- **Data display:** [Avatar](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=72-2717), [Badge](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=72-2718), [Carousel](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=72-2722), [Chart](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=296-42), [DataTable](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-225), [Item](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1196-923), [Kbd](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1196-1097), [Table](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-2898)
- **Navigation:** [Breadcrumb](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=101-2), [Command](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-223), [Menubar](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-1979), [NavigationMenu](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-1980), [Pagination](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-1981), [Sidebar](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=269-32), [Tabs](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-2899)
- **Actions:** [Button](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=72-2719), [ButtonGroup](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1185-1979), [Toggle](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-2902)
- **Forms:** [Calendar](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=72-2720), [Checkbox](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=72-2723), [Combobox](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-187), [DatePicker](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-226), [Field](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1188-4205), [Input](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-1977), [InputGroup](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1188-5363), [InputOTP](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=101-698), [Label](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-1978), [NativeSelect](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1254-65), [RadioGroup](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-1984), [Select](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-1986), [Slider](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-2895), [Switch](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-2897), [Textarea](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=73-2900)

## Blocks and charts in the file

- Blocks: [Featured](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1088-8216), [Sidebar](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1088-8217), [Login](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1088-8218), [Signup](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1196-1299).
- Charts (Recharts, themed by `chart-1` to `chart-5`): [Area](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=201-20), [Bar](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=201-21), [Line](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=201-22), [Pie](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=201-23), [Radar](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=201-24), [Radial](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=257-13124), [Tooltip](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=201-26).

## Not synced

- Code: the Figma file holds no component source. Props, parts and examples here come from its component properties and the notes on each page. Exact export names for the AI-chat set come from their registry items.
- The file has its own Tailwind and Radix colour sets, the Tailwind width, height and size scales, and 10 collections linked from other libraries. Only the steps the semantic tokens use are in `tokens.json`.
- Every component has a working preview. Hover, focus and disabled states follow the file; menus, selects, comboboxes, date pickers, sliders, dialogs, sheets, drawers, accordions, carousels, tables and the chat components respond to the pointer and keyboard. This behaviour is a recreation from the Figma file (`components/bundle.js`), not the kit's source.


---

## Consuming this system (generated — do not edit)

Every path named below is under `project/` in this design system: read `project/api/tokens.md`, not `api/tokens.md`.

`components/bundle.js` defines `window.VDP` (62 components); `components/bundle.css` is its stylesheet; `tokens.css` is every token as a CSS variable plus `@font-face` for the fonts. `components/bundle.css` reads its variables from `tokens.css`. Build any UI by mounting these components; never hand-build a control or draw an icon the system provides.

- **Standalone page:** inline `tokens.css` and `components/bundle.css` in a `<style>`, then `components/bundle.js` as a classic script (a file containing `</style`, `</script` or `<!--` breaks an inline element: write the sequence `<\/style`, `<\/script` or `\x3C!--` in your copy, or load that file by URL).
- **Design canvas:** bring `tokens.css`, `components/bundle.css` and `components/bundle.js` onto the canvas in full, as the canvas type’s design-system components reference says (a server-side copy first where it offers one); in each artboard that uses this system, right after the `support.js` line, load `tokens.css` first, then the stylesheet, then the script; mount with `<x-import component-from-global-scope="VDP.<Comp>" …>`.
- **Slides deck, or any surface that cannot run the bundle:** tokens only — the values are on `api/tokens.md`; the deck takes `tokens.json` by file path for its colour pickers.

**Read, per thing:** a component’s props, parts and examples: `api/components/<Comp>.md`; token values: `api/tokens.md`; stored assets and their paths: `api/assets/<Group>.md`. After this README, fetch the cards and fonts you need in ONE message as parallel calls — none depends on another.

**Two rules.** Before you use a thing — a component, a token group, an icon, an asset — read its card from the index below; a value you did not read from a card is a guess. `tokens.json`, `manifest.json` and `design-system.json` are sources for tools: hand them over. `components/<Comp>/README.md` and `assets/<Group>/README.md` are the long-form second read a card links to; `SKILL.md` and `artifact-type/` beside them are authoring guidance, not needed to consume the system.

## Index (generated — do not edit)

**Tokens**

- `api/tokens.md` — Every token: surface, text, fill, border, chart, palette, type, spacing, radius, shadow, control-height, border-width. (21.5k)

**Icons and assets**

- `api/assets/Icons.md` — 53 files, by asset id. (5.0k)

**Components** (`api/components/<Comp>.md`, 62)

- **Layout**: `Accordion` — Stacked headings that each expand to reveal a section of content · `AspectRatio` — Holds media at a fixed width-to-height ratio · `Card` — A bordered surface with header, content and a muted footer · `Collapsible` — Shows and hides one region of content behind a trigger · `ScrollArea` — A scroll container with styled scrollbars · `Separator` — A horizontal or vertical divider
- **Feedback**: `Alert` — An inline callout for a status message, with an optional icon, description and action button · `Empty` — An empty state with media, title, description and actions · `Progress` — A bar showing how far a task has progressed · `Skeleton` — A placeholder block shown while content loads · `Spinner` — A spinning loader icon for pending states · `Toast` — A brief notification that appears and dismisses itself
- **Overlays**: `AlertDialog` — A modal that interrupts to ask for a decision; it cannot be dismissed by clicking outside · `ContextMenu` — A right-click menu of actions, with submenus, checkboxes, radios and shortcuts · `Dialog` — A modal window over the page, with header, scrollable body and a muted footer · `Drawer` — A panel that slides in from a screen edge; doubles as a responsive dialog on mobile · `DropdownMenu` — A menu of actions opened from a button · `HoverCard` — A preview card shown when a pointer rests on a link · `Popover` — Rich floating content anchored to a trigger · `Sheet` — A side panel built on Dialog for content that complements the page · `Tooltip` — A short label shown on hover or focus, optionally with a keyboard shortcut
- **Chat**: `Attachment` — A file or image chip with media, title and description, used in chat composers and messages · `Bubble` — A chat message bubble with six variants, grouping, reactions and collapsible long content · `CodeBlock` — Displays code, terminal output or diffs, with optional header, line numbers, highlights and copy action · `Marker` — An inline status line, system note or labelled separator inside a conversation · `Message` — One turn in a conversation: optional avatar, header, bubble content, footer and actions · `MessageScroller` — The chat scroll container: anchors turns, follows streaming output and loads history without jumping · `Questionnaire` — A multi-step survey with single, multiple, freeform and skippable questions and keyboard shortcuts · `Trace` — Rows for reasoning steps, tool calls, sources and commits in an AI turn
- **Data display**: `Avatar` — A round user image with a fallback, an optional status or icon badge, and stacked groups with a count · `Badge` — A small pill label for status or metadata · `Carousel` — A swipeable row (or column) of slides built on Embla · `Chart` — Recharts-based charts themed with the chart-1 to chart-5 tokens · `DataTable` — A TanStack Table pattern built from Table: sorting, filtering, selection and pagination · `Item` — A flexible row with media, title, description and actions, for lists and settings · `Kbd` — Shows a key or key combination · `Table` — A responsive table with header, body, footer and row actions
- **Navigation**: `Breadcrumb` — Shows where the current page sits in a hierarchy of links · `Command` — A searchable command menu with groups and keyboard shortcuts · `Menubar` — A persistent desktop-style menu bar · `NavigationMenu` — Top-level site navigation with dropdown content panels · `Pagination` — Previous, next and numbered page links · `Sidebar` — The app sidebar: header, groups, menu buttons, sub-items and collapsed state · `Tabs` — Switches between panels shown one at a time, as pills or underlined
- **Actions**: `Button` — The primary action control, in six variants and four sizes, with icon, spinner, kbd and rounded options · `ButtonGroup` — Joins related buttons, inputs or selects into one segmented control · `Toggle` — A two-state button, alone or joined into a ToggleGroup
- **Forms**: `Calendar` — A month grid for picking a date or range, with booked, disabled and week-number states · `Checkbox` — A two-state check control, usually paired with a label and description inside a Field · `Combobox` — A text input with a filtered suggestion list; supports multiple selection as chips · `DatePicker` — A Popover plus Calendar pattern for a single date, a range, presets or time · `Field` — Composes a label, a control, a description and an error into one accessible form field · `Input` — A single-line text input · `InputGroup` — Wraps an input or textarea with addons: icons, text, buttons, kbd or a spinner · `InputOTP` — A segmented one-time-password input with paste support · `Label` — An accessible label tied to a control · `NativeSelect` — A styled native select element · `RadioGroup` — A set of options where exactly one can be selected · `Select` — A custom dropdown for choosing one value from a list · `Slider` — Picks a value or range by dragging a thumb along a track · `Switch` — An on/off toggle for settings that apply immediately · `Textarea` — A multi-line text input
