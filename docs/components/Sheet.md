# Sheet

A modal panel from an edge, for detail that keeps the page in view behind it. Based on shadcn/ui Sheet.

## Behaviour
Focus moves in and is trapped, Escape closes, focus returns to the trigger. `side` is right, left, top or bottom. Every sheet needs a `SheetTitle` and a `SheetDescription`.

## Do
- Use for run details, sources or record editing
- Keep the actions in `SheetFooter`

## Don't
- Don't stack sheets
- Don't use for a yes or no question
