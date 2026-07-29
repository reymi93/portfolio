// Site-wide settings. Edit this file to rebrand the theme — every page,
// the RSS feed, and Open Graph tags read from here.

export const SITE = {
  /** Site name — used in the header brand, <title>, and og:site_name. */
  title: 'Reymi López',
  /** Default meta description for pages that don't set their own. */
  description:
    'Software Engineer specializing in React, Next.js, React Native & Expo. Fullstack web & mobile.',
  /** Description of the RSS feed at /rss.xml. */
  rssDescription: 'Notes and updates from Reymi López.',
  /** Default social share image, relative to the site root (see public/). */
  ogImage: '/og.jpg',
  /** Footer credit line. */
  footerText: 'Portfolio · TypeScript · React · Expo',
} as const;

export const LINKS = {
  email: 'lopezreymi917@gmail.com',
  github: 'https://github.com/reymi93',
  linkedin: 'https://www.linkedin.com/in/reymilopez',
  mailto: 'mailto:lopezreymi917@gmail.com',
} as const;

/** Header navigation — Keel-style routes with i18n labels. */
export const NAV_ITEMS = [
  { href: '/', label: 'Inicio', i18n: 'nav.home' },
  { href: '/about/', label: 'Sobre mí', i18n: 'nav.about' },
  { href: '/works/', label: 'Proyectos', i18n: 'nav.works' },
] as const;
