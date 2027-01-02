# Message

One turn in a conversation: who spoke, what they said, when. Based on shadcn/ui Message.

## Parts
`MessageGroup` holds consecutive turns. `Message` takes `align="end"` for the person's own turns and holds `MessageAvatar`, `MessageContent`, `MessageHeader` and `MessageFooter`.

## Rules
- Name the author in `MessageHeader`. Side and avatar alone do not say who spoke.
- Say when an agent wrote it.

## Accessibility
An avatar image that repeats the name takes `alt=""`.

## Tokens
`--message-gap`, `--message-avatar-size`.
