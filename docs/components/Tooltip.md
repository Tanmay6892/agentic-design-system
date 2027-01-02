# Tooltip

A short hint shown on hover or keyboard focus. Based on shadcn/ui Tooltip.

## Setup
Wrap the app, or the area, in `TooltipProvider`.

## Rules
- The trigger is focusable and has its own name; an icon button keeps its `aria-label`.
- Never put actions or essential information in a tooltip. It does not appear on touch screens.
- A disabled button gets no tooltip; explain it in text.

## Accessibility
Escape dismisses it, and the pointer can move onto it.

## Tokens
`--tooltip-radius`, `--tooltip-padding-x`, `--tooltip-padding-y`, `--tooltip-max-width`.
