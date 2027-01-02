// Builds a shadcn registry from the component source, so `shadcn add @agentic/<name>` installs them.
// Run by scripts/build.mjs after it has written dist/registry-theme.json. Output: dist/r/.
import fs from 'node:fs';

const NAMESPACE = '@agentic';
const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
const UI = 'src/components/ui';
const schema = 'https://ui.shadcn.com/schema/registry-item.json';
const peers = new Set(Object.keys(pkg.peerDependencies ?? {}));

// button-variants.ts ships with button.tsx: one item per component.
const owner = (file) => file.replace(/\.tsx?$/, '').replace(/-variants$/, '');
const items = new Map();
for (const file of fs.readdirSync(UI).sort()) {
  const name = owner(file);
  if (!items.has(name)) items.set(name, []);
  items.get(name).push(`${UI}/${file}`);
}

const dependency = (specifier) => {
  const name = specifier.split('/').slice(0, specifier.startsWith('@') ? 2 : 1).join('/');
  if (peers.has(name)) return null;
  const version = pkg.dependencies[name];
  if (!version) throw new Error(`registry: ${name} is imported but not listed in dependencies`);
  return `${name}@${version}`;
};

function describe(name) {
  const title = name.split('-').map((w) => (w === 'otp' ? 'OTP' : w[0].toUpperCase() + w.slice(1))).join('');
  const doc = `docs/components/${title}.md`;
  if (!fs.existsSync(doc)) return { title };
  const first = fs.readFileSync(doc, 'utf8').split('\n').find((line) => line.trim() && !/^[#|`>-]/.test(line));
  return { title, description: first?.replace(/`/g, '').trim() };
}

function build(name, type, paths, extra = {}) {
  const dependencies = new Set();
  const registryDependencies = new Set();
  const files = paths.map((path) => {
    const content = fs.readFileSync(path, 'utf8');
    for (const [, from] of content.matchAll(/(?:from|import)\s+'([^']+)'/g)) {
      if (from.startsWith('../../lib/')) registryDependencies.add(from.slice('../../lib/'.length));
      else if (from.startsWith('./')) registryDependencies.add(owner(from.slice(2)));
      else if (!from.startsWith('.')) dependencies.add(dependency(from));
    }
    return { path, type, content };
  });
  registryDependencies.delete(name);
  dependencies.delete(null);
  return {
    $schema: schema,
    name,
    type,
    ...extra,
    dependencies: [...dependencies].sort(),
    registryDependencies: [...registryDependencies].sort().map((d) => `${NAMESPACE}/${d}`),
    files,
  };
}

const theme = JSON.parse(fs.readFileSync('dist/registry-theme.json', 'utf8'));
const all = [{ ...theme, name: 'theme', title: 'Theme', description: 'Design tokens as CSS variables and Tailwind utilities. Every component depends on it.' }];
for (const lib of fs.readdirSync('src/lib').sort()) {
  const item = build(lib.replace(/\.ts$/, ''), 'registry:lib', [`src/lib/${lib}`]);
  if (item.name === 'cn') item.registryDependencies = [`${NAMESPACE}/theme`];
  all.push(item);
}
for (const [name, paths] of items) all.push(build(name, 'registry:ui', paths, describe(name)));

const names = new Set(all.map((item) => `${NAMESPACE}/${item.name}`));
for (const item of all) {
  for (const d of item.registryDependencies ?? []) if (!names.has(d)) throw new Error(`registry: ${item.name} needs missing item ${d}`);
}

fs.mkdirSync('dist/r', { recursive: true });
const write = (file, data) => fs.writeFileSync(`dist/r/${file}.json`, JSON.stringify(data, null, 2) + '\n');
for (const item of all) write(item.name, item);
// The index agents and `shadcn list` read: everything except file contents and theme values.
write('registry', {
  $schema: 'https://ui.shadcn.com/schema/registry.json',
  name: 'agentic',
  homepage: 'https://tanmay6892.github.io/agentic-design-system/',
  items: all.map(({ $schema, files, cssVars, css, ...item }) => ({ ...item, ...(files && { files: files.map(({ content, ...f }) => f) }) })),
});
console.log(`${all.length} registry items`);
