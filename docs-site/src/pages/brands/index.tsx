import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import manifest from '@site/src/generated/design-system/brands.manifest.json';
import LexusLogo from '../tmca/lexus/lexus-logo.svg';
import styles from './styles.module.css';

type SystemInfo = {
  id: string;
  label: string;
  status: string;
  logo?: string;
  styleSources?: string[];
};

type BrandInfo = {
  id: string;
  label: string;
  status: string;
  logo?: string;
  systems: SystemInfo[];
};

type Manifest = {
  siteName: string;
  brands: BrandInfo[];
};

function toDocsPath(brandId: string, systemId?: string): string {
  if (systemId) {
    return `/tmca/${systemId}`;
  }
  if (brandId === 'tmca') {
    return '/tmca/lexus';
  }
  return `/${brandId}`;
}

function SystemLogo({system}: {system: SystemInfo}): React.ReactElement | null {
  if (system.logo === 'lexus') {
    return <LexusLogo className={styles.systemLogo} role="img" aria-label="Lexus logo" />;
  }
  if (system.logo === 'toyota') {
    return <span className={styles.logoFallback} aria-label="Toyota">TOYOTA</span>;
  }
  return null;
}

export default function BrandsPage(): React.ReactElement {
  const data = manifest as Manifest;

  return (
    <Layout title="Brands" description="Choose a brand and system in IE Design Systems.">
      <main className="container margin-vert--lg">
        <h1>{data.siteName} · Brands</h1>
        <p>Select a brand/system context. TMCA systems are active now, other brands are coming soon.</p>

        <section className={styles.introGrid}>
          <article className={styles.infoCard}>
            <h2>How this scales</h2>
            <p>
              Shared foundations, components, and layouts support most product UI. Brand-specific
              embellishment stays intentionally small and controlled.
            </p>
          </article>
          <article className={styles.infoCard}>
            <h2>Start here</h2>
            <div className={styles.actions}>
              <Link className="button button--primary button--sm" to="/docs/foundations">
                Foundations
              </Link>
              <Link className="button button--secondary button--sm" to="/docs/components">
                Components
              </Link>
              <Link className="button button--secondary button--sm" to="/docs/resources-tools/figma-ui-kits">
                Figma UI kits
              </Link>
            </div>
          </article>
        </section>

        <section className={styles.grid}>
          {data.brands.map((brand) => (
            <article key={brand.id} className={styles.card}>
              <div className={styles.titleRow}>
                <h2>{brand.label}</h2>
                <span className={`${styles.badge} ${brand.status === 'active' ? styles.active : styles.comingSoon}`}>
                  {brand.status === 'active' ? 'Active' : 'Coming soon'}
                </span>
              </div>

              {brand.systems.length > 0 ? (
                <ul className={styles.systemList}>
                  {brand.systems.map((system) => (
                    <li key={system.id}>
                      <div className={styles.systemRow}>
                        <SystemLogo system={system} />
                        <span>
                          <strong>{system.label}</strong> ({system.status})
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p>This brand space is currently being prepared.</p>
              )}

              <div className={styles.actions}>
                {brand.systems.length > 0 ? (
                  brand.systems.map((system) => (
                    <Link
                      key={system.id}
                      className="button button--primary button--sm"
                      to={toDocsPath(brand.id, system.id)}>
                      Open {brand.label} · {system.label}
                    </Link>
                  ))
                ) : (
                  <Link className="button button--secondary button--sm" to={toDocsPath(brand.id)}>
                    Open {brand.label}
                  </Link>
                )}
              </div>
            </article>
          ))}
        </section>

        <section className={styles.footerLinks}>
          <h2>External reference</h2>
          <p>
            For additional guidance, see the GEL documentation model and multi-brand framing used by Westpac Group.
          </p>
          <a href="https://gel.westpacgroup.com.au/" target="_blank" rel="noreferrer noopener">
            Open GEL reference site
          </a>
        </section>
      </main>
    </Layout>
  );
}
