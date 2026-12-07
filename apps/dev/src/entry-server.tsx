import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { config } from '@fortawesome/fontawesome-svg-core';
import App from './App';
import { ThemeProvider } from './context/ThemeContext';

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
