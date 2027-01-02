# Select

Picks one value from a known list.

## When to use
- Five to about fifteen options.
- Use radio buttons for fewer, and a searchable combobox for more. Neither is built yet.

## Anatomy
`Select`, `SelectTrigger`, `SelectValue`, `SelectContent`, `SelectGroup`, `SelectLabel`, `SelectItem`, `SelectSeparator`.

## Sizes and states
`sm`, `default`, `lg`. Placeholder, selected, hover, focus, open, disabled, disabled option, invalid.

## Content
Order options by likely use. Don't preselect a risky default, such as the widest permission.

## Accessibility
- Give the trigger an `id` that a `FieldLabel` points to.
- Arrow keys move, typing jumps, Enter selects, Escape closes.

## Tokens
`--select-radius`, `--select-height`, `--select-padding-x`, `--select-content-padding`, `--select-item-height`, `--select-max-height`.
