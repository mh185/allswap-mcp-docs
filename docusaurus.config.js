// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'AllSwap Multi-Chain Validator Docs',
  tagline: 'Pre-flight address, checksum, and memo validation across 46+ blockchains',
  url: 'https://mh185.github.io',
  baseUrl: '/allswap-mcp-docs/',
  organizationName: 'mh185',
  projectName: 'allswap-mcp-docs',
  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },
  presets: [
    [
      'classic',
      ({
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.js',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],
  themeConfig: ({
    navbar: {
      title: 'AllSwap Security Docs',
      items: [
        { href: 'https://allswap.io/tools/address-validator', label: 'Live Validator', position: 'left' },
        { href: 'https://allswap.io/learn', label: 'Learn', position: 'left' },
        { href: 'https://x.com/allswapio', label: 'X (@allswapio)', position: 'right' },
        { href: 'https://github.com/mh185/multichain-memo-address-validator', label: 'GitHub', position: 'right' },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'AllSwap',
          items: [
            { label: 'AllSwap Home', href: 'https://allswap.io/' },
            { label: 'Address Validator Tool', href: 'https://allswap.io/tools/address-validator' },
            { label: 'Cross-Chain Security Guides', href: 'https://allswap.io/learn' },
          ],
        },
        {
          title: 'Community',
          items: [
            { label: 'X (@allswapio)', href: 'https://x.com/allswapio' },
            { label: 'GitHub SDK', href: 'https://github.com/mh185/multichain-memo-address-validator' },
          ],
        },
      ],
      copyright: 'Copyright © 2026 AllSwap. Built with Docusaurus.',
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  }),
};

export default config;
