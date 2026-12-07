import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';

export function render(url: string): string {
  void url; // single-route app
  return renderToString(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}
