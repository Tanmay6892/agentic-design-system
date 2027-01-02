# Agentic design system: foundations

    pnpm dlx shadcn@latest init        # Neutral, CSS variables
    pnpm dlx skills add shadcn/ui
    node scripts/build.mjs             # after any token change

- `tokens/tokens.json`: the source of every value and its usage guidance.
- `dist/theme.css`: for Tailwind v4; merge into global CSS, replacing shadcn's :root, .dark and @theme entries.
- `dist/tokens.css`: plain CSS variables for projects without Tailwind.
- `dist/figma/`: import in order into collections named exactly Primitives, Semantic (light, dark) and Component. Aliases use com.figma.aliasData. The native file import has not been tested (it needs a paid plan). Typography, shadow, easing and transitions are not in these files; create them as styles.
- `dist/design-system/`: preview files.
- `docs/`: brand text and cover used by the preview.

Token naming and pairing follow shadcn/ui (MIT).
- If your `cn` helper drops custom utilities, register the names with tailwind-merge.
- Sharp corners: add `data-shape="sharp"` to `<html>`.

## Use the components in another project

The components are published as a shadcn registry, built into `dist/r/` by `npm run tokens`
and served by GitHub Pages from `main`.

In your project's `components.json`:

    "registries": { "@agentic": "https://tanmay6892.github.io/agentic-design-system/r/{name}.json" }

Then:

    npx shadcn add @agentic/button

The theme (tokens as CSS variables) and the `cn` helper install with the first component.
Your app needs React 19 and Tailwind v4. The index of items is at `r/registry.json`.

## Storybook

Needs Node 22.12 or newer.

    npm ci
    npm run storybook        # http://localhost:6006
    npm run build-storybook  # static site in storybook-static/

Foundations stories read `tokens/tokens.json`, so token changes show up on the next run.
The Theme and Shape toolbar buttons switch light/dark and round/sharp.
Patterns are token demos, not published components.

`.github/workflows/storybook.yml` builds on every push and attaches the site as a `storybook`
artifact on the run. On `main` it also deploys to GitHub Pages, once Settings > Pages > Source
is set to "GitHub Actions".
