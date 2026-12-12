// Generates the static site into the repository root, where GitHub Pages serves it.
// Usage: npm run build   (Node 18 or newer, no dependencies)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { site } from './src/site.mjs';
import { projects } from './src/projects.mjs';
import { page } from './src/components.mjs';
import { homePage } from './src/home.mjs';
import { projectPage } from './src/project.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));

function write(file, content) {
  const target = path.join(ROOT, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, content);
  console.log('  ', file);
}

write('index.html', homePage());
for (const p of projects) write(`projects/${p.slug}/index.html`, projectPage(p));

// GitHub Pages serves 404.html from any depth, so its links must be absolute.
const base = new URL(site.url).pathname;
write(
  '404.html',
  page({
    root: base,
    pathName: '404.html',
    title: `Page not found | ${site.name}`,
    description: 'This page does not exist.',
    noindex: true,
    body: `<section class="section wrap not-found">
  <h1>This page does not exist.</h1>
  <p class="lead">The link may be old, or the address may have a typo.</p>
  <p class="actions"><a class="button" href="${base}">Go to the home page</a><a class="button button--quiet" href="${base}#work">View selected work</a></p>
</section>`,
  }),
);

const urls = ['', ...projects.map((p) => `projects/${p.slug}/`)];
write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${site.url}${u}</loc></url>`).join('\n')}
</urlset>
`,
);

console.log(`Built ${urls.length + 1} pages.`);
