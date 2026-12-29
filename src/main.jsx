import React from 'react';
import { hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { reportWebVitals } from './lib/vitals';

const container = document.getElementById('root');

/**
 * `scripts/prerender.mjs` writes the fully rendered page into this container at
 * build time, so the first paint already contains real content (and real
 * metadata) for crawlers. Hydration reuses that markup instead of rebuilding it,
 * which avoids a visible flash on load.
 */
hydrateRoot(
  container,
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

reportWebVitals();
