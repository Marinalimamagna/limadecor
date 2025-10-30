// NAV mobile
const menuBtn = document.getElementById('menu-toggle');
const navlist = document.getElementById('navlist');

menuBtn?.addEventListener('click', () => {
  navlist.classList.toggle('show');
  menuBtn.setAttribute('aria-expanded', navlist.classList.contains('show'));
});
document.querySelectorAll('#navlist a').forEach(a => {
  a.addEventListener('click', () => navlist.classList.remove('show'));
});

// Tema claro/escuro + persistência
const switchBtn = document.getElementById('switch');
const root = document.documentElement;
const saved = localStorage.getItem('theme') || 'light';
if (saved === 'light') root.classList.add('light'); else root.classList.remove('light');

switchBtn?.addEventListener('click', () => {
  root.classList.toggle('light');
  localStorage.setItem('theme', root.classList.contains('light') ? 'light' : 'dark');
});

// Link ativo ao rolar
const links = Array.from(document.querySelectorAll('.navlist a'));
const sections = document.querySelectorAll('section[id]');
const obs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    const id = entry.target.getAttribute('id');
    const link = document.querySelector(`.navlist a[href="#${id}"]`);
    if (!link) return;
    if (entry.isIntersecting) {
      links.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    }
  });
}, {rootMargin: '-40% 0px -50% 0px', threshold: 0.01});
sections.forEach(sec => obs.observe(sec));

// Modal da galeria
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modal-img');
const modalCaption = document.getElementById('modal-caption');
const modalClose = document.getElementById('modal-close');

document.querySelectorAll('[data-modal]').forEach(img => {
  img.addEventListener('click', () => {
    modal.classList.add('open');
    modalImg.src = img.src;
    modalCaption.textContent = img.alt || '';
  });
});
modalClose?.addEventListener('click', () => modal.classList.remove('open'));
modal?.addEventListener('click', (e) => {
  if (e.target === modal) modal.classList.remove('open');
});

// Slider depoimentos
const slides = Array.from(document.querySelectorAll('.slide'));
const dots = Array.from(document.querySelectorAll('.dot'));
let idx = 0;

function showSlide(i){
  slides.forEach(s => s.classList.remove('active'));
  dots.forEach(d => d.classList.remove('active'));
  slides[i].classList.add('active');
  dots[i].classList.add('active');
  idx = i;
}
dots.forEach(d => {
  d.addEventListener('click', () => showSlide(Number(d.dataset.slide)));
});
setInterval(() => showSlide((idx + 1) % slides.length), 5000);

// Ano no footer
document.getElementById('year').textContent = new Date().getFullYear();
