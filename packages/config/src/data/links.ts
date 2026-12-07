/**
 * Canonical URLs shared by every site (dave-kav.com, dave-kav.dev).
 * Change a link here and it updates everywhere.
 */
export const links = {
  email: 'work@dave-kav.com',
  mailto: 'mailto:work@dave-kav.com',
  github: 'https://github.com/dave-kav',
  linkedin: 'https://linkedin.com/in/dave-kav',
  substack: 'https://davekav.substack.com',
  substackFeed: 'https://davekav.substack.com/feed',
  substackSubscribe: 'https://davekav.substack.com/subscribe',
  cv: 'https://davidkavanagh.work',
  site: 'https://dave-kav.com',
  terminal: 'https://dave-kav.dev',
} as const;

export type Links = typeof links;
