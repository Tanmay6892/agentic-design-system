import tokens from '../tokens/tokens.json';

export { tokens };

// Walks a token group and returns every leaf with its path.
export const leaves = (group, path = []) =>
  Object.entries(group)
    .filter(([key, node]) => !key.startsWith('$') && typeof node === 'object')
    .flatMap(([key, node]) => ('$value' in node ? [{ path: [...path, key], node }] : leaves(node, [...path, key])));

export const show = (value) => {
  if (typeof value === 'string') return value.replace(/[{}]/g, '');
  if (Array.isArray(value)) return value.join(', ');
  if (typeof value !== 'object') return String(value);
  if (value.colorSpace) return `oklch(${value.components.join(' ')})`;
  if ('unit' in value) return `${value.value}${value.unit}`;
  return Object.entries(value).map(([key, v]) => `${key} ${show(v)}`).join(' · ');
};

export function Page({ title, intro, children }) {
  return (
    <>
      <header className="flex flex-col gap-inline-gap">
        <h1 className="type-page-title">{title}</h1>
        <p className="type-body text-muted-foreground">{intro}</p>
      </header>
      {children}
    </>
  );
}

// rows: [{ name, css, value, usage, preview }]
export function Table({ title, rows }) {
  return (
    <section className="flex flex-col gap-inline-gap">
      <h2 className="type-surface-title">{title}</h2>
      {rows.map((row) => (
        <div key={row.name} className="border border-border rounded-surface p-surface-padding flex flex-wrap items-center gap-stack-gap">
          <div style={{ width: 200 }}>{row.preview}</div>
          <div style={{ width: 240 }}>
            <p className="type-label">{row.name}</p>
            <code className="type-code text-muted-foreground">{row.css}</code>
          </div>
          <code className="type-code" style={{ width: 200, overflowWrap: 'anywhere' }}>{row.value}</code>
          <p className="type-body-dense" style={{ flex: '1 1 240px' }}>{row.usage}</p>
        </div>
      ))}
    </section>
  );
}

export const rowsFor = (group, cssName, preview) =>
  leaves(group).map(({ path, node }) => {
    const css = cssName(path);
    return { name: path.join('.'), css, value: show(node.$value), usage: node.$description, preview: preview?.(css, path, node) };
  });
