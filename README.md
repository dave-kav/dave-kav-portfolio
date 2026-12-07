# dave-kav-portfolio

Monorepo for personal portfolio sites.

## Structure

```
dave-kav-portfolio/
├── apps/
│   ├── com/        # dave-kav.com - Editorial portfolio
│   ├── dev/        # dave-kav.dev - Terminal interface
│   └── resume/     # LaTeX resume generator
├── packages/
│   └── config/     # Shared data and types (TypeScript)
├── shared/
│   └── analytics/  # Event tracker + Pages Function used by com and dev
└── .github/
    └── workflows/  # Path-filtered CI/CD
```

## How It Works

- **Shared config**: All apps import from `@dave-kav/config` at build time
- **Path-filtered CI**: Changes to `packages/config/` trigger rebuilds of dependent apps
- **Resume**: Generated from config data, compiled to PDF, uploaded to R2

## Development

```bash
pnpm install
pnpm dev:com    # Run dave-kav.com locally
pnpm dev:dev    # Run dave-kav.dev locally
```

## Build and pre-rendering

`com` and `dev` are Vite + React apps. `pnpm build` in either app:

1. builds the client bundle into `build/`,
2. builds `src/entry-server.tsx` for Node into `build-ssr/`,
3. runs `scripts/prerender.mjs`, which renders each route to static HTML
   (`/` → `build/index.html`, `/blogs` → `build/blogs.html`) and removes `build-ssr/`.

The browser then hydrates that markup (`src/main.tsx`). To pre-render a new
route, add it to the `prerender.mjs` arguments in the app's `build` script.
Unknown paths fall back to `index.html` through Cloudflare Pages' SPA mode, so
don't add a top-level `404.html` or a `/* /index.html 200` rule in `_redirects`
(that rule would override the pre-rendered pages).

Code that touches `window`, `document` or `localStorage` must run in an effect
or be guarded, because it also runs in Node at build time.

## Deployment

All deployments are automated via GitHub Actions on push to `main`.

| App | Trigger Paths | Target |
|-----|---------------|--------|
| com | `apps/com/**`, `packages/config/**`, `shared/**` | Cloudflare Pages |
| dev | `apps/dev/**`, `packages/config/**`, `shared/**` | Cloudflare Pages |
| resume | `apps/resume/**`, `packages/config/data/**` | Cloudflare R2 |

### Manual Deployment

Workflows can be triggered manually from the Actions tab or via CLI:

```bash
gh workflow run deploy-com.yml
gh workflow run deploy-dev.yml
gh workflow run build-resume.yml
```

### Required Secrets

| Secret | Used By |
|--------|---------|
| `CLOUDFLARE_API_TOKEN` | All workflows |
| `CLOUDFLARE_ACCOUNT_ID` | All workflows |

### Cloudflare Setup

- **Pages projects**: `dave-kav-com`, `dave-kav-dev` (direct upload via wrangler)
- **R2 bucket**: `dave-kav-resume` with public access enabled
- **Analytics**: Cloudflare Web Analytics (page views) plus a `/api/event` Pages Function writing to Workers Analytics Engine (clicks, terminal commands). See [docs/analytics.md](docs/analytics.md).

## URLs

- https://dave-kav.com
- https://dave-kav.dev
- https://davidkavanagh.work
