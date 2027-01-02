# Card

A container for one object or one decision.

## Anatomy
`CardHeader` (title, description, action), `CardContent`, `CardFooter`.

## Variants and states
- `size`: `default` or `sm` for lists.
- `interactive` with `asChild` on a link or button: hover, focus, pressed. Put no other controls inside.
- `selected`: 2px edge. Also set `aria-pressed` or `aria-current`.
- Loading, empty and error are compositions: say what is happening and offer the next action.

## Do and don't
- Do use `outline` for the second action in a footer.
- Don't nest cards to show hierarchy.

## Accessibility
Put the right heading level inside `CardTitle`.

## Tokens
`--card-radius`, `--card-padding`, `--card-padding-sm`, `--card-gap`.
