# Attachment

A file or image, with its upload state. Based on shadcn/ui Attachment.

## States
`state`: `idle`, `uploading`, `processing`, `error`, `done`. Say the state in `AttachmentDescription`; the colour and pulse are not enough.

## Variants
`size`: `default`, `sm`, `xs`. `orientation`: `horizontal`, `vertical`.

## Rules
- `AttachmentTrigger` and `AttachmentAction` need an `aria-label` that names the file.

## Differs from shadcn
Names wrap instead of truncating, and `AttachmentGroup` wraps instead of scrolling sideways.

## Tokens
`--attachment-radius`, `--attachment-padding`, `--attachment-gap`, `--attachment-media-size`, `--attachment-media-size-sm`, `--attachment-media-size-xs`, `--attachment-tile-width`, `--attachment-min-width`.
