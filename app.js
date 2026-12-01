// Marks the page as script-capable so motion styles can pre-hide what will animate in.
document.documentElement.classList.add('js');

// iOS only paints :active while a touch listener is attached.
document.addEventListener('touchstart', () => {}, { passive: true });

const toggle = document.querySelector('.nav__toggle');
const links = document.querySelector('.nav__links');
const nav = document.querySelector('.nav');

// The menu button speaks the language the page is showing.
const menuLabel = (en, hi) => (document.documentElement.lang === 'hi' ? hi : en);

const closeMenu = () => {
  if (!toggle || !links) return;
  links.classList.remove('is-open');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', menuLabel('Open menu', 'मेन्यू खोलें'));
};

if (toggle && links) {
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    if (open) {
      closeMenu();
      return;
    }
    links.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', menuLabel('Close menu', 'मेन्यू बंद करें'));
  });

  links.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });

  document.addEventListener('click', (event) => {
    if (!nav.contains(event.target)) closeMenu();
  });
}

// The navbar keeps its cream ground; only the pill border appears once the page moves.
const onScroll = () => {
  const pill = document.querySelector('.nav__pill');
  if (!pill) return;
  pill.style.boxShadow = window.scrollY > 24
    ? '0 12px 34px -18px rgba(24,33,28,.5)'
    : '0 8px 30px -18px rgba(24,33,28,.45)';
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Sections, lists and cards rise in once, as they reach the viewport.
const REVEAL = [
  '.section__head',
  '.cards > *',
  '.steps li',
  '.flow__step',
  '.points li',
  '.faq__item',
  '.door',
  '.split__art',
  '.strip > div',
  '.footer__close',
  '.footer__top',
  '.footer__word'
].join(', ');

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
// Cards stack one per row on a phone, so a long tail of delays reads as broken.
const staggerStep = window.matchMedia('(max-width: 760px)').matches ? 45 : 70;
const revealEls = Array.from(document.querySelectorAll(REVEAL));

if (revealEls.length && !reduceMotion.matches) {
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        observer.unobserve(el);
        el.classList.add('is-in');
        el.addEventListener('animationend', () => {
          el.classList.remove('reveal', 'is-in');
          el.style.removeProperty('--reveal-delay');
        }, { once: true });
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

    revealEls.forEach((el) => {
      // Anything already on screen keeps its normal styles; hiding it first would flash.
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
      el.classList.add('reveal');
      const siblings = Array.from(el.parentElement.children).filter((node) => node.matches(REVEAL));
      const position = Math.min(siblings.indexOf(el), 5);
      el.style.setProperty('--reveal-delay', `${position * staggerStep}ms`);
      observer.observe(el);
    });
  } else {
    revealEls.forEach((el) => el.classList.add('reveal', 'is-in'));
  }
}
