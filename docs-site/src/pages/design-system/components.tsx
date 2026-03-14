import React, {useEffect} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

export default function DesignSystemComponentsPage(): React.ReactElement {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.location.replace('/docs/components');
    }
  }, []);

  return (
    <Layout title="Redirecting" description="Redirecting to canonical components docs route.">
      <main className="container margin-vert--lg">
        <h1>Redirecting…</h1>
        <p>
          This legacy route has moved. Continue to <Link to="/docs/components">Components documentation</Link>.
        </p>
      </main>
    </Layout>
  );
}
