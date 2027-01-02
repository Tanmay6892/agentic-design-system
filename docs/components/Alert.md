# Alert

An inline message about the page or a task. Based on shadcn/ui Alert.

## Variants
| Variant | Use for |
| --- | --- |
| default | A neutral note. |
| info | Something worth knowing. |
| success | A task that finished. |
| warning | Something a person should review. |
| destructive | A failure, or a loss that cannot be undone. |

## Rules
- Put an icon first in every variant except a neutral note. Colour is never the only signal.
- Say what happened, what it affected and what to do next. Put the next step in `AlertAction`.
- Use `ApprovalGate` when the agent is waiting for a decision.

## Accessibility
Static messages have no live role. Set `announce` when the alert appears after load: destructive is announced at once, others politely.

## Differs from shadcn
Adds `info`, `success` and `warning`. `role` is set only with `announce`; shadcn always sets `role="alert"`. `AlertAction` sits below the text.

## Tokens
`--alert-radius`, `--alert-padding`, `--alert-gap`, `--alert-icon-size`.
