# Message Scroller

A conversation that follows new messages and stops following when the reader scrolls up. Based on shadcn/ui MessageScroller, built on `@shadcn/react`.

## Parts
`MessageScrollerProvider` (set `autoScroll`), `MessageScroller`, `MessageScrollerViewport`, `MessageScrollerContent`, one `MessageScrollerItem` per turn and `MessageScrollerButton`.

## Rules
- Give the parent a height.
- Give the viewport an `aria-label`.
- Set `scrollAnchor` on the turn that should stay at the top when a reply starts.

## Accessibility
The viewport takes focus so it can be scrolled with the keyboard. The jump button is hidden when there is nothing further.

## Tokens
`--message-scroller-gap`, `--message-scroller-button-offset`.
