(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.documentElement.classList.add('scroll-fx');
  const q = (s) => document.querySelector(s);
  const hero = q('.hero'), media = [q('.hero-video'), q('.hero-image')], text = q('.hero-content');
  const statement = q('.statement'), timeline = q('.timeline-list');
  const frame = q('.comparison-frame'), range = q('.comparison-range');
  let touched = false, waiting = false;
  range?.addEventListener('pointerdown', () => { touched = true; });
  range?.addEventListener('keydown', () => { touched = true; });
  // 0 quando o elemento entra por baixo, 1 quando chega perto do topo
  const progress = (el) => Math.min(1, Math.max(0, (innerHeight - el.getBoundingClientRect().top) / (innerHeight * 0.75)));
  const update = () => {
    waiting = false;
    const h = Math.min(1, scrollY / hero.offsetHeight);
    media.forEach((m) => { if (m) m.style.transform = `translateY(${h * 90}px) scale(${1.02 + h * 0.12})`; });
    text.style.opacity = 1 - h * 1.1;
    statement.style.setProperty('--p', progress(statement));
    timeline.style.setProperty('--p', progress(timeline));
    if (!touched && frame && range) {
      range.value = 90 - progress(frame) * 75;
      range.dispatchEvent(new Event('input'));
    }
  };
  addEventListener('scroll', () => { if (!waiting) { waiting = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', update);
  update();
})();
(() => {
  // Sem movimento reduzido e com altura suficiente; caso contrário, fica a grade normal
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !matchMedia('(min-height: 560px)').matches) return;
  const section = document.querySelector('#ambientes');
  const box = section?.querySelector(':scope > .container');
  const track = section?.querySelector('.project-grid');
  const bar = section?.querySelector('.gallery-progress i');
  if (!box || !track || !bar) return;
  document.documentElement.classList.add('gallery-on');
  let distance = 0;
  const top = () => parseFloat(getComputedStyle(box).top) || 0;
  const start = () => section.getBoundingClientRect().top + scrollY - top();
  const move = () => {
    const x = Math.min(distance, Math.max(0, scrollY - start()));
    track.style.transform = `translateX(${-x}px)`;
    bar.style.transform = `scaleX(${distance ? x / distance : 1})`;
  };
  const measure = () => {
    distance = Math.max(0, track.scrollWidth - box.clientWidth);
    section.style.height = `${box.offsetHeight + distance}px`;
    move();
  };
  new ResizeObserver(measure).observe(track);
  addEventListener('resize', measure);
  addEventListener('scroll', move, { passive: true });
  section.querySelectorAll('.filter').forEach((f) => f.addEventListener('click', () => {
    measure();
    scrollTo({ top: start(), behavior: 'instant' });
  }));
  // Navegação por teclado: leva a rolagem até o ambiente focado
  track.addEventListener('focusin', (e) => {
    if (!e.target.matches(':focus-visible')) return;
    const card = e.target.closest('.project-card');
    scrollTo({ top: start() + Math.min(distance, card.offsetLeft - track.firstElementChild.offsetLeft), behavior: 'instant' });
  });
  measure();
})();
