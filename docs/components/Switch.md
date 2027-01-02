# Switch

Turns one setting on or off, effective at once.

## When to use
- Settings with no submit button.
- Use `Checkbox` inside a form that is submitted, and for consent.

## States
Off, on, hover, focus, disabled, loading. `loading` keeps focus and ignores toggles while the change is saved; leave `checked` on the old value until it succeeds.

## Content
Label the thing being switched ("Auto-approve reads"), and don't change the label with the state.

## Accessibility
Role `switch` with a visible label. Space and Enter toggle it. The target is 28px tall.

## Do and don't
Don't use a switch to grant a risky permission without a confirmation.

## Tokens
`--switch-radius`, `--switch-width`, `--switch-height`, `--switch-thumb`, `--switch-hit-padding`.
