---
name: agentic-ds
description: House rules for this design system. Use when creating or changing tokens, components or agent-facing UI. Works alongside the shadcn skill.
---
# Order of authority
1. tokens/tokens.json is the only place values are edited. Run `node scripts/build.mjs` after every change and never edit dist/ by hand. Read each token's $description before using it.
2. shadcn skill for component APIs and composition.
3. These rules for product behaviour.

# Rules
- Semantic tokens only. No hex, oklch or raw palette classes in components.
- Primitive -> semantic -> component. In CSS use component tokens first, then semantic. Never read `--palette-*`, `--space-<number>` or `--radius-step-*` directly. If a needed token is missing, say so instead of inventing one.
- `agent` marks machine-generated content and activity. Never use it for branding or decoration, and never rely on colour alone: pair it with a label or icon.
- `destructive` is for irreversible actions, `warning` for actions that need review.
- Every component defines default, hover, focus-visible, disabled, loading, empty and error where relevant.
- Respect prefers-reduced-motion.

# Agent patterns
- Plan preview: steps shown before execution, editable.
- Run status: queued, running, waiting on user, done, failed, stopped. Stop is always reachable.
- Approval gate: states the action, what it affects and whether it can be undone.
- Provenance: sources are inspectable. Show confidence only if the system really measures it.

# Decisions that were ambiguous
- Irreversible approval: the gate gets the `warning` border and review label; the consequence text and confirm button use `destructive`. No `primary` button in that view. The safe choice comes first.
- A run waiting on the user takes `warning`, not `agent`. `agent` marks who is acting.
- A gate is a human decision surface: use `card`, not `agent-muted`.
- Stop is a neutral button, shown while queued, running or waiting; removed once done, failed or stopped.
- Hover: `primary-hover` and `destructive-hover` for those fills; `accent` for neutral and ghost buttons.
- Errors: `card` surface, `destructive` text and icon, with a way to recover.
- Icons: the library set in components.json (Lucide by default).
- Dark mode: add `.dark` on the root; follow the system setting unless the user has chosen.
- Tailwind projects use dist/theme.css. Everything else uses dist/tokens.css.
- A static component needs only the states that can happen to it.

# Utilities and focus
- Prefer intent utilities: px-control-x, py-control-y, gap-inline-gap, gap-stack-gap, p-surface-padding, gap-section-gap, rounded-control, rounded-surface, rounded-overlay, type-page-title, type-surface-title, type-body, type-body-dense, type-label, type-caption, type-code. Also h-control-sm|md|lg, size-icon, duration-fast|base|slow, z-sticky|overlay|modal|toast, opacity-disabled, transition-feedback|enter|exit|reveal.
- Focus is a solid 2px `ring` outline offset 2px. When adding shadcn components, remove their `outline-none` and translucent `focus-visible:ring-*` classes so the global rule applies.
- Charts use chart-1 to chart-5 only, always labelled.
- Corner shape is one switch: data-shape="sharp" on the root element makes every radius 0px. Never hardcode a radius. `rounded-full` (avatars, dots) is not affected.
