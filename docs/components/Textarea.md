# Textarea

Several lines of free text, such as instructions to an agent.

## When to use
- Prompts, reasons, notes.
- Use `Input` when one line is enough.

## States
Default, hover, focus, filled, read-only, disabled, invalid. It grows with its content where the browser supports it, and can be resized by hand.

## Content
Say what a good entry contains in the description, not the placeholder: "Include which records the agent may change."

## Accessibility
Same wiring as `Input`: visible label, `aria-describedby`, `aria-invalid`.

## Tokens
`--textarea-radius`, `--textarea-padding-x`, `--textarea-padding-y`, `--textarea-min-height`.
