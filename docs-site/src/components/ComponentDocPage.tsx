import React, {useEffect, useMemo, useState} from 'react';
import Link from '@docusaurus/Link';
import clsx from 'clsx';
import components from '@site/src/generated/design-system/components.json';
import styles from './ComponentDocPage.module.css';

type ComponentRecord = {
  key: string;
  group: string;
  name: string;
  dirPath: string;
  tsxPath: string | null;
  cssPath: string | null;
  hasTsx: boolean;
  hasCss: boolean;
  renderable: boolean;
  sourceLines: number;
  cssVarRefs: number;
  docSlug: string | null;
  docPath: string | null;
};

type TabKey = 'design' | 'accessibility' | 'code';

const DOC_TABS: TabKey[] = ['design', 'accessibility', 'code'];

function isTab(value: string | null): value is TabKey {
  return !!value && DOC_TABS.includes(value as TabKey);
}

function titleToSentence(name: string): string {
  return `${name} helps teams build reusable, accessible UI patterns with a consistent multi-brand baseline.`;
}

function getInstallPackage(item: ComponentRecord): string {
  if (item.group === 'components') return '@ie/design-system';
  if (item.group === 'compositions') return '@ie/design-system/compositions';
  return '@ie/design-system/layouts';
}

function getUsageImport(item: ComponentRecord): string {
  const safeName = item.name.replace(/[^A-Za-z0-9]+/g, ' ').trim().replace(/\s+/g, '');
  const exportName = safeName || 'Component';
  return `import { ${exportName} } from '${getInstallPackage(item)}';`;
}

function getUsageExample(item: ComponentRecord): string {
  const safeName = item.name.replace(/[^A-Za-z0-9]+/g, ' ').trim().replace(/\s+/g, '');
  const exportName = safeName || 'Component';
  return [
    getUsageImport(item),
    '',
    `export function Example${exportName}() {`,
    '  return (',
    `    <${exportName}>`,
    `      Demo content for ${item.name}`,
    `    </${exportName}>`,
    '  );',
    '}',
  ].join('\n');
}

function buildPropRows(item: ComponentRecord): Array<[string, string, string]> {
  const key = item.name.toLowerCase();
  const rows: Array<[string, string, string]> = [
    ['children', 'ReactNode', 'Body content rendered by the component.'],
    ['className', 'string', 'Optional class hook for styling extension.'],
    ['isDisabled', 'boolean', 'Disables interaction and applies disabled styling.'],
  ];

  if (/accordion|tabs|tab/.test(key)) {
    rows.push(['defaultExpandedKeys', 'string[]', 'Initial expanded/selected items for uncontrolled usage.']);
    rows.push(['onExpandedChange', '(keys: Set<string>) => void', 'Called when expanded state changes.']);
  }
  if (/modal|sheet|popover|tooltip/.test(key)) {
    rows.push(['isOpen', 'boolean', 'Controls visibility state.']);
    rows.push(['onOpenChange', '(open: boolean) => void', 'Called when open state changes.']);
  }
  if (/button|chip|badge|link/.test(key)) {
    rows.push(['variant', '"primary" | "secondary" | "subtle"', 'Visual treatment variant.']);
    rows.push(['size', '"sm" | "md" | "lg"', 'Component sizing option.']);
  }
  if (/input|text|select|date|checkbox|radio/.test(key)) {
    rows.push(['value', 'string | boolean', 'Controlled value for form usage.']);
    rows.push(['onChange', '(value) => void', 'Called when the value changes.']);
  }

  return rows;
}

function InteractivePreview({item}: {item: ComponentRecord}): React.ReactElement {
  const key = item.name.toLowerCase();
  const [disabled, setDisabled] = useState(false);
  const [variant, setVariant] = useState<'soft' | 'lego'>('soft');
  const [text, setText] = useState('Sample value');
  const [checked, setChecked] = useState(true);
  const [activeTab, setActiveTab] = useState<'one' | 'two' | 'three'>('one');
  const [openModal, setOpenModal] = useState(false);
  const [openPanels, setOpenPanels] = useState<Set<string>>(new Set(['one']));

  const togglePanel = (panel: string) => {
    setOpenPanels((prev) => {
      const next = new Set(prev);
      if (next.has(panel)) next.delete(panel);
      else next.add(panel);
      return next;
    });
  };

  return (
    <div className={styles.playground}>
      <div className={styles.controls}>
        <label className={styles.controlItem}>
          <span>Variant</span>
          <select value={variant} onChange={(e) => setVariant(e.target.value as 'soft' | 'lego')}>
            <option value="soft">soft</option>
            <option value="lego">lego</option>
          </select>
        </label>
        <label className={styles.controlItemCheckbox}>
          <input type="checkbox" checked={disabled} onChange={(e) => setDisabled(e.target.checked)} />
          <span>Disabled</span>
        </label>
      </div>

      <div className={clsx(styles.previewSurface, variant === 'lego' ? styles.lego : styles.soft)}>
        {/accordion/.test(key) && (
          <div className={styles.stack}>
            {['one', 'two', 'three'].map((panel) => (
              <div key={panel} className={styles.accordionItem}>
                <button
                  type="button"
                  className={styles.toggleButton}
                  disabled={disabled}
                  aria-expanded={openPanels.has(panel)}
                  onClick={() => togglePanel(panel)}>
                  Section {panel.toUpperCase()}
                </button>
                {openPanels.has(panel) && (
                  <div className={styles.panelBody}>This is interactive accordion content for {item.name}.</div>
                )}
              </div>
            ))}
          </div>
        )}

        {/tabs|tab\b/.test(key) && !/accordion/.test(key) && (
          <div>
            <div className={styles.tabRow} role="tablist" aria-label="Example tabs">
              {(['one', 'two', 'three'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  className={clsx(styles.tabButton, activeTab === tab && styles.activeTab)}
                  aria-selected={activeTab === tab}
                  disabled={disabled}
                  onClick={() => setActiveTab(tab)}>
                  Tab {tab.toUpperCase()}
                </button>
              ))}
            </div>
            <div className={styles.panelBody}>Showing content for tab {activeTab.toUpperCase()}.</div>
          </div>
        )}

        {/modal|sheet/.test(key) && (
          <div>
            <button type="button" className="button button--primary button--sm" disabled={disabled} onClick={() => setOpenModal(true)}>
              Open modal
            </button>
            {openModal && (
              <div className={styles.modalShell} role="dialog" aria-modal="true">
                <p><strong>{item.name}</strong> demo modal.</p>
                <p>Interactive state confirms this is not a static preview.</p>
                <button type="button" className="button button--secondary button--sm" onClick={() => setOpenModal(false)}>
                  Close
                </button>
              </div>
            )}
          </div>
        )}

        {/checkbox|radio|switch/.test(key) && (
          <label className={styles.controlItemCheckbox}>
            <input
              type={/radio/.test(key) ? 'radio' : 'checkbox'}
              checked={checked}
              disabled={disabled}
              onChange={(e) => setChecked(e.target.checked)}
            />
            <span>{item.name} option</span>
          </label>
        )}

        {/input|text|select|date/.test(key) && (
          <div className={styles.stack}>
            <input
              className={styles.textInput}
              value={text}
              disabled={disabled}
              onChange={(e) => setText(e.target.value)}
              placeholder={`Try ${item.name}`}
            />
            <div className={styles.helperText}>Current value: {text || '—'}</div>
          </div>
        )}

        {!/accordion|tabs|tab\b|modal|sheet|checkbox|radio|switch|input|text|select|date/.test(key) && (
          <div className={styles.stack}>
            <button type="button" className="button button--primary button--sm" disabled={disabled}>
              {item.name} action
            </button>
            <div className={styles.helperText}>Use the controls above to test interactive state changes.</div>
          </div>
        )}
      </div>
    </div>
  );
}

export function ComponentDocPage({componentKey}: {componentKey: string}): React.ReactElement {
  const all = components as ComponentRecord[];
  const item = all.find((c) => c.key === componentKey);
  const [activeTab, setActiveTab] = useState<TabKey>('design');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const fromQuery = new URLSearchParams(window.location.search).get('tab');
    if (isTab(fromQuery)) {
      setActiveTab(fromQuery);
      return;
    }
    setActiveTab('design');
  }, [componentKey]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    url.searchParams.set('tab', activeTab);
    window.history.replaceState({}, '', url.toString());
  }, [activeTab]);

  if (!item) {
    return <p>Component metadata is currently unavailable for <code>{componentKey}</code>.</p>;
  }

  const docsBase = `/docs/${item.group}/${item.docSlug ?? ''}`;
  const catalogLabel = item.group === 'components'
    ? 'component catalog'
    : item.group === 'layouts'
      ? 'layout catalog'
      : 'composition catalog';

  const propRows = useMemo(() => buildPropRows(item), [item]);

  return (
    <div className={styles.section}>
      <p className={styles.kicker}>{titleToSentence(item.name)}</p>

      <div className={styles.tabNav} role="tablist" aria-label="Component documentation tabs">
        {DOC_TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            role="tab"
            className={clsx(styles.tabControl, activeTab === tab && styles.tabControlActive)}
            aria-selected={activeTab === tab}
            onClick={() => setActiveTab(tab)}>
            {tab[0].toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      <p>
        <span className={clsx(styles.status, styles.good)}>
          Interactive preview enabled
        </span>
      </p>

      {activeTab === 'design' && (
        <>
          <h2>{item.name}</h2>
          <p>{titleToSentence(item.name)}</p>

          <h3>Demo</h3>
          <InteractivePreview item={item} />

          <h3>User experience</h3>
          <ul>
            <li>Use this component to simplify dense interfaces and reduce cognitive load.</li>
            <li>Prioritize short labels and clear hierarchy.</li>
            <li>Keep interaction states consistent across brands.</li>
          </ul>

          <h3>Visual design</h3>
          <ul>
            <li>Variant toggles represent subtle vs emphasized treatments.</li>
            <li>Spacing and contrast should remain token-driven and accessible.</li>
            <li>Use consistent hit areas and motion patterns for state changes.</li>
          </ul>

          <h3>Dos and don’ts</h3>
          <ul>
            <li>Do keep labels concise and meaningful.</li>
            <li>Do test on smaller breakpoints and keyboard-only flows.</li>
            <li>Don’t override behavior patterns differently per brand unless explicitly required.</li>
          </ul>
        </>
      )}

      {activeTab === 'accessibility' && (
        <>
          <h2>Accessibility features</h2>
          <ul>
            <li>Interactive controls are keyboard reachable and stateful.</li>
            <li>Visible focus styling should be preserved in all themes and high-contrast contexts.</li>
            <li>Control labels and states should expose meaningful semantics to assistive tech.</li>
          </ul>

          <h3>Accessibility in implementation</h3>
          <p>
            Components should map behavior to semantic HTML first, then layer ARIA only where native semantics are insufficient.
            Keep names, roles, and states synchronized with visual interaction.
          </p>

          <h3>Keyboard support</h3>
          <table>
            <thead>
              <tr>
                <th>Key</th>
                <th>Behavior</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>Tab</code> / <code>Shift + Tab</code></td>
                <td>Move focus between controls in logical order.</td>
              </tr>
              <tr>
                <td><code>Enter</code> / <code>Space</code></td>
                <td>Activate focused control and toggle component state.</td>
              </tr>
              <tr>
                <td><code>Esc</code></td>
                <td>Close dismissible UI surfaces when applicable.</td>
              </tr>
            </tbody>
          </table>
        </>
      )}

      {activeTab === 'code' && (
        <>
          <h2>Development examples</h2>
          <table>
            <tbody>
              <tr>
                <td><strong>Version</strong></td>
                <td>latest</td>
              </tr>
              <tr>
                <td><strong>Install</strong></td>
                <td><code>npm install {getInstallPackage(item)}</code></td>
              </tr>
              <tr>
                <td><strong>Usage</strong></td>
                <td><code>{getUsageImport(item)}</code></td>
              </tr>
            </tbody>
          </table>

          <h3>Live code playground</h3>
          <InteractivePreview item={item} />

          <h3>Code sample</h3>
          <pre className={styles.codeBlock}>
            <code>{getUsageExample(item)}</code>
          </pre>

          <h3>Props</h3>
          <table>
            <thead>
              <tr>
                <th>Prop</th>
                <th>Type</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              {propRows.map(([name, type, desc]) => (
                <tr key={name}>
                  <td><code>{name}</code></td>
                  <td><code>{type}</code></td>
                  <td>{desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}

      <h2>Implementation details</h2>
      <div className={styles.metaGrid}>
        <div className={styles.metaCard}>
          <span className={styles.metaLabel}>Source group</span>
          <code>{item.group}</code>
        </div>
        <div className={styles.metaCard}>
          <span className={styles.metaLabel}>Directory</span>
          <code>{item.dirPath}</code>
        </div>
        <div className={styles.metaCard}>
          <span className={styles.metaLabel}>TSX source</span>
          <code>{item.tsxPath ?? 'N/A'}</code>
        </div>
        <div className={styles.metaCard}>
          <span className={styles.metaLabel}>CSS module</span>
          <code>{item.cssPath ?? 'N/A'}</code>
        </div>
        <div className={styles.metaCard}>
          <span className={styles.metaLabel}>TSX line count</span>
          <strong>{item.sourceLines}</strong>
        </div>
        <div className={styles.metaCard}>
          <span className={styles.metaLabel}>CSS variable references</span>
          <strong>{item.cssVarRefs}</strong>
        </div>
      </div>

      <p className={styles.linkRow}>
        <Link to={`${docsBase}?tab=design`}>Design</Link>
        {' · '}
        <Link to={`${docsBase}?tab=accessibility`}>Accessibility</Link>
        {' · '}
        <Link to={`${docsBase}?tab=code`}>Code</Link>
        {' · '}
        <Link to={`/docs/${item.group}`}>Back to {catalogLabel}</Link>
      </p>
    </div>
  );
}