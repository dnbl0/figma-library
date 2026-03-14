import React, {useEffect} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

export default function DesignSystemTokensPage(): React.ReactElement {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.location.replace('/docs/design-tokens');
    }
  }, []);

  return (
    <Layout title="Redirecting" description="Redirecting to canonical design tokens docs route.">
      <main className="container margin-vert--lg">
        <h1>Redirecting…</h1>
        <p>
          This legacy route has moved. Continue to <Link to="/docs/design-tokens">Design Tokens documentation</Link>.
        </p>
      </main>
    </Layout>
  );
}
