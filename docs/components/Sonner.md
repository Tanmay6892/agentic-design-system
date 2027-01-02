# Sonner

Short messages about something that already happened. Wraps Sonner, as shadcn/ui does.

## Behaviour
Mount one `Toaster` and call `toast()`. Toasts pause on hover and focus, and Alt+T moves focus to them. Colours follow the tokens.

## Do
- Set `duration: Infinity` for errors and anything with an action
- Offer Undo when the change can be reversed

## Don't
- Don't ask for approval in a toast (use Approval Gate)
- Don't let a toast be the only record of a failure
