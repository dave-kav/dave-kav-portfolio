export const SITE_URL = 'https://dave-kav.com';

export interface PageMeta {
  /** Full document title, e.g. "Writing - David Kavanagh". */
  title: string;
  description: string;
  /** Path relative to the site root, e.g. "/blogs". */
  path: string;
}

/**
 * Per-route metadata. Used at runtime by usePageMeta and at build time by the
 * pre-renderer, so link unfurlers that don't run JS see the right tags.
 */
export const PAGE_META: Record<string, PageMeta> = {
  '/': {
    title: 'David Kavanagh - Engineering Manager',
    description:
      'David Kavanagh is an engineering manager in Dublin, Ireland, leading teams that build payments and financial systems.',
    path: '/',
  },
  '/blogs': {
    title: 'Writing - David Kavanagh',
    description:
      'Writing by David Kavanagh on software engineering, distributed systems, and building things.',
    path: '/blogs',
  },
};

export const pageUrl = (path: string) => `${SITE_URL}${path}`;
