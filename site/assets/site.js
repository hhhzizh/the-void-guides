(() => { const y = document.querySelector('[data-year]'); if (y) y.textContent = new Date().getFullYear(); })();

(() => {
  const root = document.querySelector('[data-slideshow]');
  if (!root) return;
  const slides = [...root.querySelectorAll('.slide')];
  const dots = [...root.querySelectorAll('.slide-dots button')];
  let index = 0;
  let timer;
  const show = (next) => {
    index = (next + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle('is-active', i === index));
    dots.forEach((dot, i) => { dot.classList.toggle('is-active', i === index); dot.setAttribute('aria-selected', i === index ? 'true' : 'false'); });
  };
  const start = () => { clearInterval(timer); timer = setInterval(() => show(index + 1), 6000); };
  root.querySelector('.prev').addEventListener('click', () => { show(index - 1); start(); });
  root.querySelector('.next').addEventListener('click', () => { show(index + 1); start(); });
  dots.forEach((dot, i) => dot.addEventListener('click', () => { show(i); start(); }));
  start();
})();
