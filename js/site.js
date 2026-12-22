(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  $('.nav-toggle')?.addEventListener('click', () => {
    const header = $('.site-header');
    const expanded = header.classList.toggle('menu-open');
    $('.nav-toggle').setAttribute('aria-expanded', String(expanded));
  });
  $$('.filter').forEach((filter) => filter.addEventListener('click', () => {
    $$('.filter').forEach((item) => item.classList.remove('active'));
    filter.classList.add('active');
    const category = filter.dataset.filter;
    $$('.project-card').forEach((card) => card.classList.toggle('is-hidden', category !== 'todos' && card.dataset.category !== category));
  }));
  $$('.auto-gallery').forEach((gallery) => {
    let images = [];
    try { images = JSON.parse(gallery.dataset.images || '[]'); } catch { images = []; }
    const image = $('img', gallery);
    if (!image || images.length < 2) return;
    let index = 0;
    const show = (next) => {
      index = (next + images.length) % images.length;
      image.style.opacity = '0.2';
      window.setTimeout(() => { image.src = images[index]; image.style.opacity = '1'; }, 130);
    };
    $('.prev', gallery)?.addEventListener('click', (event) => { event.stopPropagation(); show(index - 1); });
    $('.next', gallery)?.addEventListener('click', (event) => { event.stopPropagation(); show(index + 1); });
    window.setInterval(() => show(index + 1), 5200);
  });
  $$('.material-option').forEach((option) => option.addEventListener('click', () => {
    $$('.material-option').forEach((item) => item.classList.remove('active'));
    option.classList.add('active');
    const image = $('#materialImage');
    image.style.opacity = '0.15';
    window.setTimeout(() => { image.src = option.dataset.image; image.alt = option.dataset.name; image.style.opacity = '1'; }, 120);
    $('#materialTitle').textContent = option.dataset.name;
    $('#materialLabel').textContent = option.dataset.name;
    $('#materialDescription').textContent = option.dataset.description;
  }));
  const range = $('.comparison-range');
  const handle = $('.comparison-handle');
  const updateComparison = () => {
    if (!range || !handle) return;
    const value = Number(range.value);
    $('.comparison-before').style.clipPath = `inset(0 ${100 - value}% 0 0)`;
    $('.comparison-after').style.clipPath = `inset(0 0 0 ${value}%)`;
    handle.style.left = `${value}%`;
  };
  range?.addEventListener('input', updateComparison);
  updateComparison();
  const reveal = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) { entry.target.classList.add('is-visible'); reveal.unobserve(entry.target); }
  }), { threshold: 0.12 });
  $$('.section-head,.project-card,.material-showcase,.timeline-list article,.start-card').forEach((item) => { item.classList.add('reveal'); reveal.observe(item); });
})();
