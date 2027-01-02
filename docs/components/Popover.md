# Popover

A small non-modal panel anchored to its trigger. Based on shadcn/ui Popover.

## Behaviour
Opens on click. Escape or a click outside closes it and focus returns to the trigger. Link `PopoverTitle` and `PopoverDescription` to the content with `aria-labelledby` and `aria-describedby`.

## Do
- Use for a few related controls or details
- Keep it short

## Don't
- Don't use for a decision that must be answered (use Alert Dialog)
- Don't put a hover hint here (use Tooltip)
