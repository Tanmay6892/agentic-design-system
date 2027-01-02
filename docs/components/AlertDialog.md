# Alert Dialog

A decision that must be answered before going on. Based on shadcn/ui AlertDialog.

## Behaviour
Focus starts on Cancel, clicks outside do nothing and Escape cancels. `size="sm"` is for short confirmations.

## Rules
- Name the action and its effect: "Delete 12 records", not "OK".
- Use `ApprovalGate` for approving an agent's plan.
- `AlertDialogAction` closes at once. To wait for a result, call `event.preventDefault()` and control `open`.

## Tokens
`--alert-dialog-radius`, `--alert-dialog-padding`, `--alert-dialog-gap`, `--alert-dialog-max-width`, `--alert-dialog-max-width-sm`, `--alert-dialog-media-size`, `--alert-dialog-scrim-opacity`.
