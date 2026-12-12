// Local preview that behaves like GitHub Pages: same sub-path, same 404.html.
// Usage: npm run dev
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { site } from './src/site.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const BASE = new URL(site.url).pathname;
const PORT = Number(process.env.PORT) || 5300;
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml',
  '.jpg': 'image/jpeg',
  '.pdf': 'application/pdf',
};

http
  .createServer((req, res) => {
    const url = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    const send = (status, file) => {
      res.writeHead(status, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
      fs.createReadStream(file).pipe(res);
    };
    if (!url.startsWith(BASE)) {
      res.writeHead(302, { Location: BASE });
      return res.end();
    }
    let file = path.join(ROOT, url.slice(BASE.length));
    if (!file.startsWith(ROOT)) return send(404, path.join(ROOT, '404.html'));
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
      if (!url.endsWith('/')) {
        res.writeHead(301, { Location: `${url}/` });
        return res.end();
      }
      file = path.join(file, 'index.html');
    }
    return fs.existsSync(file) ? send(200, file) : send(404, path.join(ROOT, '404.html'));
  })
  .listen(PORT, () => console.log(`http://localhost:${PORT}${BASE}`));
