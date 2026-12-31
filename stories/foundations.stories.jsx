import { Page, Table, rowsFor, show, tokens } from './token-table';

export default { title: 'Foundations' };

const bar = (width, height = 24) => <div className="bg-primary" style={{ width, maxWidth: '100%', height }} />;
const tile = (style) => <div className="bg-muted border border-input" style={{ width: 72, height: 48, ...style }} />;
const prim = (prefix) => (path) => `--${[prefix, ...path].join('-')}`;

export const Color = () => {
  const rows = rowsFor(tokens.semantic.light, ([name]) => `--${name}`, (css) => tile({ background: `var(${css})` }));
  const palette = rowsFor(tokens.color, prim('palette'), (css) => tile({ background: `var(${css})` }));
  return (
    <Page title="Color" intro="Apply semantic colours only. Switch Theme in the toolbar to see dark values.">
      <Table title="Semantic" rows={rows.map((r) => ({ ...r, value: `light ${r.value} · dark ${tokens.semantic.dark[r.name].$value.replace(/[{}]/g, '')}` }))} />
      <Table title="Primitives (reference only)" rows={palette} />
    </Page>
  );
};

export const Typography = () => (
  <Page title="Typography" intro="Seven text styles. Geist for the interface, Geist Mono for machine detail.">
    <Table title="Text styles" rows={rowsFor(tokens.semantic.typography, ([k]) => `type-${k}`, (cls) => <span className={cls}>Agent run</span>).map((r) => ({ ...r, value: Object.values(tokens.semantic.typography[r.name].$value).map(show).join(' · ') }))} />
    <Table title="Sizes" rows={rowsFor(tokens.text, prim('text'), (css) => <span style={{ fontSize: `var(${css})` }}>Aa</span>)} />
    <Table title="Weights" rows={rowsFor(tokens.font.weight, prim('font-weight'), (css) => <span style={{ fontWeight: `var(${css})` }}>Aa 123</span>)} />
    <Table title="Leading and tracking" rows={[...rowsFor(tokens.leading, prim('leading')), ...rowsFor(tokens.tracking, prim('tracking'))]} />
  </Page>
);

export const Spacing = () => (
  <Page title="Spacing" intro="A 4px-based scale. Use semantic spacing inside components.">
    <Table title="Semantic" rows={rowsFor(tokens.semantic.space, prim('space'), (css) => bar(`var(${css})`))} />
    <Table title="Primitives" rows={rowsFor(tokens.space, prim('space'), (css) => bar(`var(${css})`))} />
  </Page>
);

export const Radius = () => (
  <Page title="Corner radius" intro="Switch Shape in the toolbar to square every corner.">
    <Table title="Semantic" rows={rowsFor(tokens.semantic.radius, prim('radius'), (css) => tile({ borderRadius: `var(${css})` }))} />
    <Table title="Primitives" rows={rowsFor(tokens.radius, prim('radius-step'), (css) => tile({ borderRadius: `var(${css})` }))} />
  </Page>
);

export const Shadows = () => (
  <Page title="Shadows" intro="Elevation shows what sits above what. It never signals status.">
    <Table title="Levels" rows={rowsFor(tokens.shadow, prim('shadow'), (css) => tile({ boxShadow: `var(${css})` }))} />
  </Page>
);

export const Border = () => (
  <Page title="Border" intro="Stroke widths for edges and keyboard focus.">
    <Table title="Widths" rows={rowsFor(tokens.border, prim('border-width'), (css) => tile({ borderWidth: `var(${css})` }))} />
  </Page>
);

export const Size = () => (
  <Page title="Size" intro="Icons, hit areas, control heights and reading width.">
    <Table title="Sizes" rows={rowsFor(tokens.size, prim('size'), (css, [k]) => (k === 'measure' ? bar(`var(${css})`, 16) : bar(`var(${css})`, `var(${css})`)))} />
  </Page>
);

export const Breakpoint = () => (
  <Page title="Breakpoint" intro="Bars are drawn at one eighth of real width.">
    <Table title="Widths" rows={rowsFor(tokens.breakpoint, prim('breakpoint'), (css) => bar(`calc(var(${css}) / 8)`))} />
  </Page>
);

export const ZIndex = () => (
  <Page title="Z-index" intro="Stacking order. Take values from this scale only.">
    <Table title="Layers" rows={rowsFor(tokens.z, prim('z'))} />
  </Page>
);

export const Opacity = () => (
  <Page title="Opacity" intro="Used only for the disabled state.">
    <Table title="Values" rows={rowsFor(tokens.opacity, prim('opacity'), (css) => <div className="bg-primary" style={{ width: 120, height: 32, opacity: `var(${css})` }} />)} />
  </Page>
);

function MotionDemo({ css }) {
  return (
    <button
      type="button"
      className="h-control-md px-control-x rounded-control type-label bg-secondary text-secondary-foreground"
      style={{ transition: `transform var(${css})` }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateX(48px)')}
      onMouseLeave={(e) => (e.currentTarget.style.transform = 'none')}
    >
      Hover me
    </button>
  );
}

export const Motion = () => (
  <Page title="Motion" intro="Hover a button to feel the transition. Durations become zero with reduced motion.">
    <Table title="Transitions" rows={rowsFor(tokens.semantic.motion, prim('motion'), (css) => <MotionDemo css={css} />)} />
    <Table title="Durations" rows={rowsFor(tokens.duration, prim('duration'))} />
    <Table title="Easing" rows={rowsFor(tokens.ease, prim('ease'))} />
  </Page>
);

export const ComponentTokens = () => (
  <Page title="Component tokens" intro="Decisions for specific components, aliased to semantic tokens.">
    <Table title="Tokens" rows={rowsFor(tokens.component, (path) => `--${path.join('-')}`)} />
  </Page>
);
