# Progress

How much of a task is done. Based on shadcn/ui Progress.

## States
`value` from 0 to `max`. Pass `value={null}` when the amount is unknown.

## Rules
- Use only a measured amount. Never animate a made-up percentage for an agent.
- Show the count in text, such as "120 of 240".
- Use `RunStatus` for the state of a run; progress does not say it failed or stopped.

## Accessibility
Name it with `aria-label` or `aria-labelledby`.

## Differs from shadcn
The fill respects `max`, and an unknown amount shows a pulsing segment.

## Tokens
`--progress-height`, `--progress-radius`.
