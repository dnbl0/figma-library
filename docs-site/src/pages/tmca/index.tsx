import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

export default function TmcaPage(): React.ReactElement {
  return (
    <Layout title="TMCA" description="TMCA brand systems.">
      <main className="container margin-vert--lg">
        <h1>TMCA</h1>
        <p>Choose the TMCA system context, then follow shared documentation paths.</p>

        <section className={styles.cardGrid}>
          <article className={styles.surfaceCard}>
            <h2>Active systems</h2>
            <p>Both Lexus and Toyota are live. Use one shared documentation model with brand-specific presentation.</p>
            <div className={styles.actions}>
              <Link className="button button--primary button--sm" to="/tmca/lexus">
                Open Lexus
              </Link>
              <Link className="button button--secondary button--sm" to="/tmca/toyota">
                Open Toyota
              </Link>
            </div>
          </article>

          <article className={styles.surfaceCard}>
            <h2>Shared paths</h2>
            <ul>
              <li><Link to="/docs/foundations">Foundations</Link></li>
              <li><Link to="/docs/components">Components</Link></li>
              <li><Link to="/docs/layouts">Layouts</Link></li>
              <li><Link to="/docs/compositions">Compositions</Link></li>
              <li><Link to="/docs/resources-tools">Resources &amp; tools</Link></li>
            </ul>
          </article>
        </section>
      </main>
    </Layout>
  );
}
