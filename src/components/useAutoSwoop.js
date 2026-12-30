import { useLayoutEffect } from 'react';

// Swoops the main pieces of every page into place as they scroll into view.
// Headings and boxes come from the sides; paragraphs rise from below.
// (The home page sets its own motion with <Swoop>.)
const PIECES = [
  ['.page-banner .eyebrow', 'down'],
  ['.page-banner h1', 'left'],
  ['.page-banner p', 'right'],
  ['.about-media', 'left'],
  ['.about-copy .section-head', 'right'],
  ['.about-copy > p, .about-copy .portfolio-links', 'up'],
  ['.contact .section-head', 'left'],
  ['.contact-card', 'sides'],
  ['.contact-note', 'up'],
  ['.signup', 'up'],
  ['.update-card', 'sides'],
  ['.podcast-banner', 'down'],
  ['.support-goal', 'left'],
  ['.support-card', 'sides'],
  ['.remote-work, .support-contact', 'up'],
  ['.message-card', 'up'],
  ['.update-detail .container > .update-week', 'down'],
  ['.update-detail .container > h1', 'left'],
  ['.lesson-subtitle, .lesson-translation-note', 'right'],
  ['.lesson-audio, .core-passages, .central-question', 'sides'],
  ['.update-body > h2, .update-body > h3', 'sides'],
  ['.update-cta, .update-buttons, .prayer-points, .update-ps, .lesson-refs, .update-support-note', 'sides'],
  ['.update-body > :not(h2, h3, .update-cta, .update-buttons, .prayer-points, .update-ps, .lesson-refs, .update-support-note)', 'up'],
  ['.footer-brand', 'left'],
  ['.footer-col', 'up'],
];

export default function useAutoSwoop(pathname) {
  useLayoutEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const items = [];
    PIECES.forEach(([selector, from]) => {
      [...document.querySelectorAll(selector)]
        .filter((el) => !el.closest('.swoop'))
        .forEach((el, i) => {
          el.dataset.swoop = from === 'sides' ? ['left', 'right'][i % 2] : from;
          el.dataset.auto = 'wait';
          items.push(el);
        });
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach(({ target }, i) => {
            target.style.setProperty('--d', `${Math.min(i * 0.15, 0.9)}s`);
            target.dataset.auto = 'in';
            io.unobserve(target);
          });
      },
      { rootMargin: '0px 0px -10% 0px' }
    );
    items.forEach((el) => io.observe(el));

    return () => {
      io.disconnect();
      items.forEach((el) => {
        delete el.dataset.swoop;
        delete el.dataset.auto;
        el.style.removeProperty('--d');
      });
    };
  }, [pathname]);
}
