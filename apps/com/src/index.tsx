import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import App from './App';
import './App.css';

// The design uses a fixed light palette (see styles/home.css), so the page is
// pinned to data-theme="light" in public/index.html rather than following the
// OS setting, which made headings invisible in dark mode.
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
