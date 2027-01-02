# Button

Triggers an action. Keep one `default` button for the main action in a view.

## When to use
- To do something: save, approve, stop, retry.
- Not for navigation, unless it is a `link` variant or `asChild` on a real link.

## Variants
| Variant | Use for |
| --- | --- |
| default | The one main action. |
| outline | Second actions, including Reject beside an approval. |
| secondary | Supporting actions on the page background. It has no visible fill on a card footer. |
| ghost | Toolbar and low-emphasis actions. |
| destructive | Actions that can't be undone. |
| link | Inline navigation styled as text. |

## Sizes and states
`xs`, `sm` (32px), `default` (36px), `lg` (40px) and four icon sizes. Default, hover, pressed, focus, disabled, loading. Long labels wrap.

## Content
Start with a verb and name the object: "Delete 12 records", not "OK".

## Accessibility
- Icon-only buttons need an `aria-label`.
- `loading` keeps focus and ignores repeat clicks. It does not apply with `asChild`.

## Tokens
`--button-radius`, `--button-padding-x`, `--button-padding-y`, `--button-height`, `--button-min-height`.
