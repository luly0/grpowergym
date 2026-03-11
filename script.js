// script.js
// ===== Mobile menu =====
const menuToggle = document.getElementById('menu-toggle');
const menu = document.getElementById('menu');
menuToggle.addEventListener('click', function () {
  menu.classList.toggle('ativo');
  menuToggle.classList.toggle('ativo');
  document.body.style.overflow = menu.classList.contains('ativo') ? 'hidden' : '';
});
// Fechar menu ao clicar em link
document.querySelectorAll('.menu a').forEach(link => {
  link.addEventListener('click', () => {
    menu.classList.remove('ativo');
    menuToggle.classList.remove('ativo');
    document.body.style.overflow = '';
  });
});

// ===== Scroll Reveal Animation =====
function revelarSecoes() {
  document.querySelectorAll('.animar').forEach(secao => {
    const topo = secao.getBoundingClientRect().top;
    if (topo < window.innerHeight - 80) {
      secao.classList.add('visivel');
    }
  });
}
window.addEventListener('scroll', revelarSecoes);
window.addEventListener('resize', revelarSecoes);
window.addEventListener('DOMContentLoaded', revelarSecoes);

// ===== Smooth scroll =====
document.querySelectorAll('a[href^="#"]').forEach(ancora => {
  ancora.addEventListener('click', function (e) {
    const alvo = document.querySelector(this.getAttribute('href'));
    if (alvo) {
      e.preventDefault();
      alvo.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ===== Acessibilidade: fechando menu com ESC =====
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.classList.contains('ativo')) {
    menu.classList.remove('ativo');
    menuToggle.classList.remove('ativo');
    document.body.style.overflow = '';
  }
});
