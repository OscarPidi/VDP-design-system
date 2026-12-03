# MessageScroller

The chat scroll container: anchors turns, follows streaming output and loads history without jumping.

**In Figma:** [Message Scroller page](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2360-5132)

## Install and import

```bash
npx shadcn@latest add https://raw.githubusercontent.com/Sitsiilia/shadcn-figma/refs/heads/main/public/r/message-scroller.json
```

The file only spells out the `theme` and `button` registry items; `message-scroller.json` follows that naming pattern but is unconfirmed. Install the tokens (`theme.json`) first. Import from `@/components/ui/message-scroller` (the shadcn CLI default alias).

## Examples in the file

- [Anchoring Turns](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-22552)
- [Group Chat](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-22553) — In a group chat, the turn boundary is more specific than "the user message". It is often the message that asks the model to respond, or a marker like "Marcus joined the chat". Typing indicators and history controls usually should not anchor. Because anchoring is role-independent, you can anchor a marker just as easily as a message.
- [Keeping Context Visible](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-22554) — When a new turn starts, it should still feel like part of the same continuous thread. scrollPreviousItemPeek keeps a slice of the previous item visible above the anchor, so the reader keeps their context instead of feeling like the conversation restarted on a blank page. Adjust the peek amount in the example below to see how it affects the conversation.
- [Following the Live Edge](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-22555) — When the reader is at the live edge, either because they stayed there or returned there, autoScroll keeps streamed replies in view as they grow. Scrolling away from the live edge releases the view, whether by wheel, touch, keyboard scroll keys, or dragging the scrollbar. An explicit message jump releases it too. New chunks can then arrive without moving the reader.
- [Opening Saved Threads](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-22558)
- [Loading Earlier Messages](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-22559) — Loading earlier messages should not move the conversation the reader is already looking at. When older rows are prepended above the current transcript, MessageScrollerViewport preserves the visible row so the reader stays in the same place while history loads above them. This is enabled by default through preserveScrollOnPrepend.
- [Animating New Messages](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-22560)
- [Jumping to Messages](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-22568) — Search results, permalinks, outline items, and toolbar buttons often need to drive the transcript from outside the message list. Use useMessageScroller for those controls. Because the hooks read from MessageScrollerProvider, they work in any component inside the provider, including controls rendered outside the MessageScroller frame.
- [Tracking the Reader's Position](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-22569) — Use useMessageScrollerVisibility to track the reader's position in the conversation. A common example is a table-of-contents or a jump menu that highlights the current anchored turn.
- [Reading Scroll State](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=2463-22579) — Use useMessageScrollerScrollable when you need scroll state in JavaScript, such as a status indicator or a custom "jump to latest" control. It reports which edges the viewport can still scroll toward; "at the start/end" is the negation (!start / !end), and "scrollable at all" is start || end. For styling the scroller itself, prefer the data-scrollable attribute.
