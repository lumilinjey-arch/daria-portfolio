const gallery = document.querySelector('#gallery');
const dialog = document.querySelector('#case');
const labels = { art: 'Арт-дирекшн', design: 'Дизайн', illustration: 'Иллюстрация' };
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
function render(category) {
  gallery.replaceChildren();
  for (let i = 0; i < 3; i++) {
    const card = document.createElement(category === 'art' ? 'button' : 'article');
    card.className = 'card';
    if (category === 'art') card.type = 'button';
    card.innerHTML = `<div class="artwork"><span class="work-index">0${i + 1}</span><div class="placeholder-label"><span>${labels[category]}</span><b>Место для<br>новой истории.</b></div><small>МАТЕРИАЛЫ СКОРО ПОЯВЯТСЯ</small>${category === 'art' ? '<span class="card-arrow" aria-hidden="true">↗</span>' : ''}</div><div class="card-meta"><span>${labels[category]} / 0${i + 1}</span><span>${category === 'art' ? 'Шаблон кейса ↗' : 'Ожидаем работы'}</span></div>`;
    if (category === 'art') card.addEventListener('click', () => {
      dialog.querySelector('[data-case-number]').textContent = `ПРОЕКТ / 0${i + 1}`;
      dialog.showModal();
      document.body.classList.add('case-open');
    });
    gallery.append(card);
  }
  if (!reducedMotion.matches) gallery.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 220, easing: 'ease-out' });
}
document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
  if (button.classList.contains('active')) return;
  document.querySelectorAll('[data-filter]').forEach(b => {
    b.classList.toggle('active', b === button);
    b.setAttribute('aria-pressed', String(b === button));
  });
  render(button.dataset.filter);
}));
document.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => document.body.classList.remove('case-open'));
dialog.addEventListener('click', e => {
  if (e.target !== dialog) return;
  const r = dialog.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
});
render('art');

// Keep navigation in sync with the section currently being read.
const navLinks = [...document.querySelectorAll('nav a')];
const sectionObserver = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    navLinks.forEach(link => {
      if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
}, { rootMargin: '-10% 0px -55% 0px', threshold: 0 });
navLinks.forEach(link => { const section = document.querySelector(link.hash); if (section) sectionObserver.observe(section); });
