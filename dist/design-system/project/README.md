# Agentic design system

Foundations for products where people supervise AI agents. Built on the shadcn/ui token contract.

## Principles
- **Visible agency.** `agent` marks what the machine wrote or is doing. It is never decoration, and never the only signal.
- **Consequence before action.** `warning` asks for review; `destructive` marks what cannot be undone.
- **Calm surfaces.** Neutrals carry the interface, so status colour means something.

## Content
Say what the agent will do, what it affects and whether it can be undone. For example: "Delete 12 draft records. This can't be undone."

## Colour
Use semantic pairs: a fill with its `-foreground`. The build script checks light and dark pairs against WCAG thresholds. That is not a full accessibility audit.

## Type
Geist for interface text, Geist Mono for tool calls and logs. Semantic type tokens pair size, weight and line height; the pairings are a starting proposal.

## Iconography and logo
Icons: Lucide by default (shadcn's default library). There is no logo and there are no built components yet; component tokens exist for button, approval gate and run status.

## Motion
| Token | Duration | Easing | Guidance |
| --- | --- | --- | --- |
| feedback | 120ms | cubic-bezier(0.2, 0, 0, 1) | Use: hover, press and focus changes. Don't: animate layout. |
| enter | 200ms | cubic-bezier(0, 0, 0, 1) | Use: popovers, toasts and new run steps appearing. Don't: delay an approval request. |
| exit | 120ms | cubic-bezier(0.3, 0, 1, 1) | Use: elements leaving. Don't: use for errors that must be read. |
| reveal | 320ms | cubic-bezier(0.2, 0, 0, 1) | Use: expanding a plan or log. Don't: use for frequent updates. |

## Component colour roles
- **approval-gate**: Colour: card / card-foreground surface; warning marks review; destructive only when the action cannot be undone.
- **run-status**: Colour by state: queued=muted-foreground, running=agent, waiting=warning, done=success, failed=destructive, stopped=foreground. Always show the label.
