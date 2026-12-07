import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import App from './App';
import { PAGE_META, PageMeta } from './pageMeta';

export function render(url: string): string {
  return renderToString(
    <React.StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </React.StrictMode>
  );
}

/** Per-route head metadata for the pre-renderer (see scripts/prerender.mjs). */
export function meta(url: string): PageMeta | undefined {
  return PAGE_META[url];
}
