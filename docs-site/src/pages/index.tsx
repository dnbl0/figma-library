import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link
            className="button button--primary button--lg"
            to="/docs/getting-started/value-of-a-design-system">
            Get started
          </Link>
          <Link
            className="button button--outline button--primary button--lg"
            to="/brands">
            Choose brand &amp; system
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title="Design system"
      description="Design system documentation site for components, layouts, and tokens.">
      <HomepageHeader />
      <main>
        <section className={styles.section}>
          <div className="container">
            <div className={styles.splitHero}>
              <article className={styles.surfaceCard}>
                <Heading as="h2">Design and develop from one system</Heading>
                <p>
                  Build coherent multi-brand experiences from shared foundations, components,
                  layouts, and implementation guidance.
                </p>
                <p className={styles.metaText}>Accessible defaults. Predictable behavior. Faster delivery.</p>
              </article>
              <article className={styles.surfaceCard}>
                <Heading as="h2">Choose your maker path</Heading>
                <p>
                  Start with design assets or development guides, then jump into component documentation.
                </p>
                <div className={styles.inlineActions}>
                  <Link className="button button--primary button--sm" to="/docs/resources-tools/figma-ui-kits">
                    Start designing
                  </Link>
                  <Link className="button button--secondary button--sm" to="/docs/resources-tools/github-repository">
                    Start developing
                  </Link>
                </div>
              </article>
            </div>

            <div className={styles.platformBar}>
              <span className={styles.platformChip}>Web</span>
              <span className={styles.platformChip}>TMCA · Lexus</span>
              <span className={styles.platformChip}>TMCA · Toyota</span>
              <span className={styles.platformChip}>Bupa · Coming soon</span>
              <span className={styles.platformChip}>Dulux · Coming soon</span>
            </div>
          </div>
        </section>

        <section className={styles.sectionMuted}>
          <div className="container">
            <Heading as="h2">Information architecture</Heading>
            <div className={styles.grid}>
              <Link className={styles.pathCard} to="/docs/getting-started/value-of-a-design-system">
                <strong>Getting Started</strong>
                <span>Adoption model, contribution path, and decision guides.</span>
              </Link>
              <Link className={styles.pathCard} to="/docs/foundations">
                <strong>Foundations</strong>
                <span>Design tokens, accessibility baseline, and visual primitives.</span>
              </Link>
              <Link className={styles.pathCard} to="/docs/components">
                <strong>Components</strong>
                <span>Interactive component docs with Design / Accessibility / Code tabs.</span>
              </Link>
              <Link className={styles.pathCard} to="/docs/layouts">
                <strong>Layouts</strong>
                <span>Structural patterns for page regions and responsive behavior.</span>
              </Link>
              <Link className={styles.pathCard} to="/docs/compositions">
                <strong>Compositions</strong>
                <span>Composed experiences combining multiple components.</span>
              </Link>
              <Link className={styles.pathCard} to="/docs/resources-tools">
                <strong>Resources &amp; Tools</strong>
                <span>Figma kits, repo links, and delivery tooling.</span>
              </Link>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className="container">
            <Heading as="h2">Quick access</Heading>
            <div className={styles.inlineActions}>
              <Link className="button button--outline button--primary button--sm" to="/docs/resources-tools/figma-ui-kits">
                Figma libraries
              </Link>
              <Link className="button button--outline button--primary button--sm" to="/docs/resources-tools/github-repository">
                Code repository
              </Link>
              <Link className="button button--outline button--primary button--sm" to="/brands">
                Brand selector
              </Link>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
