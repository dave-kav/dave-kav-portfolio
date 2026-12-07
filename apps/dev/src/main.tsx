import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { config } from '@fortawesome/fontawesome-svg-core';
import '@fortawesome/fontawesome-svg-core/styles.css';
import App from './App';
import { ThemeProvider } from './context/ThemeContext';
import './App.css';
import { installLinkTracking } from '../../../shared/analytics/client';

// Icon CSS is bundled above so pre-rendered icons are sized before JS runs.
config.autoAddCss = false;

installLinkTracking();

const container = document.getElementById('root')!;
const app = (
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>
);

// Pages are pre-rendered at build time, so hydrate when markup is present.
// In `vite dev` the root is empty and we render from scratch.
if (container.firstElementChild) {
  ReactDOM.hydrateRoot(container, app);
} else {
  ReactDOM.createRoot(container).render(app);
}
