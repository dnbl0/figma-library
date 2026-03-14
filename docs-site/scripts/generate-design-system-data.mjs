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
const tokensJsonPath = path.join(repoRoot, 'data', 'tokens.json');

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
    const cssImportPath = c.cssPath ? `../../../../${c.cssPath}` : null;
    lines.push(`  ${JSON.stringify(c.key)}: (() => {`);
    if (cssImportPath) {
      lines.push(`    const cssModule = require(${JSON.stringify(cssImportPath)});`);
      lines.push('    const styles = cssModule?.default ?? cssModule ?? {};');
      lines.push("    const rootClass = typeof styles.root === 'string' ? styles.root : ''; ");
    } else {
      lines.push('    const rootClass = "";');
    }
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

function main() {
  ensureDir(outputDir);

  const components = collectComponents();
  const tokens = collectTokens();

  fs.writeFileSync(path.join(outputDir, 'components.json'), JSON.stringify(components, null, 2));
  fs.writeFileSync(path.join(outputDir, 'tokens.json'), JSON.stringify(tokens, null, 2));
  writeRenderableRegistry(components);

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
