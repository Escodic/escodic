// After `vite build`: writes one pre-rendered HTML file per route, plus 404.html and sitemap.xml.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const SITE = 'https://escodic.com';
const dist = path.resolve('dist');
const ssrDir = path.resolve('dist-ssr');
const { render, ROUTES, NOT_FOUND } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const marker = '<div id="root"></div>';
if (!template.includes(marker)) throw new Error('Root element not found in dist/index.html');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// Replace the content of a tag/attribute that must exist in the template.
function swap(html, regex, value) {
  if (!regex.test(html)) throw new Error(`Pattern not found in template: ${regex}`);
  return html.replace(regex, (_, before, after) => before + value + after);
}

function page(route, { noindex = false, rootPath } = {}) {
  let html = template;
  const url = SITE + route.path;
  if (route.path !== '/') {
    const title = esc(route.title);
    html = swap(html, /(<title>)[^<]*(<\/title>)/, title);
    html = swap(html, /(<meta property="og:title" content=")[^"]*(")/, title);
    html = swap(html, /(<meta name="twitter:title" content=")[^"]*(")/, title);
    html = swap(html, /(<link rel="canonical" href=")[^"]*(")/, url);
    html = swap(html, /(<meta property="og:url" content=")[^"]*(")/, url);
    if (route.description) {
      const d = esc(route.description);
      html = swap(html, /(<meta name="description" content=")[^"]*(")/, d);
      html = swap(html, /(<meta property="og:description" content=")[^"]*(")/, d);
      html = swap(html, /(<meta name="twitter:description" content=")[^"]*(")/, d);
    }
  }
  if (noindex) {
    html = swap(html, /(<meta name="robots" content=")[^"]*(")/, 'noindex');
    html = html.replace(/\s*<link rel="canonical"[^>]*>/, '');
  }
  const attr = rootPath ? ` data-path="${rootPath}"` : '';
  return html.replace(marker, `<div id="root"${attr}>${render(route.path)}</div>`);
}

for (const route of ROUTES) {
  const dir = path.join(dist, route.path);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), page(route));
}
fs.writeFileSync(path.join(dist, '404.html'), page(NOT_FOUND, { noindex: true, rootPath: NOT_FOUND.path }));

const today = new Date().toISOString().slice(0, 10);
const urls = ROUTES.map(
  (r) => `  <url>\n    <loc>${SITE}${r.path}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`
).join('\n');
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
);

fs.rmSync(ssrDir, { recursive: true, force: true });
console.log(`Pre-rendered ${ROUTES.length} pages, 404.html and sitemap.xml`);
