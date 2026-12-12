// Case study page. One per entry in projects.mjs.
import fs from 'node:fs';
import { site } from './site.mjs';
import { projects } from './projects.mjs';
import { arrow, esc, external, imageInfo, page, picture, techLogos } from './components.mjs';

const root = '../../';

/**
 * Screenshot gallery. The slides are a native scroll-snap strip, so swiping and
 * keyboard scrolling work without JavaScript; main.js adds the buttons, the
 * thumbnail state and the full-screen view.
 */
function gallery(p) {
  const many = p.gallery.length > 1;
  const first = imageInfo(p.dir, p.gallery[0].image);
  const slides = p.gallery
    .map((g, n) => {
      const i = imageInfo(p.dir, g.image);
      return `      <li class="slide${i.portrait ? ' slide--portrait' : ''}" id="shot-${n + 1}" data-label="${esc(g.label)}">
        <a href="${root}${i.base}.webp" data-zoom>${picture(root, p.dir, g.image, g.alt, { eager: n === 0, sizes: i.portrait ? '320px' : '(min-width: 1240px) 1176px, 100vw' })}</a>
      </li>`;
    })
    .join('\n');
  const thumbs = p.gallery
    .map((g, n) => {
      const i = imageInfo(p.dir, g.image);
      return `      <li><a href="#shot-${n + 1}" data-thumb="${n}"${n === 0 ? ' aria-current="true"' : ''}><img src="${root}${i.base}-320.webp" alt="${esc(g.label)}" width="320" height="${Math.round((320 * i.height) / i.width)}" loading="lazy" decoding="async"></a></li>`;
    })
    .join('\n');

  return `<section class="gallery wrap${many ? '' : ' gallery--single'}" aria-label="Application screenshots" data-gallery>
    <ul class="gallery__track frame" style="--ratio:${many ? '1440/900' : first.portrait ? '1440/700' : `${first.width}/${first.height}`}"${many ? ' tabindex="0"' : ''}>
${slides}
    </ul>
    <div class="gallery__bar">
      <p class="gallery__label"><span data-label-text>${p.gallery[0].label}</span>${many ? ` <span class="gallery__count" data-count>1 of ${p.gallery.length}</span>` : ''}</p>
      <div class="gallery__controls">
${
  many
    ? `        <button type="button" class="icon-button" data-prev aria-label="Previous screenshot">${arrow('left')}</button>
        <button type="button" class="icon-button" data-next aria-label="Next screenshot">${arrow()}</button>\n`
    : ''
}        <button type="button" class="icon-button" data-expand aria-label="View screenshot full screen">${arrow('expand')}</button>
      </div>
    </div>
${many ? `    <ul class="gallery__thumbs" aria-label="All screenshots">\n${thumbs}\n    </ul>` : ''}
    <dialog class="lightbox" aria-label="Screenshot, full screen">
      <div class="lightbox__bar">
        <p data-lightbox-label></p>
        <div class="gallery__controls">
          ${many ? `<button type="button" class="icon-button" data-prev aria-label="Previous screenshot">${arrow('left')}</button><button type="button" class="icon-button" data-next aria-label="Next screenshot">${arrow()}</button>` : ''}
          <button type="button" class="icon-button" data-close aria-label="Close full screen">${arrow('close')}</button>
        </div>
      </div>
      <div class="lightbox__stage"><img alt="" data-lightbox-img></div>
    </dialog>
    <p class="gallery__note">${p.note}</p>
  </section>`;
}

const block = (title, html) => `    <section class="case__block" data-reveal="row">
      <h2>${title}</h2>
      <div class="prose">${html}</div>
    </section>`;

/** Link preview for Messenger, Facebook and others. Without its own file a project uses the site's. */
const shareImage = (p) => {
  const image = `assets/share/${p.slug}.jpg`;
  return fs.existsSync(new URL(`../${image}`, import.meta.url)) ? { image, imageAlt: `${p.title}, a project by ${site.name}` } : {};
};

export function projectPage(p) {
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  const pathName = `projects/${p.slug}/`;
  const body = `<article class="case">
  <header class="case__head wrap">
    <p><a class="link" href="${root}#work">${arrow('left')}Selected work</a></p>
    <div class="case__intro">
      <div>
        <p class="project__category">${p.category}</p>
        <h1>${p.title}</h1>
        <p class="lead">${p.short}</p>
        ${p.live ? `<p class="actions">${external(p.live, 'Visit live project', 'button')}</p>` : ''}
      </div>
      <dl class="facts">
${p.facts.map(([k, v]) => `        <div><dt>${k}</dt><dd>${v}</dd></div>`).join('\n')}
      </dl>
    </div>
  </header>

  ${gallery(p)}

  <div class="wrap case__body">
${[
  block('Project overview', `<p>${p.overview}</p>`),
  block('Business context', `<p>${p.context}</p>`),
  block('Problem addressed', `<p>${p.problem}</p>`),
  block('Solution developed', `<p>${p.solution}</p>`),
  block('Key features', `<dl class="features">${p.features.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`),
  block('My contribution', `<p>${p.contribution}</p>`),
  p.stack.length ? block('Technology stack', techLogos(root, p.stack)) : '',
  p.live ? block('Live project', `<p>${external(p.live, esc(p.live.replace(/^https:\/\/|\/$/g, '')))}</p>`) : '',
]
  .filter(Boolean)
  .join('\n')}
  </div>

  <section class="case__end" aria-label="Next steps">
    <div class="wrap case__end-grid" data-reveal="group">
      <div>
        <h2>Need something similar?</h2>
        <p>Tell me how your process works today and what you would like to change.</p>
        <p class="actions"><a class="button" href="${root}#contact">Let’s discuss a project</a></p>
      </div>
      <div>
        <h2>Next project</h2>
        <p><a class="link link--large" href="${root}projects/${next.slug}/">${next.name}${arrow()}</a></p>
        <p>${next.category}</p>
      </div>
    </div>
  </section>
</article>`;

  return page({
    root,
    pathName,
    title: `${p.title} | ${site.name}`,
    description: p.short,
    ...shareImage(p),
    body,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: p.title,
      description: p.short,
      url: site.url + pathName,
      creator: { '@type': 'Person', name: site.fullName, url: site.url },
    },
  });
}
