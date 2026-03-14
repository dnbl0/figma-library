import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import LexusLogo from './lexus-logo.svg';
import styles from '../styles.module.css';

export default function TmcaLexusPage(): React.ReactElement {
  return (
    <Layout title="TMCA · Lexus" description="TMCA Lexus design system context.">
      <main className="container margin-vert--lg">
        <h1>TMCA · Lexus</h1>
        <LexusLogo className={styles.brandLogo} role="img" aria-label="Lexus logo" />
        <p>Lexus is active. Core structure is shared; branding is applied through tokens and brand-specific assets.</p>

        <section className={styles.cardGrid}>
          <article className={styles.surfaceCard}>
            <h2>Workflows</h2>
            <div className={styles.actions}>
              <Link className="button button--primary button--sm" to="/docs/components">
                Component docs
              </Link>
              <Link className="button button--secondary button--sm" to="/design-system/components">
                Visual catalog
              </Link>
              <Link className="button button--secondary button--sm" to="/docs/resources-tools/figma-ui-kits">
                Figma UI kits
              </Link>
            </div>
          </article>

          <article className={styles.surfaceCard}>
            <h2>Documentation paths</h2>
            <ul>
              <li><Link to="/docs/foundations">Foundations</Link></li>
              <li><Link to="/docs/components">Components</Link></li>
              <li><Link to="/docs/layouts">Layouts</Link></li>
              <li><Link to="/docs/compositions">Compositions</Link></li>
            </ul>
          </article>

          <article className={styles.surfaceCard}>
            <h2>Contribute improvements</h2>
            <p>Have a new component or iteration idea? Propose it through the governance flow.</p>
            <Link className="button button--outline button--primary button--sm" to="/docs/getting-started/propose-a-change">
              Propose a change
            </Link>
          </article>
        </section>
      </main>
    </Layout>
  );
}
