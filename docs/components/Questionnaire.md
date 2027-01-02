# Questionnaire

The questions an agent asks before it acts, one at a time. Based on shadcn/ui Questionnaire, built on `@shadcn/react`.

## Behaviour
Single or `multiple` choice, free text, required or skippable items, and progress. It is a `form`: read the answers from `FormData` in `onSubmit`. Pass `items` to render on the server.

## Rules
- Ask only what changes the result.
- Let people skip anything that has a sensible default, and say what it is.
- Saving, cancelling and branching belong to the page around it.

## Tokens
`--questionnaire-gap`, `--questionnaire-choice-radius`, `--questionnaire-choice-padding`, `--questionnaire-indicator-size`, `--questionnaire-dot-size`, `--questionnaire-input-height`.
