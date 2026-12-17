(() => { 'use strict';
  const bar = document.querySelector('[data-buy-bar]'), box = document.querySelector('.buy-box');
  if (!bar || !box || !('IntersectionObserver' in window)) return;
  new IntersectionObserver(([e]) => { bar.hidden = e.isIntersecting || e.boundingClientRect.top > 0; }, { threshold: 0 }).observe(box);
})();
