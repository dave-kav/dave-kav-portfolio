import { describe, expect, it } from 'vitest';
import { classifyLink } from '../../../../shared/analytics/client';
import { onRequestPost } from '../../../../shared/analytics/event-function';

describe('classifyLink', () => {
  const host = 'dave-kav.com';

  it('counts CV, contact and outbound links', () => {
    expect(classifyLink('https://davidkavanagh.work', host)).toEqual({ event: 'cv_download', target: 'cv' });
    expect(classifyLink('mailto:work@dave-kav.com', host)).toEqual({ event: 'contact_click', target: 'email' });
    expect(classifyLink('https://github.com/dave-kav', host)).toEqual({ event: 'contact_click', target: 'github' });
    expect(classifyLink('https://www.linkedin.com/in/dave-kav', host)).toEqual({ event: 'contact_click', target: 'linkedin' });
    expect(classifyLink('https://github.com/dave-kav/some-repo', host)).toEqual({
      event: 'outbound_click',
      target: 'github/some-repo',
    });
    expect(classifyLink('https://davekav.substack.com/p/post', host)).toEqual({
      event: 'outbound_click',
      target: 'davekav.substack.com',
    });
  });

  it('ignores internal and non-web links', () => {
    expect(classifyLink('/blogs', host)).toBeNull();
    expect(classifyLink('https://www.dave-kav.com/', host)).toBeNull();
    expect(classifyLink('#contact', host)).toBeNull();
    expect(classifyLink('tel:123', host)).toBeNull();
  });
});

describe('event function', () => {
  const call = (body: string, headers: Record<string, string> = {}) => {
    const points: unknown[] = [];
    const request = new Request('https://dave-kav.com/api/event', { method: 'POST', body, headers });
    const env = { EVENTS: { writeDataPoint: (p: unknown) => points.push(p) } };
    return onRequestPost({ request, env }).then((res) => ({ status: res.status, points }));
  };

  it('stores a valid event without identifying data', async () => {
    const { status, points } = await call(
      JSON.stringify({ event: 'cv_download', target: 'CV', via: 'link', path: '/', ip: '1.2.3.4' })
    );
    expect(status).toBe(204);
    expect(points).toEqual([
      { indexes: ['cv_download'], blobs: ['dave-kav.com', 'cv_download', 'cv', 'link', '/', ''], doubles: [1] },
    ]);
  });

  it('rejects unknown events, other origins and bots', async () => {
    expect((await call(JSON.stringify({ event: 'nope' }))).status).toBe(400);
    expect((await call('not json')).status).toBe(400);
    expect((await call('{"event":"cv_download"}', { Origin: 'https://evil.example' })).status).toBe(403);
    const bot = await call('{"event":"cv_download"}', { 'User-Agent': 'Googlebot/2.1' });
    expect(bot.points).toHaveLength(0);
  });
});
