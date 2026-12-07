/** Turn an HTML fragment (e.g. an RSS excerpt) into plain text without executing it. */
export const htmlToText = (html: string): string => {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  return (doc.body.textContent ?? '').replace(/\s+/g, ' ').trim();
};

export const formatDate = (dateString: string): string =>
  new Date(dateString).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

/** ISO string for a <time dateTime>, or undefined when the date can't be parsed. */
export const toIsoDate = (dateString: string): string | undefined => {
  const date = new Date(dateString);
  return Number.isNaN(date.getTime()) ? undefined : date.toISOString();
};
