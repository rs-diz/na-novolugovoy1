const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav');

function closeMenu() {
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
}

menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    closeMenu();
    menu.focus();
  }
});

const lightbox = document.querySelector('#lightbox');
const lightboxImage = lightbox.querySelector('img');

document.querySelectorAll('.gallery a').forEach(link => {
  link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    lightboxImage.src = link.href;
    lightbox.showModal();
  });
});
lightbox.querySelector('button').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', event => {
  if (event.target === lightbox) lightbox.close();
});
document.querySelector('#booking').addEventListener('submit', event => event.preventDefault());

const trail = document.querySelector('.trail');
const firstPaw = trail?.querySelector('.paw');

if (firstPaw && 'IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  trail.classList.add('is-waiting');
  const observer = new IntersectionObserver(([entry]) => {
    // The first step is at the bottom of the trail. Wait for it to enter the viewport.
    if (entry.intersectionRatio < 0.75) return;
    trail.classList.replace('is-waiting', 'is-playing');
    observer.disconnect();
  }, { threshold: 0.75 });
  observer.observe(firstPaw);
}
