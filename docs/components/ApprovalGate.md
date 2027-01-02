# ApprovalGate

Holds an agent action until a person approves or rejects it.

## When to use
- Before an action that changes data, spends money or contacts someone.
- Not for routine reads. Too many gates teach people to click through.

## Anatomy
Title (the action), `affects`, `reversibility`, optional evidence as children, Reject then confirm.

## States
Pending, submitting, failed (`error`, back to pending), approved, rejected.

## Rules
- `irreversible`: warning border, review label, consequence in `destructive`, and no primary button.
- The safe choice comes first.
- `confirmLabel` names the action: "Send 40 emails", not "Approve".
- Never approve by default or on a timeout.

## Accessibility
A labelled group. After a decision, focus moves to the result. Set `headingLevel` to fit the page.

## Tokens
`--approval-gate-radius`, `--approval-gate-padding`, `--approval-gate-gap`, `--approval-gate-max-width`.
