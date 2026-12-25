import Home from './pages/Home.jsx';
import ServicePage from './pages/ServicePage.jsx';
import ProductPage from './pages/ProductPage.jsx';
import Privacy from './pages/Privacy.jsx';
import NotFound from './pages/NotFound.jsx';
import { SERVICES } from './data/services.jsx';
import { PRODUCTS, productPath } from './data/products.js';

export const HOME_TITLE = 'Escodic | Custom Software, Web & Mobile App Development';

// Every page the site has. scripts/prerender.js writes one HTML file per route.
export const ROUTES = [
  { path: '/', title: HOME_TITLE, render: () => <Home /> },
  ...SERVICES.map((s) => ({
    path: `/services/${s.slug}/`,
    title: s.metaTitle,
    description: s.metaDescription,
    render: () => <ServicePage service={s} />,
  })),
  ...PRODUCTS.map((p) => ({
    path: productPath(p),
    title: p.metaTitle,
    description: p.metaDescription,
    render: () => <ProductPage product={p} />,
  })),
  {
    path: '/privacy/',
    title: 'Privacy Policy | Escodic',
    description: 'How Escodic collects, uses and protects personal data, and your rights under the GDPR.',
    render: () => <Privacy />,
  },
];

export const NOT_FOUND = { path: '/404', title: 'Page not found | Escodic', render: () => <NotFound /> };

export function normalize(pathname) {
  let p = pathname.replace(/index\.html$/, '');
  if (!p.endsWith('/')) p += '/';
  return p;
}

export function findRoute(pathname) {
  const p = normalize(pathname);
  return ROUTES.find((r) => r.path === p) || NOT_FOUND;
}
