import type { TimelineItem } from '@dave-kav/config';

/** Start year of a period such as "Jan 2021 - Present"; ongoing roles sort first. */
export const getStartYear = (period: string): number => {
  if (period.includes('Present')) return Number.POSITIVE_INFINITY;
  const match = period.match(/(\d{4})/);
  return match ? parseInt(match[1], 10) : 0;
};

/** Merge work and education into one list, newest first. */
export const buildTimeline = (items: TimelineItem[]): TimelineItem[] =>
  [...items].sort((a, b) => getStartYear(b.period) - getStartYear(a.period));
