// Writes the rendered page into dist/index.html after `vite build`.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const dist = path.resolve('dist');
const ssrDir = path.resolve('dist-ssr');
const { render } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);

const file = path.join(dist, 'index.html');
const template = fs.readFileSync(file, 'utf8');
const marker = '<div id="root"></div>';
if (!template.includes(marker)) throw new Error('Root element not found in dist/index.html');

fs.writeFileSync(file, template.replace(marker, `<div id="root">${render()}</div>`));
fs.rmSync(ssrDir, { recursive: true, force: true });
console.log('Pre-rendered dist/index.html');
