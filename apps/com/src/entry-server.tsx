import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { config } from '@fortawesome/fontawesome-svg-core';
import App from './App';
import { ThemeProvider } from './context/ThemeContext';
import { PAGE_META, PageMeta } from './pageMeta';

config.autoAddCss = false;

export function render(url: string): string {
  return renderToString(
    <React.StrictMode>
      <StaticRouter location={url}>
        <ThemeProvider>
          <App />
        </ThemeProvider>
      </StaticRouter>
    </React.StrictMode>
  );
}

/** Per-route head metadata for the pre-renderer (see scripts/prerender.mjs). */
export function meta(url: string): PageMeta | undefined {
  return PAGE_META[url];
}
