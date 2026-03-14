import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import clsx from 'clsx';
import components from '@site/src/generated/design-system/components.json';
import summary from '@site/src/generated/design-system/summary.json';
import {renderables} from '@site/src/generated/design-system/renderables';
import styles from './styles.module.css';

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

function PreviewCard({item}: {item: ComponentRecord}) {
  const Renderable = renderables[item.key];

  return (
    <article className={styles.card}>
      <header className={styles.cardHeader}>
        <h3>{item.name}</h3>
        <span className={clsx(styles.badge, item.renderable ? styles.good : styles.warn)}>
          {item.renderable ? 'Live preview' : 'Catalog only'}
        </span>
      </header>
      <div className={styles.meta}>Group: {item.group}</div>
      <div className={styles.meta}>Path: <code>{item.dirPath}</code></div>
      <div className={styles.meta}>TSX lines: {item.sourceLines} · CSS var refs: {item.cssVarRefs}</div>
      {item.docPath ? (
        <div className={styles.linkRow}>
          <Link to={item.docPath}>Open component page</Link>
        </div>
      ) : null}

      <div className={styles.preview}>
        {Renderable ? (
          <Renderable data-docs-preview="true">{item.name}</Renderable>
        ) : (
          <p className={styles.fallback}>
            This component currently has complex or custom dependencies. It is listed for discovery, but live rendering is disabled until hardened.
          </p>
        )}
      </div>
    </article>
  );
}

export default function DesignSystemComponentsPage(): React.ReactElement {
  const all = components as ComponentRecord[];
  const grouped = all.reduce<Record<string, ComponentRecord[]>>((acc, item) => {
    (acc[item.group] ||= []).push(item);
    return acc;
  }, {});

  return (
    <Layout title="Design System Components" description="Catalog and live previews for design-system components.">
      <main className="container margin-vert--lg">
        <h1>Design System Components</h1>
        <p>
          Total components: <strong>{summary.componentsTotal}</strong> · Live previews available: <strong>{summary.componentsRenderable}</strong>
        </p>

        {Object.entries(grouped).map(([group, items]) => (
          <section key={group} className="margin-top--lg">
            <h2>{group}</h2>
            <div className={styles.grid}>
              {items.map((item) => (
                <PreviewCard key={item.key} item={item} />
              ))}
            </div>
          </section>
        ))}
      </main>
    </Layout>
  );
}
