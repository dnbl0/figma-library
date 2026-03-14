import React from 'react';
import Layout from '@theme/Layout';
import tokens from '@site/src/generated/design-system/tokens.json';
import summary from '@site/src/generated/design-system/summary.json';
import styles from './styles.module.css';

type TokenRecord = {
  path: string;
  category: string;
  type: string;
  value: string | number | boolean;
};

export default function DesignSystemTokensPage(): React.ReactElement {
  const rows = tokens as TokenRecord[];

  return (
    <Layout title="Design Tokens" description="Token inventory sourced from exported Figma token JSON.">
      <main className="container margin-vert--lg">
        <h1>Design Tokens</h1>
        <p>
          Total tokens indexed: <strong>{summary.tokensTotal}</strong>
        </p>

        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Token path</th>
                <th>Type</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.path}>
                  <td><code>{row.path}</code></td>
                  <td>{row.type}</td>
                  <td><code>{String(row.value)}</code></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </Layout>
  );
}
