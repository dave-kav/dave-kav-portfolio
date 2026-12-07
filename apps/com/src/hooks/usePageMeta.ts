import { useEffect } from 'react';

export const SITE_URL = 'https://dave-kav.com';

interface PageMeta {
  /** Full document title, e.g. "Writing - David Kavanagh". */
  title: string;
  description: string;
  /** Path relative to the site root, e.g. "/blogs". */
  path: string;
}

const setMeta = (attr: 'name' | 'property', key: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

const setCanonical = (href: string) => {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
};

/**
 * Keeps the document title, description, canonical URL and social tags in
 * sync with the current route. index.html holds the defaults that
 * non-JS crawlers and link unfurlers see.
 */
export const usePageMeta = ({ title, description, path }: PageMeta) => {
  useEffect(() => {
    const url = `${SITE_URL}${path === '/' ? '/' : path}`;

    document.title = title;
    setMeta('name', 'description', description);
    setCanonical(url);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
  }, [title, description, path]);
};
