
// Mobile nav toggle + dynamic year
const hamburger = document.querySelector('.hamburger');
const nav = document.getElementById('nav');
hamburger?.addEventListener('click', () => {
  const expanded = hamburger.getAttribute('aria-expanded') === 'true';
  hamburger.setAttribute('aria-expanded', String(!expanded));
  nav.style.display = expanded ? 'none' : 'flex';
  nav.style.flexDirection = 'column';
  nav.style.gap = '0.5rem';
});
document.getElementById('year').textContent = new Date().getFullYear();
