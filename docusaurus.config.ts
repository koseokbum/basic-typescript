import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: '기초 튼튼 TypeScript',
  tagline: 'Python/R 사용자를 위한 TypeScript 기초 다지기',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://koseokbum.github.io',
  baseUrl: '/basic-typescript/',

  // GitHub pages deployment config.
  organizationName: 'koseokbum',
  projectName: 'basic-typescript',
  deploymentBranch: 'gh-pages',
  trailingSlash: false,

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'ko',
    locales: ['ko'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.ts',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: '기초 튼튼 TypeScript',
      logo: {
        alt: 'TypeScript 학습 노트 로고',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'bookSidebar',
          position: 'left',
          label: '목차',
        },
        {
          href: 'https://github.com/koseokbum/basic-typescript',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: '공식 자료',
          items: [
            {
              label: 'TypeScript Handbook',
              href: 'https://www.typescriptlang.org/docs/handbook/intro.html',
            },
            {
              label: 'TypeScript Playground',
              href: 'https://www.typescriptlang.org/play',
            },
          ],
        },
        {
          title: '더 보기',
          items: [
            {
              label: 'GitHub 저장소',
              href: 'https://github.com/koseokbum/basic-typescript',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} koseokbum. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'json', 'diff'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
