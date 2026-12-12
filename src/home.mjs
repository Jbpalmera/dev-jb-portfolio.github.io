// Home page sections.
import { site, hero, services, about, stack, experience, education, credentials, contact } from './site.mjs';
import { projects, earlier } from './projects.mjs';
import { arrow, external, imageInfo, mailto, page, picture, riseWords, techLogos } from './components.mjs';

const root = '';
const bySlug = Object.fromEntries(projects.map((p) => [p.slug, p]));
const projectUrl = (slug) => `${root}projects/${slug}/`;

function heroSection() {
  return `<section class="hero" id="top">
  <div class="hero__stage wrap">
    <div class="hero__main">
      <p class="hero__who"><strong>${hero.who}</strong>${hero.role}</p>
      <h1>${riseWords(hero.heading, hero.highlight)}</h1>
      <p class="lead">${hero.lead}</p>
      <p class="actions">
        <a class="button" href="#work">View selected work</a>
        <a class="button button--quiet" href="#contact">Let’s discuss a project</a>
      </p>
    </div>
    <div class="hero__photo">
      <img src="assets/profile/jb-oyanib.webp" srcset="assets/profile/jb-oyanib-600.webp 600w, assets/profile/jb-oyanib.webp 1100w" sizes="(min-width: 900px) 500px, 420px" width="1100" height="1100" alt="${hero.photoAlt}" fetchpriority="high">
    </div>
  </div>
  <div class="hero__strip">
    <dl class="facts hero__facts wrap">
${hero.facts.map(([k, v]) => `      <div><dt>${k}</dt><dd>${v}</dd></div>`).join('\n')}
    </dl>
  </div>
</section>`;
}

function projectCard(p) {
  const alt = p.gallery.find((g) => g.image === p.cover).alt;
  const portrait = imageInfo(p.dir, p.cover).portrait;
  return `<li class="card" data-reveal="card">
      <div class="card__media${portrait ? ' card__media--portrait' : ''}">${picture(root, p.dir, p.cover, alt, { position: p.coverPosition, sizes: '(min-width: 1100px) 220px, (min-width: 600px) 45vw, 130px' })}</div>
      <div class="card__body">
        <h3><a href="${projectUrl(p.slug)}">${p.name}</a></h3>
        <p>${p.summary}</p>
        <p class="card__more" aria-hidden="true">View details${arrow()}</p>
      </div>
    </li>`;
}

const workSection = () => `<section class="section wrap" id="work">
  <header class="section__head" data-reveal>
    <h2>Selected work</h2>
    <p>Real systems for schools, businesses and internal teams. Open a project to see its screens and how it works.</p>
  </header>
  <ul class="cards">
    ${projects.map(projectCard).join('\n    ')}
  </ul>
  <div class="earlier">
    <h3 data-reveal>${earlier.heading}</h3>
    <ul class="rows">
${earlier.items.map((e) => `      <li data-reveal="row"><h4>${e.name}</h4><p>${e.text}</p><p class="tech-line">${e.stack}</p></li>`).join('\n')}
    </ul>
  </div>
</section>`;

const servicesSection = () => `<section class="section band" id="services">
  <div class="wrap">
    <header class="section__head" data-reveal>
      <h2>${services.heading}</h2>
      <p>${services.intro}</p>
    </header>
    <ul class="services">
${services.items
  .map(
    (s) => `      <li class="service" data-reveal="row">
        <p class="service__problem">${s.problem}</p>
        <div>
          <h3>${s.name}</h3>
          <p>${s.text}</p>
        </div>
        <p class="service__proof">${
          s.proof
            ? `<a class="link" href="${projectUrl(s.proof)}"><span class="sr-only">Related project: </span>${bySlug[s.proof].name}${arrow()}</a>`
            : `<a class="link" href="#contact">Ask a question${arrow()}</a>`
        }</p>
      </li>`,
  )
  .join('\n')}
    </ul>
  </div>
</section>`;

const aboutSection = () => `<section class="section wrap split" id="about">
  <div>
    <h2 data-reveal>${about.heading}</h2>
    <div class="about__photo" data-reveal="photo">
      <div class="frame"><img src="assets/profile/jb-oyanib-barong.webp" srcset="assets/profile/jb-oyanib-barong-480.webp 480w, assets/profile/jb-oyanib-barong.webp 915w" sizes="(min-width: 900px) 30vw, 320px" width="915" height="1144" alt="${about.photoAlt}" loading="lazy" decoding="async"></div>
    </div>
  </div>
  <div class="prose">
    <p class="statement" data-reveal>${about.statement}</p>
${about.paragraphs.map((p) => `    <p data-reveal>${p}</p>`).join('\n')}
  </div>
</section>
<section class="section section--joined wrap split" id="stack">
  <h2 data-reveal>${stack.heading}</h2>
  <dl class="stack">
${stack.groups.map((g) => `    <div data-reveal="row"><dt>${g.name}</dt><dd>${techLogos(root, g.items)}</dd></div>`).join('\n')}
  </dl>
</section>`;

const credentialList = (title, items) => `<div>
      <h3 data-reveal>${title}</h3>
      <ul class="credentials">
${items.map((c) => `        <li data-reveal="row"><p><strong>${c.title}</strong><br>${c.org}</p><span>${c.date}</span></li>`).join('\n')}
      </ul>
    </div>`;

const timeline = (items) => `<ol class="timeline">
${items
  .map(
    (r) => `      <li data-reveal="row">
        <p class="timeline__period">${r.period}</p>
        <div>
          <h3>${r.title}</h3>
          <p class="timeline__org">${r.org}</p>
          <p>${r.text}</p>${
            r.details
              ? `
          <details>
            <summary>Responsibilities and skills<span class="sr-only"> as ${r.title}</span></summary>
            <ul>${r.details.map((d) => `<li>${d}</li>`).join('')}</ul>
            <p class="tech-line">${r.skills}</p>
          </details>`
              : ''
          }
        </div>
      </li>`,
  )
  .join('\n')}
    </ol>`;

const experienceSection = () => `<section class="section band" id="experience">
  <div class="wrap">
  <div class="split">
    <h2 data-reveal>${experience.heading}</h2>
    ${timeline(experience.roles)}
  </div>
  <div class="split split--next">
    <h2 data-reveal>${education.heading}</h2>
    ${timeline(education.items)}
  </div>
  <div class="credential-grid">
    ${credentialList('Certifications', credentials.certifications)}
    ${credentialList('Awards', credentials.awards)}
  </div>
  </div>
</section>`;

const contactSection = () => `<section class="section contact wrap" id="contact">
  <div class="contact__main" data-reveal="group">
    <h2>${contact.heading}</h2>
    <p class="lead">${contact.text}</p>
    <p>${contact.hint}</p>
    <p class="actions">
      <a class="button" href="${mailto}">Email me about a project</a>
      <button class="button button--quiet" type="button" data-copy="${site.email}" hidden>Copy email address</button>
    </p>
    <p class="sr-only" role="status" data-copy-status></p>
  </div>
  <dl class="facts contact__list">
    <div data-reveal="row"><dt>Email</dt><dd><a href="${mailto}">${site.email}</a></dd></div>
    <div data-reveal="row"><dt>Phone</dt><dd><a href="tel:${site.phoneHref}">${site.phone}</a></dd></div>
    <div data-reveal="row"><dt>WhatsApp</dt><dd>${external(site.whatsapp, site.whatsappNumber)}</dd></div>
    <div data-reveal="row"><dt>Location</dt><dd>${site.location}</dd></div>
    <div data-reveal="row"><dt>Profiles</dt><dd class="inline-links">${external(site.github, 'GitHub')}${external(site.linkedin, 'LinkedIn')}${external(site.facebook, 'Facebook')}${external(site.instagram, 'Instagram')}${external(site.tiktok, 'TikTok')}</dd></div>
    <div data-reveal="row"><dt>Resume</dt><dd><a class="link" href="${site.resume}" download>Download PDF</a></dd></div>
  </dl>
</section>`;

export const homePage = () =>
  page({
    root,
    pathName: '',
    title: site.title,
    description: site.description,
    home: true,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: site.fullName,
      alternateName: site.name,
      jobTitle: site.role,
      image: `${site.url}assets/profile/jb-oyanib.webp`,
      url: site.url,
      email: site.email,
      address: { '@type': 'PostalAddress', addressLocality: 'Caloocan City', addressRegion: 'Metro Manila', addressCountry: 'PH' },
      sameAs: [site.github, site.linkedin, site.facebook, site.instagram, site.tiktok],
    },
    body: [heroSection(), workSection(), servicesSection(), aboutSection(), experienceSection(), contactSection()].join('\n\n'),
  });

