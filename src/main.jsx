import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';

const root = document.getElementById('root');
// 404.html is served for unknown URLs, so render the page it was built for.
const path = root.dataset.path || window.location.pathname;
const app = (
  <StrictMode>
    <App path={path} />
  </StrictMode>
);

// The production build ships pre-rendered HTML (see scripts/prerender.js); reuse it.
// In development the root is empty, so render from scratch.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
