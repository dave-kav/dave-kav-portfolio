import { formatDate, htmlToText, toIsoDate } from './text';

describe('htmlToText', () => {
  it('strips tags and collapses whitespace', () => {
    expect(htmlToText('<p>Hello <strong>world</strong></p>\n\n<p>again</p>')).toBe('Hello world again');
  });

  it('never renders markup or runs handlers', () => {
    const onError = jest.fn();
    (window as any).__xss = onError;
    expect(htmlToText('<img src=x onerror="window.__xss()">safe')).toBe('safe');
    expect(onError).not.toHaveBeenCalled();
  });
});

describe('dates', () => {
  it('formats dates for display', () => {
    expect(formatDate('2024-03-05T10:00:00Z')).toBe('5 Mar 2024');
  });

  it('returns undefined for unparseable dates instead of throwing', () => {
    expect(toIsoDate('not a date')).toBeUndefined();
    expect(toIsoDate('2024-03-05T10:00:00Z')).toBe('2024-03-05T10:00:00.000Z');
  });
});
