# RunStatus

Shows the state of one agent run and offers Stop while it can still be stopped.

## States
| Status | Label | Meaning |
| --- | --- | --- |
| queued | Queued | Not started. |
| running | Running | The agent is acting. |
| waiting | Waiting on you | A person must act. |
| done | Done | Finished. |
| failed | Failed | Ended with an error. Say why in `detail`. |
| stopped | Stopped | A person or rule ended it. |

## Rules
- Pass `onStop` for every run that can be interrupted. Stop shows only for queued, running and waiting.
- `detail` says what is happening now, not how the system works.
- Never show the colour or icon without the label.

## Accessibility
The status is a live region. After Stop, focus moves to the status.

## Tokens
`--run-status-gap`, `--run-status-radius`, `--run-status-icon-size`.
