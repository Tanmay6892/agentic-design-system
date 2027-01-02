# Dialog

A modal that blocks the page until the person answers or dismisses it.

## When to use
- A short task or a confirmation that must happen now.
- Not for an approval that sits in a run timeline. Use `ApprovalGate`.

## Variants and states
- Default: closes with Escape, the scrim or the close button.
- `alert`: no close button, scrim clicks ignored, Escape cancels.
- `busy`: nothing closes it. Also disable Cancel and set `loading` on confirm.
- Failed: stay open and say what did and did not happen.

## Content
The title asks the question; the description states the consequence.

## Accessibility
`DialogTitle` is required. Focus is trapped and returns to the trigger.

## Tokens
`--dialog-radius`, `--dialog-padding`, `--dialog-gap`, `--dialog-max-width`, `--dialog-scrim-opacity`.
