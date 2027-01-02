# RadioGroup

One choice from a short list where every option stays visible. Based on shadcn/ui RadioGroup.

## States
Default, hover, focus, selected, invalid and disabled.

## Rules
- Use for two to five options. Use `Select` for longer lists.
- Name the group, and label every option.
- Preselect the safest option when there is one, such as the narrowest permission. Leave it empty when the person must decide.

## Accessibility
Tab moves into the group; arrow keys move and select. Point `aria-describedby` at the error.

## Tokens
`--radio-size`, `--radio-dot-size`, `--radio-hit-padding`, `--radio-gap`. The circle stays round in sharp mode so it never reads as a checkbox.
