// The page is complete without this file: it adds the scroll motion and swaps the 3D posters for live scenes.
import './motion';

const stages = document.querySelectorAll<HTMLElement>('[data-scene]');
const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;

if (document.documentElement.classList.contains('gl') && !saveData) {
  const near = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      near.unobserve(target);
      import('./scene').then(({ mount }) => mount(target as HTMLElement)).catch(() => {}); // the poster stays
    }
  }, { rootMargin: '700px 0px' });
  stages.forEach((s) => near.observe(s));
}
