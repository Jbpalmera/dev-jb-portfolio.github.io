const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

/* Mobile menu */
const menuButton = $('.menu-button');
const siteNav = $('.site-nav');
function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.textContent = open ? 'Close' : 'Menu';
  siteNav.classList.toggle('is-open', open);
}
menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
siteNav.addEventListener('click', (e) => e.target.closest('a') && setMenu(false));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && siteNav.classList.contains('is-open')) {
    setMenu(false);
    menuButton.focus();
  }
});

/* Mark the current section in the navigation */
const spyLinks = $$('[data-spy]');
if (spyLinks.length) {
  const spy = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        const link = spyLinks.find((a) => a.hash === `#${target.id}`);
        if (isIntersecting) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      }
    },
    { rootMargin: '-45% 0px -54% 0px' },
  );
  spyLinks.forEach((a) => spy.observe($(a.hash)));
}

/* Back to top */
const toTop = $('.to-top');
const toggleToTop = () => toTop.classList.toggle('is-shown', scrollY > innerHeight * 0.8);
addEventListener('scroll', toggleToTop, { passive: true });
toggleToTop();
toTop.addEventListener('click', (e) => {
  e.preventDefault();
  scrollTo({ top: 0, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
  $('main').focus({ preventScroll: true });
});

/* Scroll reveals. Items that arrive together are staggered; styles live in main.css. */
const root = document.documentElement;
window.motionReady = true;
if (root.classList.contains('motion')) {
  $$('.tech').forEach((list) => [...list.children].forEach((li, n) => li.style.setProperty('--n', n)));

  const finish = (el) => {
    el.classList.remove('is-in');
    el.removeAttribute('data-reveal');
    el.style.removeProperty('--d');
  };
  const reveal = new IntersectionObserver(
    (entries) => {
      let order = 0;
      for (const { target, isIntersecting, boundingClientRect } of entries) {
        const passed = boundingClientRect.bottom < 0;
        if (!isIntersecting && !passed) continue;
        reveal.unobserve(target);
        // Already scrolled past (reload, back button, jump link): show it without a show.
        if (passed) {
          finish(target);
          continue;
        }
        const delay = Math.min(order++, 9) * 75;
        target.style.setProperty('--d', `${delay}ms`);
        target.classList.add('is-in');
        setTimeout(finish, delay + 1800, target);
      }
    },
    { rootMargin: '0px 0px -10% 0px' },
  );
  $$('[data-reveal]').forEach((el) => reveal.observe(el));

  // Printing must include what has not been scrolled to yet.
  addEventListener('beforeprint', () => $$('[data-reveal]').forEach(finish));

  const photo = $('.hero__photo');
  if (photo && matchMedia('(hover: hover) and (pointer: fine)').matches) leanToPointer(photo);
}

/* The portrait leans toward the pointer and settles back when it leaves the hero. */
function leanToPointer(photo) {
  const hero = $('.hero');
  const goal = { x: 0, y: 0 };
  const now = { x: 0, y: 0 };
  const limit = (n) => Math.max(-1, Math.min(1, n));
  let frame = 0;

  const step = () => {
    now.x += (goal.x - now.x) * 0.08;
    now.y += (goal.y - now.y) * 0.08;
    const settled = Math.abs(goal.x - now.x) + Math.abs(goal.y - now.y) < 0.002;
    if (settled) Object.assign(now, goal);
    photo.style.setProperty('--x', now.x.toFixed(4));
    photo.style.setProperty('--y', now.y.toFixed(4));
    frame = settled ? 0 : requestAnimationFrame(step);
  };
  const aim = (x, y) => {
    goal.x = x;
    goal.y = y;
    frame ||= requestAnimationFrame(step);
  };

  hero.addEventListener('pointermove', (e) => {
    const box = photo.getBoundingClientRect();
    const middle = box.left + box.width / 2;
    const room = e.clientX < middle ? middle : innerWidth - middle;
    // Full lean is reached half a screen away, or at the window edge if that is closer.
    aim(
      limit((e.clientX - middle) / Math.min(innerWidth / 2, room)),
      limit((e.clientY - box.top - box.height / 3) / (innerHeight / 2)),
    );
  });
  hero.addEventListener('pointerleave', () => aim(0, 0));
}

/* A card's picture grows into the gallery of its project page, and back. */
const cardPicture = (url) => {
  const slug = url && new URL(url).pathname.match(/projects\/([^/]+)\//)?.[1];
  const card = slug && $(`.card a[href$="projects/${slug}/"]`)?.closest('.card');
  return card && { card, picture: $('.card__media', card) };
};
addEventListener('pageswap', (e) => {
  const match = e.viewTransition && cardPicture(e.activation?.entry?.url);
  if (match) match.picture.style.viewTransitionName = 'project-shot';
});
addEventListener('pagereveal', (e) => {
  const match = e.viewTransition && cardPicture(window.navigation?.activation?.from?.url);
  if (!match) return;
  match.card.removeAttribute('data-reveal');
  match.picture.style.viewTransitionName = 'project-shot';
  e.viewTransition.finished.finally(() => (match.picture.style.viewTransitionName = ''));
});

/* Copy email address */
$$('[data-copy]').forEach((button) => {
  if (!navigator.clipboard) return;
  button.hidden = false;
  const label = button.textContent;
  let timer;
  button.addEventListener('click', async () => {
    let message = 'Email address copied';
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
    } catch {
      message = button.dataset.copy;
    }
    button.textContent = message;
    $('[data-copy-status]').textContent = message;
    clearTimeout(timer);
    timer = setTimeout(() => (button.textContent = label), 2500);
  });
});

/* Screenshot gallery */
$$('[data-gallery]').forEach((gallery) => {
  const track = $('.gallery__track', gallery);
  const slides = $$('.slide', track);
  const thumbs = $$('[data-thumb]', gallery);
  const thumbStrip = $('.gallery__thumbs', gallery);
  const dialog = $('.lightbox', gallery);
  const bigImage = $('[data-lightbox-img]', dialog);
  let current = 0;

  function show(index) {
    current = index;
    const label = slides[index].dataset.label;
    const count = `${index + 1} of ${slides.length}`;
    $('[data-label-text]', gallery).textContent = label;
    if (slides.length > 1) $('[data-count]', gallery).textContent = count;
    $('[data-lightbox-label]', dialog).textContent = slides.length > 1 ? `${label}, ${count}` : label;
    $$('[data-prev]', gallery).forEach((b) => (b.disabled = index === 0));
    $$('[data-next]', gallery).forEach((b) => (b.disabled = index === slides.length - 1));
    thumbs.forEach((t, n) => (n === index ? t.setAttribute('aria-current', 'true') : t.removeAttribute('aria-current')));
    if (thumbStrip) {
      const t = thumbs[index].parentElement;
      thumbStrip.scrollTo({ left: t.offsetLeft - (thumbStrip.clientWidth - t.clientWidth) / 2, behavior: 'smooth' });
    }
    if (dialog.open) loadBigImage();
  }

  function loadBigImage() {
    const link = $('[data-zoom]', slides[current]);
    bigImage.classList.remove('is-ready');
    bigImage.onload = () => {
      bigImage.classList.toggle('is-landscape', bigImage.naturalWidth > bigImage.naturalHeight);
      bigImage.classList.add('is-ready');
    };
    bigImage.src = link.href;
    bigImage.alt = $('img', link).alt;
  }

  function go(index) {
    if (index < 0 || index >= slides.length || index === current) return;
    const far = Math.abs(index - current) > 1;
    // Neighbours slide; a longer jump fades so it does not race past every screen.
    if (far && !reducedMotion.matches && track.animate) {
      track.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320, easing: 'ease-out' });
    }
    track.scrollTo({ left: slides[index].offsetLeft, behavior: far || reducedMotion.matches || dialog.open ? 'instant' : 'smooth' });
    show(index);
  }

  function openDialog() {
    dialog.showModal();
    loadBigImage();
  }

  // Follow swipes and native scrolling.
  let settle;
  track.addEventListener('scroll', () => {
    clearTimeout(settle);
    settle = setTimeout(() => {
      const index = Math.round(track.scrollLeft / track.clientWidth);
      if (index !== current) show(index);
    }, 120);
  });

  gallery.addEventListener('click', (e) => {
    const thumb = e.target.closest('[data-thumb]');
    if (thumb) {
      e.preventDefault();
      go(Number(thumb.dataset.thumb));
    } else if (e.target.closest('[data-zoom]')) {
      e.preventDefault();
      openDialog();
    } else if (e.target.closest('[data-prev]')) go(current - 1);
    else if (e.target.closest('[data-next]')) go(current + 1);
    else if (e.target.closest('[data-expand]')) openDialog();
    else if (e.target.closest('[data-close]') || e.target.classList.contains('lightbox__stage')) dialog.close();
  });

  const onArrows = (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    go(current + (e.key === 'ArrowRight' ? 1 : -1));
  };
  if (slides.length > 1) {
    track.addEventListener('keydown', onArrows);
    dialog.addEventListener('keydown', onArrows);
  }

  // A case study can be opened at a screenshot, e.g. #shot-4
  const linked = slides.findIndex((s) => `#${s.id}` === location.hash);
  show(0);
  if (linked > 0) go(linked);
});
