// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import {themes as prismThemes} from 'prism-react-renderer';

const siteUrl = process.env.DOCUSAURUS_URL || 'http://localhost:3000';
const baseUrl = process.env.DOCUSAURUS_BASE_URL || '/';

if (
  process.env.NODE_ENV === 'production' &&
  process.env.DOCUSAURUS_BUILD_MODE !== 'local'
) {
  const missing = [
    ['DOCUSAURUS_URL', process.env.DOCUSAURUS_URL],
    ['DOCUSAURUS_BASE_URL', process.env.DOCUSAURUS_BASE_URL],
  ].filter(([, value]) => !value).map(([name]) => name);

  if (missing.length > 0) {
    throw new Error(`Set ${missing.join(' and ')} before building for production.`);
  }
}

try {
  const parsedSiteUrl = new URL(siteUrl);
  if (
    !['http:', 'https:'].includes(parsedSiteUrl.protocol) ||
    parsedSiteUrl.pathname !== '/' ||
    parsedSiteUrl.search ||
    parsedSiteUrl.hash ||
    parsedSiteUrl.username ||
    parsedSiteUrl.password
  ) {
    throw new Error('Value must be an HTTP(S) origin without credentials, path, query, or fragment.');
  }
} catch {
  throw new Error(`DOCUSAURUS_URL must be an absolute HTTP(S) URL. Received: ${siteUrl}`);
}

if (!baseUrl.startsWith('/') || !baseUrl.endsWith('/')) {
  throw new Error('DOCUSAURUS_BASE_URL must start and end with /.');
}

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Knowledge Base',
  tagline: 'Internal documents for developers at CNC',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  url: siteUrl,
  baseUrl,

  // Used by the Docusaurus deployment command for this repository.
  organizationName: 'nikulcnc9-bit', // Usually your GitHub org/user name.
  projectName: 'cnc-knowledgebase', // Usually your repo name.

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
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'Knowledge Base',
        logo: {
          alt: 'CNC Logo',
          src: 'img/cnc-logo.svg',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: 'Documentation',
          },
          {
            type: 'search',
            position: 'right',
          },
          {
            href: 'https://github.com/nikulcnc9-bit/cnc-knowledgebase',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'light',
        copyright: `Copyright (c) ${new Date().getFullYear()} Code and Core. All rights reserved.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
