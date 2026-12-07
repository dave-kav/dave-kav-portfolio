// Event names and fields shared by the browser tracker and the Pages Function
// that stores them. Keep this file free of DOM and Workers APIs.

export const EVENT_NAMES = [
  'cv_download', // CV / resume link opened
  'contact_click', // email, GitHub or LinkedIn
  'outbound_click', // any other external link (blog posts, projects, the other site)
  'palette_command', // a command palette action on dave-kav.com
  'terminal_command', // a command typed into the dave-kav.dev terminal
] as const;

export type EventName = (typeof EVENT_NAMES)[number];

export interface TrackedEvent {
  event: EventName;
  /** What was clicked or run, e.g. "github", "email", "cv", "help". */
  target: string;
  /** Where it happened, e.g. "link", "palette", "terminal". */
  via: string;
  /** Page path the event happened on. */
  path: string;
}

export const EVENT_ENDPOINT = '/api/event';

/** Lower-case, strip anything odd, cap length. Used on both sides. */
export function cleanField(value: unknown, max = 64): string {
  if (typeof value !== 'string') return '';
  return value
    .toLowerCase()
    .replace(/[^a-z0-9_./:@-]/g, '')
    .slice(0, max);
}

export function isEventName(value: unknown): value is EventName {
  return typeof value === 'string' && (EVENT_NAMES as readonly string[]).includes(value);
}
