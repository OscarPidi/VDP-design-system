// Hand-written usage rules per component, grounded in the Figma file's variant matrices,
// bound variables and the notes written on each page. Markdown.
module.exports = {
Button: `## Rules
- Sizes map to heights: \`xs\` 24px, \`sm\` 28px, \`default\` 32px, \`lg\` 36px (\`control-*\` tokens). This kit's default is 32px, not stock shadcn's 36px.
- Corners: \`xs\`/\`sm\` use \`radius-sm\` (6px); \`default\`/\`lg\` use \`radius-lg\` (10px). The file's "Rounded" axis is \`className="rounded-full"\`.
- Padding is \`space-2\` (xs) or \`space-2.5\` (sm and up), with a \`space-1\` gap. Text is \`text-xs-medium\` for xs/sm and \`text-sm-medium\` for default/lg.
- Variants: \`default\` = \`primary\` on \`primary-foreground\`; \`outline\` = \`background\` with a \`border\` hairline; \`secondary\`; \`ghost\` (transparent until hovered); \`destructive\` = \`destructive-subtle\` fill with \`text-destructive\` text, not a solid red; \`link\`.
- Hover: default, secondary and destructive drop to 80% opacity; outline and ghost fill with \`muted\`. Focus: the border turns \`ring\` and \`focus-ring\` shows (destructive uses \`focus-ring-destructive\`). Disabled: 50% opacity.
- Icons: put \`data-icon="inline-start"\` or \`data-icon="inline-end"\` on the icon (or on a \`<Spinner />\`) so spacing is right. Icon-only buttons are the Icon Button set: 24, 28, 32, 36px squares.
- To make a link look like a button, use \`asChild\`.
- To group buttons, use ButtonGroup.

\`\`\`tsx
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { ArrowUpRight } from "lucide-react"

<Button>Button</Button>
<Button variant="outline" size="sm">
  Open <ArrowUpRight data-icon="inline-end" />
</Button>
<Button variant="secondary" disabled>
  <Spinner data-icon="inline-start" /> Saving
</Button>
<Button variant="outline" className="rounded-full">Rounded</Button>
<Button asChild><a href="/login">Login</a></Button>
\`\`\``,
ButtonGroup: `## Rules
- Children take \`Position\` Left / Middle / Right (or Top / Bottom vertical): only the outer corners round; inner edges stay square and share one \`border\` hairline.
- Variants available in a group: outline, secondary, ghost. Sizes sm, default, large (28/32/36px).
- Nest ButtonGroups to get spaced clusters; put Input, InputGroup, Select or DropdownMenu triggers inside a group to fuse them with buttons.`,
Badge: `## Rules
- A pill: \`radius-4xl\`, padding \`space-0.5\` × \`space-2\`, \`space-1\` gap, \`text-xs-medium\`, 22px tall.
- Variants: \`default\` (primary), \`secondary\`, \`destructive\` (\`destructive-subtle\` + \`text-destructive\`), \`outline\` (\`border\` hairline), \`ghost\`.
- Optional left/right icon; a \`<Spinner />\` can sit inside for a pending status.

\`\`\`tsx
import { Badge } from "@/components/ui/badge"
<Badge variant="secondary">Secondary</Badge>
\`\`\``,
Input: `## Rules
- 32px tall (\`control-default\`), \`radius-lg\`, \`background\` fill, \`border\` hairline, padding \`space-1\` × \`space-2.5\`, \`text-sm-regular\`; placeholder in \`muted-foreground\`.
- States: focus turns the border \`ring\` with \`shadow-xs\` (no 3px ring on inputs); invalid (\`aria-invalid\`) turns the border \`text-destructive\` with \`shadow-xs\`; disabled is 50% opacity on an \`input\` fill at 50%.
- Wrap in a Field with a FieldLabel and FieldDescription. Labels are \`text-sm-medium\`; descriptions \`text-sm-regular\` in \`muted-foreground\`. FieldLabel can carry an asterisk, a Badge or an action link.
- For icons, text or buttons inside the box use InputGroup, not padding hacks. "Rounded" = \`rounded-full\`.`,
Textarea: `## Rules
- Same surface as Input (\`radius-lg\`, \`border\`, \`background\`), padding \`space-2\` × \`space-2.5\`, 64px minimum height, with a resize grip at 50% opacity.
- Invalid: \`text-destructive\` border plus \`focus-ring-destructive\`.`,
Field: `## Rules
- A Field stacks FieldLabel, the control, FieldDescription and FieldError. Use FieldSet/FieldLegend for groups and FieldGroup to stack fields.
- For disabled fields add \`data-disabled\` on the Field as well as \`disabled\` on the control.
- "Choice card" = a Field wrapped around a checkbox, radio or switch that renders as a bordered selectable card.`,
Checkbox: `## Rules
- 16px box, 4px corners. Unchecked: \`background\` + \`border\`. Checked: \`primary\` fill with a 14px Lucide \`check\`. Focus: \`ring\` border + \`focus-ring\`.
- Invalid: \`text-destructive\` border + \`focus-ring-destructive\`. Disabled: \`disabled\` prop and \`data-disabled\` on the parent Field.
- Always label it through a Field (label + optional description).`,
RadioGroup: `## Rules
- 16px circle (\`radius-full\`). Checked: \`primary\` fill with an 8px \`primary-foreground\` dot.
- Invalid: \`text-destructive\` border + \`focus-ring-destructive\`. Use FieldSet for the group label; "Choice card" for bordered options.`,
Switch: `## Rules
- Two sizes: Small 24×14 and Default 32×18; 1px inset, \`radius-full\`.
- Off track is \`input\`, on track is \`primary\`; thumb \`background\`. Focus adds a 1px \`ring\` stroke (no 3px ring). Invalid adds a \`text-destructive\` stroke.
- Use for settings that apply immediately; use Checkbox when a submit is needed.`,
Card: `## Rules
- Surface \`card\`, \`border\` hairline, \`radius-xl\`. Header and content pad \`space-4\` horizontally.
- CardTitle is \`text-sm-semibold\`; CardDescription \`text-sm-regular\` in \`muted-foreground\`. The header can hold a CardAction (button or badge) or an image.
- CardFooter is a \`muted\` band with a top \`border\` and \`space-4\` padding; footer buttons go full width.
- \`size="sm"\` tightens spacing. Put an image before CardHeader for an image card.`,
Dialog: `## Rules
- Content surface \`background\` with \`border\` and \`radius-xl\`; overlay \`background-color\` (black 30%).
- DialogTitle is \`text-base-medium\` in \`popover-foreground\`; DialogDescription \`text-sm-regular\` in \`muted-foreground\`. Close is a Lucide \`x\` in the header.
- DialogFooter is a muted band (\`muted\` at 50%) with a top \`border\`, \`space-4\` padding, \`space-2\` gap; the primary button comes first in LTR, the outline Cancel after.
- Options in the file: custom close button, no close button (\`showCloseButton={false}\`), sticky footer, scrollable content.

\`\`\`tsx
import { Button } from "@/components/ui/button"
import {
  Dialog, DialogClose, DialogContent, DialogDescription,
  DialogFooter, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog"

<Dialog>
  <DialogTrigger asChild><Button variant="outline">Open</Button></DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Login to your account</DialogTitle>
      <DialogDescription>Enter your email below to login to your account</DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <Button>Login</Button>
      <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
    </DialogFooter>
  </DialogContent>
</Dialog>
\`\`\``,
AlertDialog: `## Rules
- 320px wide, \`radius-xl\`, \`border\`, gap \`space-4\`. The header pads \`space-4\` and can show Media (an icon tile) above the title.
- The footer matches Dialog's muted band. Sizes: default and \`sm\`; a destructive version uses the destructive Button for the confirm action.`,
Alert: `## Rules
- \`card\` surface, \`border\` hairline, \`radius-lg\`, padding \`space-2\` × \`space-2.5\`, \`space-2\` gap; a 16px Lucide icon sits beside AlertTitle.
- Variants: \`default\` and \`destructive\` (destructive text colour). An optional action button sits at the end.`,
Tabs: `## Rules
- Two styles: default (segmented pills; the selected tab is \`background\` with \`shadow-sm\`) and line, set with \`variant="line"\` on TabsList (the Figma axis calls it Underline). Vertical tabs use \`orientation="vertical"\`.
- Tab triggers: padding \`space-1\` × \`space-2.5\`, \`space-1.5\` gap, \`radius-md\`, \`text-sm-medium\`; unselected text \`muted-foreground\`, selected \`foreground\`. They can hold an icon and a Badge.`,
Tooltip: `## Rules
- \`primary\` surface with \`primary-foreground\` \`text-sm-regular\`, padding \`space-2\` × \`space-3\`, with an arrow. Placement top, bottom, left or right.
- Can show a Kbd at the start or end for a shortcut.`,
Avatar: `## Rules
- Sizes: \`sm\` 24px, \`default\` 32px, \`lg\` 40px; always \`radius-full\`.
- AvatarBadge sits bottom-right: a status dot or an icon. AvatarGroup overlaps avatars; AvatarGroupCount ends the group with "+3" or an icon.`,
Bubble: `## Rules
- Padding \`space-2.5\` × \`space-3\`, \`radius-3xl\`, \`text-sm-regular\`.
- Variants: primary (\`bubble-primary\` + \`primary-foreground\`, set in Inter Light), secondary and muted (\`secondary\`), tinted (\`bubble-tinted\` + \`foreground\`), outline (\`border\` hairline), destructive (\`destructive-subtle\` + \`text-destructive\`).
- Reactions attach as a \`muted\` pill with a 3px \`card\`-coloured ring at the bubble's edge. Long content collapses behind "Show more". Bubbles group with tightened corners and can carry a tooltip or popover.
- Watch dark mode: primary and tinted bubbles keep their light fills, so their text fails contrast there (see the tokens).`,
Message: `## Rules
- A Message lines up avatar, MessageHeader (\`text-sm-regular\`, \`muted-foreground\`, \`space-3\` inset), the content (usually a Bubble), and a MessageFooter: text (\`text-xs-regular\`) or a row of ghost icon buttons (copy, retry…).
- Align user turns to the end and assistant turns to the start. Attachments sit above the bubble.`,
Attachment: `## Rules
- Horizontal: \`card\` surface, \`border\`, \`radius-2xl\`, \`space-2\` padding and gap; 40px \`muted\` media tile, title \`text-sm-medium\`, description \`muted-foreground\`. Vertical orientation stacks media above the text.
- Media sizes Large / Medium / Small; a Destructive state flags a failed upload. An optional remove button sits at the end.`,
Marker: `## Rules
- A single 20px row: hairline \`border\` rules either side, optional 16px icon, \`text-sm-regular\` in \`muted-foreground\`.
- Variants in the file: status, shimmer (in progress), separator, bordered row, with icon, with links and buttons.`,
Kbd: `## Rules
- 20px tall (min 20px wide), \`muted\` fill, \`radius-sm\`, padding \`space-1\`, \`text-xs-regular\` in \`muted-foreground\`. Combine with KbdGroup, and place inside Button, Tooltip or InputGroup.`,
Spinner: `## Rules
- Lucide \`loader-circle\` at \`stroke-width\`; sizes 12, 16, 20, 24px (\`size-3\` to \`size-6\`). Inside a Button or Badge add \`data-icon="inline-start"\` or \`"inline-end"\`.`,
Toggle: `## Rules
- Same geometry as Button: sm 28px, default 32px, large 36px; padding \`space-2.5\`. Variants \`outline\` and \`ghost\`; On and hover share one look, a \`muted\` fill. Focus: \`ring\` border + \`focus-ring\`. Disabled: 50% opacity.
- In a ToggleGroup, positions Left / Middle / Right (or Top / Bottom vertically) square the inner corners; set \`spacing\` to separate them.`,
Item: `## Rules
- Variants \`outline\` (border), \`default\` and \`muted\`; sizes \`default\`, \`sm\` and \`xs\` (the Figma set shows Default and Extra small). Padding \`space-2.5\` × \`space-3\`, \`radius-lg\`.
- ItemTitle \`text-sm-medium\`, ItemDescription \`text-sm-regular\` in \`muted-foreground\`; media can be an icon, Avatar or image; actions sit at the end. Media goes in ItemMedia with \`variant="icon" | "avatar" | "image"\`. Use ItemGroup for lists, ItemHeader for image-topped cards and \`asChild\` to render an item as a link.`,
NativeSelect: `## Rules
- 36px tall, \`radius-md\`, \`border\`, \`shadow-xs\`, padding \`space-2\` × \`space-2.5\`, Lucide \`chevron-down\`. Invalid: \`text-destructive\` border. Supports option groups.`,
Toast: `## Rules
- \`popover\` surface, \`border\`, \`radius-2xl\`, \`shadow-lg\`, padding \`space-4\`, gap \`space-3\`, 382px wide; a close icon button (28px) at the end.
- Types: default, success, info, warning, error and promise.`,
Skeleton: `## Rules
- \`accent\` fill; text lines 16px tall, avatars 40px round, cards \`radius-md\`. Mirror the layout of the content that will load.`,
Separator: `## Rules
- A 1px \`border\`-coloured line, horizontal or vertical.`,
Trace: `## Rules
- One TraceLine per step: icon, title, description and a diff stat (e.g. "+48 −12"). Default: title \`text-sm-medium\` in \`muted-foreground\`, stat \`muted-foreground\` at 70%. Hover: title turns \`foreground\`. Destructive: title and stat \`text-destructive\`. Lines group, collapse and open to show sources, reasoning or tool output.`,
CodeBlock: `## Rules
- Mono text (\`mono-sm\`), optional header with a file title and actions (copy), line numbers, highlighted lines, diff colouring, wrap and max-height with "Show more". A destructive version shows failing output.`,
Sidebar: `## Rules
- \`sidebar\` surface with \`sidebar-border\`; hover \`sidebar-accent\`; active \`sidebar-primary\`. Parts: SidebarHeader (collapsible), SidebarGroupLabel, SidebarMenuButton (icon, badge, checkbox, trigger icons), SidebarMenuSubButton.
- Installing the sidebar also brings Separator, Skeleton and Tooltip.`,
};
