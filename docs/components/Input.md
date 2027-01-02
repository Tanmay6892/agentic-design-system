# Input

A single line of text, used inside `Field` with a visible label.

## When to use
- Short free text: names, limits, IDs.
- Use `Textarea` for sentences and `Select` for a fixed set of choices.

## Sizes and states
`sm`, `default`, `lg`. Default, hover, focus, filled, read-only, disabled, invalid.

## Content
- Labels are short nouns. A placeholder is an example, never the label.
- An error says how to fix it: "Enter a limit of 0 or more."

## Accessibility
- Match `FieldLabel htmlFor` to the input `id`.
- Point `aria-describedby` at the description or error, and set `aria-invalid` with the error.
- `FieldLabel required` shows the text; also set `required` on the input.

## Tokens
`--input-radius`, `--input-padding-x`, `--input-padding-y`, `--input-height`.
