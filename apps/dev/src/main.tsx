import React from 'react';
import ReactDOM from 'react-dom/client';
// Self-hosted variable font; only the subsets a page uses are downloaded.
import '@fontsource-variable/jetbrains-mono';
import App from './App';
import './App.css';

const container = document.getElementById('root')!;
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Pages are pre-rendered at build time, so hydrate when markup is present.
// In `vite dev` the root is empty and we render from scratch.
if (container.firstElementChild) {
  ReactDOM.hydrateRoot(container, app);
} else {
  ReactDOM.createRoot(container).render(app);
}
