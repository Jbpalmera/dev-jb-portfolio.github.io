// Reusable pieces of markup shared by every page.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { site, nav, tech } from './site.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export const esc = (s) =>
  String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

/** Width and height from a lossy WebP header, so every image reserves its space. */
function webpSize(file) {
  const b = fs.readFileSync(file);
  const kind = b.toString('ascii', 12, 16);
  if (kind === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  if (kind === 'VP8X') return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1];
  throw new Error(`Unsupported WebP format: ${file}`);
}

export function imageInfo(dir, name) {
  const base = `assets/projects/${dir}/${name}`;
  const [width, height] = webpSize(path.join(ROOT, `${base}.webp`));
  const widths = [320, 800].filter((w) => fs.existsSync(path.join(ROOT, `${base}-${w}.webp`)));
  if (!widths.includes(320)) throw new Error(`Missing thumbnail: ${base}-320.webp`);
  return { base, width, height, portrait: height > width, widths };
}

export function picture(root, dir, name, alt, { sizes = '100vw', eager = false, position = '' } = {}) {
  const i = imageInfo(dir, name);
  const srcset = [...i.widths.map((w) => `${root}${i.base}-${w}.webp ${w}w`), `${root}${i.base}.webp ${i.width}w`].join(', ');
  return `<img${position ? ` style="object-position:${position}"` : ''} src="${root}${i.base}.webp" srcset="${srcset}" sizes="${sizes}" width="${i.width}" height="${i.height}" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

export const arrow = (dir = 'right') =>
  ({
    up: '<svg class="icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 13V3M4 7l4-4 4 4"/></svg>',
    right: '<svg class="icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>',
    left: '<svg class="icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M13 8H3M7 4L3 8l4 4"/></svg>',
    out: '<svg class="icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 11l6-6M6 5h5v5"/></svg>',
    expand: '<svg class="icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3H3v3M10 3h3v3M6 13H3v-3M10 13h3v-3"/></svg>',
    close: '<svg class="icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8"/></svg>',
  })[dir];

export const external = (href, label, cls = 'link') =>
  `<a class="${cls}" href="${href}" target="_blank" rel="noopener">${label}${arrow('out')}<span class="sr-only"> (opens in a new tab)</span></a>`;

export const techLogos = (root, keys) =>
  `<ul class="tech">${keys
    .map((k) => {
      const t = tech[k];
      if (!t) throw new Error(`Unknown technology: ${k}`);
      const logo =
        t.logo === false
          ? ''
          : `<img src="${root}assets/logos/${t.file || k}.svg" alt="" width="24" height="24" loading="lazy">`;
      return `<li>${logo}<span>${t.name}</span></li>`;
    })
    .join('')}</ul>`;

const mailto = `mailto:${site.email}?subject=${encodeURIComponent('Project inquiry')}`;
export { mailto };

/**
 * Runs before the first paint. `motion` hides content until it is revealed, so it
 * is only set when motion is welcome, and removed again if main.js never arrives.
 */
const BOOT =
  "(function(d){d.classList.add('js');if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.classList.add('motion');setTimeout(function(){if(!window.motionReady)d.classList.remove('motion')},3000)})(document.documentElement)";

/** Wraps each word so it can rise into place. `mark` is the closing phrase to underline. */
export function riseWords(text, mark) {
  const at = mark ? text.lastIndexOf(mark) : -1;
  let n = 0;
  const wrap = (part) =>
    part
      .split(' ')
      .filter(Boolean)
      .map((w) => `<span class="word" style="--i:${n++}"><span>${esc(w)}</span></span>`)
      .join(' ');
  return at < 0 ? wrap(text) : `${wrap(text.slice(0, at))} <span class="mark">${wrap(mark)}</span>`;
}

/** Full HTML document. `root` is the relative path back to the site root. */
export function page({ root, pathName, title, description, body, image = 'assets/og-image.jpg', imageAlt = `${site.name}, ${site.role}`, home = false, noindex = false, jsonLd }) {
  const url = site.url + pathName;
  const top = home ? '' : root || './';
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="robots" content="${noindex ? 'noindex' : 'index, follow'}">
<meta name="author" content="${site.fullName}">
<meta name="theme-color" content="#141413">
<meta name="color-scheme" content="dark">
${noindex ? '' : `<link rel="canonical" href="${url}">\n`}<meta property="og:type" content="website">
<meta property="og:site_name" content="${site.name}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${site.url}${image}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(imageAlt)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${root}assets/favicon.svg" type="image/svg+xml">
<link rel="icon" href="${root}assets/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="${root}assets/apple-touch-icon.png">
<link rel="preload" href="${root}assets/fonts/schibsted-grotesk.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${root}assets/css/main.css">
<script>${BOOT}</script>
<script src="${root}assets/js/main.js" defer></script>
${jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>\n` : ''}</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
  <div class="wrap site-header__row">
    <a class="brand" href="${top || '#top'}">${site.name}</a>
    <button class="menu-button" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button>
    <nav class="site-nav" id="site-nav" aria-label="Main">
      <ul>
${nav.map((n) => `        <li><a href="${top}#${n.id}"${home ? ' data-spy' : ''}>${n.label}</a></li>`).join('\n')}
        <li><a class="site-nav__cta" href="${top}#contact">Discuss a project</a></li>
      </ul>
    </nav>
  </div>
</header>
<main id="main" tabindex="-1">
${body}
</main>
<footer class="site-footer">
  <div class="wrap site-footer__row">
    <p>© ${new Date().getFullYear()} ${site.fullName}</p>
    <ul>
      <li><a href="${mailto}">Email</a></li>
      <li><a href="${site.github}" target="_blank" rel="noopener">GitHub</a></li>
      <li><a href="${site.linkedin}" target="_blank" rel="noopener">LinkedIn</a></li>
    </ul>
  </div>
  <a class="to-top" href="#main" aria-label="Back to top">${arrow('up')}</a>
</footer>
</body>
</html>
`;
}
