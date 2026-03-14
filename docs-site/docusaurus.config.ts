import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'IE Design Systems',
  tagline: 'Components, compositions, layouts and tokens in one place',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://example.com',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'figma-library',
  projectName: 'design-system-docs',

  onBrokenLinks: 'throw',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: undefined,
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          editUrl: undefined,
          // Useful options to enforce blogging best practices
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // Replace with your project's social card
    image: 'img/docusaurus-social-card.jpg',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'IE Design Systems',
      logo: {
        alt: 'Design System Logo',
        src: 'img/logo.svg',
      },
      items: [
        {to: '/brands', label: 'Brands', position: 'left'},
        {to: '/tmca/lexus', label: 'TMCA · Lexus', position: 'left'},
        {to: '/tmca/toyota', label: 'TMCA · Toyota', position: 'left'},
        {to: '/docs/getting-started/value-of-a-design-system', label: 'Getting Started', position: 'left'},
        {to: '/docs/foundations', label: 'Foundations', position: 'left'},
        {to: '/docs/components', label: 'Components', position: 'left'},
        {to: '/docs/layouts', label: 'Layouts', position: 'left'},
        {to: '/docs/compositions', label: 'Compositions', position: 'left'},
        {to: '/docs/resources-tools', label: 'Resources & Tools', position: 'left'},
        {
          href: 'https://github.com/',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            {
              label: 'Overview',
              to: '/docs/intro',
            },
            {
              label: 'Getting Started',
              to: '/docs/getting-started/value-of-a-design-system',
            },
            {
              label: 'Foundations',
              to: '/docs/foundations',
            },
            {
              label: 'Brands',
              to: '/brands',
            },
          ],
        },
        {
          title: 'More',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Figma Library. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
