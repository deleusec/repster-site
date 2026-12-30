// The workouts and the training wall follow the scroll; the stairs play each time they come up from below.
const root = document.documentElement;
const clamp = (x: number) => Math.min(1, Math.max(0, x));
/** 0 when the element enters from below, 1 when it leaves at the top. */
const progress = (el: Element) => { const r = el.getBoundingClientRect(); return (innerHeight - r.top) / (innerHeight + r.height); };

if (root.classList.contains('motion')) {
  // the highlight goes down the list, staying a moment on each workout
  const list = document.querySelector<HTMLElement>('[data-workouts]')!, rows = [...list.children] as HTMLElement[];
  const pick = () => {
    const at = clamp((progress(list) - 0.3) / 0.4) * (rows.length - 1), i = Math.floor(at), k = clamp((at - i - 0.25) / 0.5);
    const now = i + k * k * (3 - 2 * k);
    rows.forEach((row, n) => row.style.setProperty('--o', Math.max(0, 1 - Math.abs(now - n)).toFixed(3)));
  };
  addEventListener('scroll', pick, { passive: true });
  addEventListener('resize', pick);
  pick();

  const wall = document.querySelector<HTMLElement>('[data-wall]')!, weeks = [...wall.querySelectorAll<SVGElement>('.week')];
  const SOFT = 9; // weeks it takes to go from dark to fully lit, so the front has no hard edge
  const light = () => {
    // starts at the left edge of what is visible, ends with the whole wall lit
    const seen = Math.min(weeks.length, (wall.parentElement!.clientWidth / wall.clientWidth) * weeks.length), first = weeks.length - seen;
    const front = first + (seen + SOFT) * clamp((progress(wall) - 0.12) / 0.43);
    weeks.forEach((week, i) => week.style.setProperty('--l', clamp((front - i) / SOFT).toFixed(3)));
  };
  addEventListener('scroll', light, { passive: true });
  addEventListener('resize', light);
  light();

  // the stairs climb and the figure climbs with them; both reset once they are back below the screen
  const stairs = document.querySelector<HTMLElement>('[data-stairs]')!, figure = stairs.querySelector<HTMLElement>('[data-count]')!;
  const { from, to } = figure.dataset as Record<string, string>, format = new Intl.NumberFormat(root.lang, { minimumFractionDigits: 1 });
  let frame = 0;
  const reset = () => { cancelAnimationFrame(frame); stairs.classList.remove('on'); figure.textContent = format.format(+from); };
  const climb = () => {
    stairs.classList.add('on');
    const start = performance.now();
    const count = (now: number) => {
      const k = clamp((now - start) / 1300), v = +from + (+to - +from) * (1 - (1 - k) ** 3);
      figure.textContent = format.format(Math.round(v * 2) / 2);
      if (k < 1) frame = requestAnimationFrame(count);
    };
    frame = requestAnimationFrame(count);
  };
  reset();
  new IntersectionObserver(([e]) => {
    if (e.intersectionRatio >= 0.45) { if (!stairs.classList.contains('on')) climb(); }
    else if (!e.isIntersecting && e.boundingClientRect.top > 0) reset();
  }, { threshold: [0, 0.45] }).observe(stairs);
}
