# Trace

The steps an agent takes: reasoning, tool calls, sources and plans. Based on shadcn/ui Trace, with Collapsible underneath.

## Parts
`Trace`, `TraceLine`, `TraceIcon`, `TraceTitle`, `TraceDescription`, `TraceCollapsible`, `TraceCollapsibleTrigger`, `TraceCollapsibleContent`.

## Status
| Status | Use for | Title |
| --- | --- | --- |
| none | Done | "Searched the finance folder" |
| running | In progress | "Matching invoices" |
| error | Failed | "Failed to open March.xlsx" |
| pending | Not started | "Update payment status" |

## Rules
- Put the status in the title and icon, not only in colour.
- Write a sentence that says what happened, not a file or function name alone.
- Wrap a line in a trigger or link to make it act. A line on its own is text.

## Accessibility
`Trace` adds no roles. An expandable line is a button with `aria-expanded`; `TraceIcon` is hidden. Status changes are not announced: use `RunStatus` for that.

## Differs from shadcn
Titles wrap instead of truncating. A running line marks its icon in `agent` instead of shimmering. Pending text is not faded, to keep contrast. Expanding has no animation.

## Tokens
`--trace-radius`, `--trace-gap`, `--trace-row-height`, `--trace-icon-size`, `--trace-indent`.
