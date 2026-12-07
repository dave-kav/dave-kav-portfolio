// Tiny, cookie-free event tracker for dave-kav.com and dave-kav.dev.
//
// Page views come from Cloudflare Web Analytics (injected at the edge).
// That product has no custom events, so clicks and terminal commands are
// sent here to a same-origin Pages Function (functions/api/event.ts), which
// writes them to Workers Analytics Engine. Nothing identifies the visitor:
// no cookies, no storage, no IP, no user agent.
import { EVENT_ENDPOINT, EventName, TrackedEvent, cleanField } from './events';

export function track(event: EventName, target: string, via = 'link'): void {
  if (typeof window === 'undefined') return;

  const payload: TrackedEvent = {
    event,
    target: cleanField(target),
    via: cleanField(via, 16),
    path: cleanField(window.location.pathname, 128),
  };

  if (import.meta.env.DEV) {
    // eslint-disable-next-line no-console
    console.debug('[analytics]', payload);
    return;
  }

  const body = JSON.stringify(payload);
  try {
    if (navigator.sendBeacon?.(EVENT_ENDPOINT, new Blob([body], { type: 'application/json' }))) return;
  } catch {
    // fall through to fetch
  }
  fetch(EVENT_ENDPOINT, {
    method: 'POST',
    body,
    keepalive: true,
    headers: { 'Content-Type': 'application/json' },
  }).catch(() => {});
}

const CV_HOSTS = ['davidkavanagh.work'];

/** Work out what a link is, or null if it isn't worth tracking. */
export function classifyLink(href: string, currentHost: string): { event: EventName; target: string } | null {
  if (href.startsWith('mailto:')) return { event: 'contact_click', target: 'email' };

  let url: URL;
  try {
    url = new URL(href, `https://${currentHost}`);
  } catch {
    return null;
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return null;

  const host = url.hostname.replace(/^www\./, '');
  if (host === currentHost.replace(/^www\./, '')) return null; // internal navigation, counted as a page view

  if (CV_HOSTS.includes(host) || /\.pdf$/i.test(url.pathname)) return { event: 'cv_download', target: 'cv' };
  if (host === 'github.com') {
    // Profile vs a specific repo
    const repo = url.pathname.split('/').filter(Boolean)[1];
    return repo ? { event: 'outbound_click', target: `github/${repo}` } : { event: 'contact_click', target: 'github' };
  }
  if (host === 'linkedin.com' || host.endsWith('.linkedin.com')) return { event: 'contact_click', target: 'linkedin' };
  return { event: 'outbound_click', target: host };
}

/**
 * Count clicks on external links anywhere on the page with one listener, so
 * components don't need wiring. Returns a cleanup function.
 */
export function installLinkTracking(): () => void {
  const onClick = (e: MouseEvent) => {
    const anchor = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
    if (!anchor) return;
    const hit = classifyLink(anchor.getAttribute('href') ?? '', window.location.hostname);
    if (hit) track(hit.event, hit.target, 'link');
  };
  // Capture phase plus auxclick so middle-clicks and stopPropagation() don't hide clicks.
  document.addEventListener('click', onClick, true);
  document.addEventListener('auxclick', onClick, true);
  return () => {
    document.removeEventListener('click', onClick, true);
    document.removeEventListener('auxclick', onClick, true);
  };
}
