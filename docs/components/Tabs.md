# Tabs

Switches between views of the same object. Based on shadcn/ui Tabs.

## Variants
`default` is a segmented track. `line` is underlined, for page-level sections. Both work with `orientation="vertical"`.

## Rules
- Name the list with `aria-label`.
- Keep labels to one or two words. Tabs wrap onto a new line rather than scroll out of sight.
- Do not use tabs for steps that must happen in order.
- Never hide an approval inside a tab the person has not opened.

## Server Components
To call `tabsListVariants()` on the server, import it from `tabs-variants`, not from `tabs`.

## Accessibility
Arrow keys move between tabs and show the panel; Tab moves into the panel.

## Tokens
`--tabs-radius`, `--tabs-height`, `--tabs-padding-x`, `--tabs-list-padding`, `--tabs-gap`, `--tabs-indicator`.
