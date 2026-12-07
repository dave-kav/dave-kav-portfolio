// Pages Function handler for POST /api/event, shared by both sites.
// Each app re-exports it from functions/api/event.ts.
//
// Writes one data point per event to Workers Analytics Engine (binding
// EVENTS, dataset portfolio_events; see each app's wrangler.toml):
//   index1  = event name
//   blob1   = site hostname    blob2 = event   blob3 = target
//   blob4   = via              blob5 = path    blob6 = country (from Cloudflare)
//   double1 = 1 (count)
// No IP address, user agent or other identifier is stored.
import { cleanField, isEventName } from './events';

interface AnalyticsEngineDataset {
  writeDataPoint(point: { indexes?: string[]; blobs?: string[]; doubles?: number[] }): void;
}

interface Env {
  EVENTS?: AnalyticsEngineDataset;
}

interface Context {
  request: Request & { cf?: { country?: string } };
  env: Env;
}

const MAX_BODY = 1024;
const BOT_UA = /bot|crawl|spider|slurp|headless|lighthouse|preview/i;

const empty = (status: number) => new Response(null, { status });

export async function onRequestPost({ request, env }: Context): Promise<Response> {
  const url = new URL(request.url);

  // Only accept beacons from our own pages.
  const origin = request.headers.get('Origin');
  if (origin && new URL(origin).host !== url.host) return empty(403);

  if (BOT_UA.test(request.headers.get('User-Agent') ?? '')) return empty(204);

  const text = await request.text();
  if (text.length > MAX_BODY) return empty(413);

  let data: Record<string, unknown>;
  try {
    data = JSON.parse(text);
  } catch {
    return empty(400);
  }
  if (!data || typeof data !== 'object' || !isEventName(data.event)) return empty(400);

  const event = data.event;
  env.EVENTS?.writeDataPoint({
    indexes: [event],
    blobs: [
      url.hostname,
      event,
      cleanField(data.target),
      cleanField(data.via, 16),
      cleanField(data.path, 128),
      request.cf?.country ?? '',
    ],
    doubles: [1],
  });

  return empty(204);
}
