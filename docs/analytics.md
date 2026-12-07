# Analytics

Both sites use cookie-free analytics, so no consent banner is needed. Nothing
stored identifies a visitor: no cookies, no local storage, no IP address, no
user agent.

## Page views: Cloudflare Web Analytics

Page views, referrers, countries, devices and Core Web Vitals come from
[Cloudflare Web Analytics](https://developers.cloudflare.com/web-analytics/).
It is switched on per zone in the Cloudflare dashboard (automatic setup), and
Cloudflare injects the beacon at the edge, so there is no snippet in this repo.
It follows client-side route changes on its own.

Dashboard: Cloudflare > Analytics & Logs > Web Analytics. Both dave-kav.com and
dave-kav.dev are set to "Enable" (EU visitors included).

Don't also add the beacon `<script>` to `index.html`: Cloudflare doesn't allow
two snippets on one page.

## Events: Workers Analytics Engine

Web Analytics has no custom events, so key actions are sent to a small Pages
Function on each site, `POST /api/event` (`apps/*/functions/api/event.ts`),
which writes them to the `portfolio_events` Analytics Engine dataset.

| event              | target examples                         | via                          |
| ------------------ | --------------------------------------- | ---------------------------- |
| `cv_download`      | `cv`                                    | `link`, `palette`            |
| `contact_click`    | `email`, `github`, `linkedin`           | `link`, `palette`            |
| `outbound_click`   | `davekav.substack.com`, `github/<repo>` | `link`                       |
| `palette_command`  | `blogs`, `terminal`, `terminal-shortcut`| `palette`, `keyboard`        |
| `terminal_command` | `help`, `cat`, `sudo`, `not-found`      | `terminal`                   |

Terminal events carry only the canonical command name. Arguments and unknown
input are never sent.

Columns: `index1` = event, `blob1` = site host, `blob2` = event,
`blob3` = target, `blob4` = via, `blob5` = path, `blob6` = country,
`double1` = 1. Rows from `*.pages.dev` preview deployments have their preview
host in `blob1`, so filter on the real domains. Data is kept for 3 months.

Code: `shared/analytics/` (client tracker, event list, function handler). Clicks
on external links are picked up by one document-level listener installed in
each app's `main.tsx`, so new links are tracked without extra wiring. In
`vite dev`, events are logged to the console instead of sent.

### Querying

Create an API token with **Account > Account Analytics > Read**, then:

```sh
curl "https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/analytics_engine/sql" \
  -H "Authorization: Bearer $TOKEN" \
  --data "
    SELECT blob1 AS site, blob2 AS event, blob3 AS target, SUM(_sample_interval) AS count
    FROM portfolio_events
    WHERE timestamp > NOW() - INTERVAL '30' DAY
      AND blob1 IN ('dave-kav.com', 'dave-kav.dev')
    GROUP BY site, event, target
    ORDER BY count DESC
    FORMAT JSON"
```

Top terminal commands:

```sql
SELECT blob3 AS command, SUM(_sample_interval) AS runs
FROM portfolio_events
WHERE blob2 = 'terminal_command' AND blob1 = 'dave-kav.dev'
  AND timestamp > NOW() - INTERVAL '30' DAY
GROUP BY command ORDER BY runs DESC
```

### Local testing

```sh
pnpm build:com && cd apps/com && npx wrangler pages dev
curl -i -X POST localhost:8788/api/event -d '{"event":"cv_download","target":"cv"}'
```

## Config notes

Each app has a `wrangler.toml` holding the Analytics Engine binding. With that
file present, Pages treats it as the source of truth for bindings and
compatibility settings, so change them here rather than in the dashboard. The
deploy workflows run wrangler from `apps/<app>` so it finds `functions/` and
`wrangler.toml`.
