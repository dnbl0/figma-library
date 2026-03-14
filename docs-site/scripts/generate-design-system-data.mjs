import fs from 'node:fs';
import path from 'node:path';

const siteRoot = process.cwd();
const repoRoot = path.resolve(siteRoot, '..');

const sourceGroups = [
  {key: 'components', dir: path.join(repoRoot, 'components')},
  {key: 'compositions', dir: path.join(repoRoot, 'compositions')},
  {key: 'layouts', dir: path.join(repoRoot, 'layouts')},
];

const outputDir = path.join(siteRoot, 'src', 'generated', 'design-system');
const sectionDocsDirByGroup = {
  components: path.join(siteRoot, 'docs', 'components', 'catalog'),
  layouts: path.join(siteRoot, 'docs', 'layouts', 'catalog'),
  compositions: path.join(siteRoot, 'docs', 'compositions', 'catalog'),
};
const tokensJsonPath = path.join(repoRoot, 'data', 'tokens.json');
const brandsManifestPath = path.join(repoRoot, 'data', 'brands.manifest.json');

function ensureDir(dir) {
  fs.mkdirSync(dir, {recursive: true});
}

function readText(filePath) {
  return fs.readFileSync(filePath, 'utf8');
}

function isDirectory(dirPath) {
  try {
    return fs.statSync(dirPath).isDirectory();
  } catch {
    return false;
  }
}

function toPosix(p) {
  return p.split(path.sep).join('/');
}

function safeKey(group, name) {
  return `${group}/${name}`;
}

function slugifyName(name) {
  return name
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-{2,}/g, '-') || 'item';
}

function collectComponents() {
  const records = [];

  for (const group of sourceGroups) {
    if (!isDirectory(group.dir)) continue;

    const entries = fs.readdirSync(group.dir, {withFileTypes: true});
    for (const entry of entries) {
      if (!entry.isDirectory()) continue;

      const name = entry.name;
      const dirPath = path.join(group.dir, name);
      const tsxPath = path.join(dirPath, `${name}.tsx`);
      const cssPath = path.join(dirPath, `${name}.module.css`);

      const hasTsx = fs.existsSync(tsxPath);
      const hasCss = fs.existsSync(cssPath);
      const tsxSource = hasTsx ? readText(tsxPath) : '';
      const cssSource = hasCss ? readText(cssPath) : '';

      const renderable = true;

      records.push({
        key: safeKey(group.key, name),
        group: group.key,
        name,
        dirPath: toPosix(path.relative(repoRoot, dirPath)),
        tsxPath: hasTsx ? toPosix(path.relative(repoRoot, tsxPath)) : null,
        cssPath: hasCss ? toPosix(path.relative(repoRoot, cssPath)) : null,
        hasTsx,
        hasCss,
        renderable,
        sourceLines: hasTsx ? tsxSource.split('\n').length : 0,
        cssVarRefs: hasCss ? (cssSource.match(/var\(--/g) || []).length : 0,
      });
    }
  }

  records.sort((a, b) => a.group.localeCompare(b.group) || a.name.localeCompare(b.name));

  const slugCountsByGroup = new Map();
  for (const record of records) {
    if (!sectionDocsDirByGroup[record.group]) {
      record.docSlug = null;
      record.docPath = null;
      continue;
    }

    if (!slugCountsByGroup.has(record.group)) {
      slugCountsByGroup.set(record.group, new Map());
    }

    const counts = slugCountsByGroup.get(record.group);
    const baseSlug = slugifyName(record.name);
    const next = (counts.get(baseSlug) || 0) + 1;
    counts.set(baseSlug, next);
    const docSlug = next === 1 ? baseSlug : `${baseSlug}-${next}`;

    record.docSlug = docSlug;
    record.docPath = `/docs/${record.group}/${docSlug}`;
  }

  return records;
}

function flattenTokens(node, pathParts = [], out = []) {
  if (node && typeof node === 'object' && !Array.isArray(node)) {
    if ('$value' in node) {
      out.push({pathParts, value: node.$value, type: node.$type || 'unknown'});
    }
    for (const [k, v] of Object.entries(node)) {
      if (k.startsWith('$')) continue;
      flattenTokens(v, [...pathParts, k], out);
    }
  }
  return out;
}

function pickTokenValue(value) {
  if (value == null) return null;
  if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') return value;
  if (typeof value === 'object') {
    if ('Default' in value) return value.Default;
    if ('default' in value) return value.default;
    const first = Object.values(value).find((v) => ['string', 'number', 'boolean'].includes(typeof v));
    return first ?? null;
  }
  return null;
}

function collectTokens() {
  if (!fs.existsSync(tokensJsonPath)) return [];
  const raw = JSON.parse(readText(tokensJsonPath));
  const flat = flattenTokens(raw);

  const tokens = flat
    .map((t) => {
      const picked = pickTokenValue(t.value);
      return {
        path: t.pathParts.join('.'),
        category: t.pathParts[0] || 'uncategorized',
        type: t.type,
        value: picked,
      };
    })
    .filter((t) => t.value !== null)
    .sort((a, b) => a.path.localeCompare(b.path));

  return tokens;
}

function writeRenderableRegistry(components) {
  const renderables = components;
  const lines = [];
  lines.push("import React, {type ComponentType} from 'react';");
  lines.push('');
  lines.push('export type RenderableRegistry = Record<string, ComponentType<any>>;');
  lines.push('');
  lines.push('export const renderables: RenderableRegistry = {');

  for (const c of renderables) {
    lines.push(`  ${JSON.stringify(c.key)}: (() => {`);
    lines.push('    const rootClass = "";');
    lines.push(`    const label = ${JSON.stringify(c.name)};`);
    lines.push('    const Preview: ComponentType<any> = ({children, ...props}) => React.createElement(');
    lines.push("      'div',");
    lines.push('      {className: rootClass, ...props, "data-docs-preview": "true"},');
    lines.push('      children ?? label,');
    lines.push('    );');
    lines.push('    return Preview;');
    lines.push('  })(),');
  }

  lines.push('};');
  lines.push('');

  fs.writeFileSync(path.join(outputDir, 'renderables.tsx'), lines.join('\n'));
}

function writeGroupDocs(components, groupKey) {
  const docsDir = sectionDocsDirByGroup[groupKey];
  if (!docsDir) return;

  ensureDir(docsDir);

  for (const entry of fs.readdirSync(docsDir, {withFileTypes: true})) {
    if (entry.isFile() && entry.name.endsWith('.mdx')) {
      fs.unlinkSync(path.join(docsDir, entry.name));
    }
  }

  const titleMap = {
    components: 'Component reference',
    layouts: 'Layout reference',
    compositions: 'Composition reference',
  };

  const singularMap = {
    components: 'component',
    layouts: 'layout',
    compositions: 'composition',
  };

  const categoryMeta = {
    label: titleMap[groupKey],
    collapsed: true,
    collapsible: true,
    link: {
      type: 'generated-index',
      title: titleMap[groupKey],
      description: `One page per ${singularMap[groupKey]} with preview and implementation metadata.`,
      slug: `/${groupKey}/reference`,
    },
  };

  fs.writeFileSync(path.join(docsDir, '_category_.json'), JSON.stringify(categoryMeta, null, 2));

  const items = components
    .filter((c) => c.group === groupKey && c.docSlug)
    .sort((a, b) => a.name.localeCompare(b.name));

  for (const c of items) {
    const frontmatter = [
      '---',
      `title: ${JSON.stringify(c.name)}`,
      `slug: ${JSON.stringify(`/${groupKey}/${c.docSlug}`)}`,
      '---',
      '',
    ];

    const body = [
      "import {ComponentDocPage} from '@site/src/components/ComponentDocPage';",
      '',
      `<ComponentDocPage componentKey={${JSON.stringify(c.key)}} />`,
      '',
    ];

    fs.writeFileSync(path.join(docsDir, `${c.docSlug}.mdx`), [...frontmatter, ...body].join('\n'));
  }
}

function main() {
  ensureDir(outputDir);

  const components = collectComponents();
  const tokens = collectTokens();
  const brandsManifest = fs.existsSync(brandsManifestPath)
    ? JSON.parse(readText(brandsManifestPath))
    : {
        siteName: 'IE Design Systems',
        defaultBrand: 'tmca',
        defaultSystemByBrand: {tmca: 'lexus'},
        brands: [],
        sections: [],
      };

  fs.writeFileSync(path.join(outputDir, 'components.json'), JSON.stringify(components, null, 2));
  fs.writeFileSync(path.join(outputDir, 'tokens.json'), JSON.stringify(tokens, null, 2));
  fs.writeFileSync(path.join(outputDir, 'brands.manifest.json'), JSON.stringify(brandsManifest, null, 2));
  writeRenderableRegistry(components);
  writeGroupDocs(components, 'components');
  writeGroupDocs(components, 'layouts');
  writeGroupDocs(components, 'compositions');

  const summary = {
    generatedAt: new Date().toISOString(),
    componentsTotal: components.length,
    componentsRenderable: components.filter((c) => c.renderable).length,
    tokensTotal: tokens.length,
  };

  fs.writeFileSync(path.join(outputDir, 'summary.json'), JSON.stringify(summary, null, 2));

  // eslint-disable-next-line no-console
  console.log(`Generated DS data: ${summary.componentsTotal} components (${summary.componentsRenderable} renderable), ${summary.tokensTotal} tokens.`);
}

main();
