// The workouts and the training wall follow the scroll; the stairs play once when they come into view.
const root = document.documentElement;
const clamp = (x: number) => Math.min(1, Math.max(0, x));
/** 0 when the element enters from below, 1 when it leaves at the top. */
const progress = (el: Element) => { const r = el.getBoundingClientRect(); return (innerHeight - r.top) / (innerHeight + r.height); };

if (root.classList.contains('motion')) {
  const wall = document.querySelector<HTMLElement>('[data-wall]')!, weeks = [...wall.querySelectorAll('.week')];
  const deck = document.querySelector<HTMLElement>('[data-deck]')!;
  let lit = 0;
  // the older half of what is visible is already lit; the rest follows, and stays
  const light = () => {
    const seen = Math.min(weeks.length, (wall.parentElement!.clientWidth / wall.clientWidth) * weeks.length);
    const from = weeks.length - seen * 0.62, upTo = from + (weeks.length - from) * clamp((progress(wall) - 0.22) / 0.33);
    for (; lit < Math.round(upTo); lit++) weeks[lit].classList.add('on');
  };
  // shut when the row reaches the bottom of the screen, fully open once it is halfway up
  const open = () => {
    const k = clamp((1 - deck.getBoundingClientRect().top / innerHeight) / 0.5);
    deck.style.setProperty('--k', (1 - (1 - k) ** 2).toFixed(4));
  };
  const follow = () => { open(); light(); };
  addEventListener('scroll', follow, { passive: true });
  addEventListener('resize', follow);
  follow();

  // the stairs climb once, the figure climbs with them
  const stairs = document.querySelector<HTMLElement>('[data-stairs]')!, figure = stairs.querySelector<HTMLElement>('[data-count]')!;
  const { from, to } = figure.dataset as Record<string, string>, format = new Intl.NumberFormat(root.lang, { minimumFractionDigits: 1 });
  figure.textContent = format.format(+from);
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    io.disconnect(); stairs.classList.add('on');
    const start = performance.now();
    const count = (now: number) => {
      const k = clamp((now - start) / 1300), v = +from + (+to - +from) * (1 - (1 - k) ** 3);
      figure.textContent = format.format(Math.round(v * 2) / 2);
      if (k < 1) requestAnimationFrame(count);
    };
    requestAnimationFrame(count);
  }, { threshold: 0.45 });
  io.observe(stairs);
}
