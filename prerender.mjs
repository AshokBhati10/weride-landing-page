import { readFile, unlink, writeFile } from 'node:fs/promises';
import { render } from './.publish/prerender/entry-server.js';

const page = new URL('./dist/index.html', import.meta.url);
const template = await readFile(page, 'utf8');
const mount = '<div id="root"></div>';
const stylesheet = template.match(/<link rel="stylesheet" crossorigin href="(\.\/assets\/[^"]+\.css)">/);

if (!template.includes(mount)) throw new Error('Missing prerender mount in dist/index.html');
if (!stylesheet) throw new Error('Missing Vite stylesheet in dist/index.html');

const stylesheetUrl = new URL(stylesheet[1], page);
const css = (await readFile(stylesheetUrl, 'utf8'))
  .replaceAll('url(../assets/', 'url(./assets/')
  // The landing page has no text inputs. The standalone prototype owns its form styles.
  .replace(/input::(?:-moz-)?placeholder,textarea::(?:-moz-)?placeholder\{[^}]*\}/g, '');
const html = template
  .replace(stylesheet[0], () => `<style>${css}</style>`)
  .replace(mount, () => `<div id="root">${render()}</div>`);
await writeFile(page, html);
await unlink(stylesheetUrl);
