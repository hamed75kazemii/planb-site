// PlanB introduction site: scroll entrances, header state, mobile menu, FAQ and the mobile action bar.
// Everything here is an enhancement; the page reads fine without it.
(() => {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const observe = (targets, onEntry, options) => {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => onEntry(e, io)), options);
    targets.forEach((t) => t && io.observe(t));
  };

  // Entrances: reveal each block once, the first time it comes into view.
  observe(
    $$('[data-reveal]'),
    (entry, io) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      io.unobserve(entry.target);
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );

  // Header: gains its translucent background once the page has moved.
  const header = $('[data-header]');
  observe([$('[data-top-sentinel]')], (entry) => header.classList.toggle('is-scrolled', !entry.isIntersecting));

  // Navigation: mark the section that is crossing the middle of the screen.
  const navLinks = $$('[data-nav] a');
  observe(
    navLinks.map((a) => $(a.hash)),
    (entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((a) => a.removeAttribute('aria-current'));
      navLinks.find((a) => a.hash === `#${entry.target.id}`)?.setAttribute('aria-current', 'true');
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  observe(
    [$('[data-hero]'), $('[data-contact]')],
    (entry) => entry.isIntersecting && navLinks.forEach((a) => a.removeAttribute('aria-current')),
    { rootMargin: '-45% 0px -50% 0px' },
  );

  // Mobile menu: a native dialog, so focus trapping and Escape come for free.
  const menu = $('[data-menu]');
  $('[data-menu-open]').addEventListener('click', () => menu.showModal());
  $('[data-menu-close]').addEventListener('click', () => menu.close());
  $$('a', menu).forEach((a) => a.addEventListener('click', () => menu.close()));
  matchMedia('(min-width: 900px)').addEventListener('change', (e) => e.matches && menu.open && menu.close());

  // FAQ: each question toggles on its own.
  $$('[data-faq] .faq-q').forEach((button) => {
    button.addEventListener('click', () => {
      const open = button.closest('.faq-item').classList.toggle('is-open');
      button.setAttribute('aria-expanded', String(open));
    });
  });

  // Mobile action bar: shown between the hero and the contact section, where its job is already done.
  const dock = $('[data-dock]');
  const hidden = new Set();
  observe([$('[data-hero]'), $('[data-contact]')], (entry) => {
    hidden[entry.isIntersecting ? 'add' : 'delete'](entry.target);
    dock.classList.toggle('is-on', hidden.size === 0);
  });
})();
