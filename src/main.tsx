import { StrictMode } from 'react';
import ReactDOM from 'react-dom/client';

import App from './App';

import '@fontsource-variable/geist';
import '@fontsource-variable/geist-mono';
import './index.css';

const rootElement = document.getElementById('root')!;
if (!rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}

/**
 * PWA service worker: registered only in production builds.
 *
 * The SW's fetch handler is cache-first for everything except navigations.
 * In dev that would pin stale Vite module URLs (old dependency hashes and a
 * stale /@vite/client), breaking HMR and leaving pages with duplicate React
 * copies after dependency upgrades. Registration used to live in index.html
 * and ran in every mode.
 */
if (import.meta.env.PROD) {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker
        .register('/service-worker.js', { scope: '/' })
        .catch((registrationError) => {
          console.error('Falha ao registrar o service worker.', registrationError);
        });
    });
  }
} else if ('serviceWorker' in navigator) {
  // Self-heal dev sessions that still carry the SW (or its caches) from an
  // older run: unregister, drop the caches, then reload with a clean graph.
  // Runs once — a clean session has nothing to unregister and never reloads.
  void (async () => {
    const [registrations, cacheKeys] = await Promise.all([
      navigator.serviceWorker.getRegistrations(),
      'caches' in window ? caches.keys() : Promise.resolve([]),
    ]);

    if (registrations.length === 0 && cacheKeys.length === 0) return;

    await Promise.all([
      ...registrations.map((registration) => registration.unregister()),
      ...cacheKeys.map((key) => caches.delete(key)),
    ]);
    window.location.reload();
  })();
}
