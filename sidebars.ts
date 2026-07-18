import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  bookSidebar: [
    'index',
    {
      type: 'category',
      label: '1부 — 시작하기',
      collapsed: false,
      items: [
        'part1/what-is-typescript',
        'part1/setup',
        'part1/first-program',
      ],
    },
    {
      type: 'category',
      label: '2부 — 타입 기초',
      collapsed: false,
      items: [
        'part2/basic-types',
        'part2/objects-interfaces',
        'part2/functions',
        'part2/unions-narrowing',
      ],
    },
    {
      type: 'category',
      label: '3부 — 한 걸음 더',
      collapsed: false,
      items: [
        'part3/classes',
        'part3/generics',
        'part3/utility-types',
        'part3/modules',
        'part3/tsconfig',
      ],
    },
    {
      type: 'category',
      label: '4부 — 다음 단계',
      collapsed: false,
      items: [
        'part4/async',
        'part4/toward-react',
        'part4/resources',
      ],
    },
  ],
};

export default sidebars;
