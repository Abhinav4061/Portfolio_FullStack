// Typing effect in the hero code card (shows full text instantly if motion is reduced)
(function () {
  const el = document.getElementById('typed');
  if (!el) return;
  const text = el.dataset.text;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) { el.textContent = text; return; }
  let i = 0;
  (function type() {
    el.textContent = text.slice(0, i++);
    if (i <= text.length) setTimeout(type, 28);
  })();
})();

// Mobile menu
const menuBtn = document.querySelector('.menu-btn');
const links = document.querySelector('.nav-links');
menuBtn.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
links.addEventListener('click', e => {
  if (e.target.tagName === 'A') {
    links.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }
});

// Highlight the nav link for the section in view
const navAnchors = [...document.querySelectorAll('.nav-links a')];
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id));
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('main section[id]').forEach(s => observer.observe(s));

// Only one project open at a time
const projects = document.querySelectorAll('.project');
projects.forEach(p => p.addEventListener('toggle', () => {
  if (p.open) projects.forEach(o => { if (o !== p) o.open = false; });
}));