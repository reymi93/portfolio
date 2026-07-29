export const HERO_STACK_CHIPS = [
  'TypeScript',
  'React',
  'Next.js',
  'React Native',
  'Expo',
] as const;

export type StackItem =
  | { kind: 'text'; label: string; strong?: boolean }
  | { kind: 'i18n'; key: string };

export const stackGroups: ReadonlyArray<{
  titleKey: string;
  items: readonly StackItem[];
}> = [
  {
    titleKey: 'stack.frontend',
    items: [
      { kind: 'text', label: 'TypeScript', strong: true },
      { kind: 'text', label: 'React', strong: true },
      { kind: 'text', label: 'Next.js', strong: true },
    ],
  },
  {
    titleKey: 'stack.mobile',
    items: [
      { kind: 'text', label: 'React Native', strong: true },
      { kind: 'text', label: 'Expo', strong: true },
    ],
  },
  {
    titleKey: 'stack.backend',
    items: [
      { kind: 'text', label: 'Node.js · APIs', strong: true },
      { kind: 'i18n', key: 'stack.backendAuth' },
      { kind: 'i18n', key: 'stack.backendServerless' },
    ],
  },
  {
    titleKey: 'stack.devops',
    items: [
      { kind: 'text', label: 'CI/CD', strong: true },
      { kind: 'text', label: 'Docker', strong: true },
      { kind: 'i18n', key: 'stack.devopsCloud' },
    ],
  },
];
