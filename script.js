const header = document.querySelector('.site-header');
const links = document.querySelectorAll('.nav-links a');

// 1. Une ombre sous la barre dès que la page a défilé.
function updateShadow() {
  header.classList.toggle('scrolled', window.scrollY > 0);
}

window.addEventListener('scroll', updateShadow, { passive: true });
updateShadow();

// 2. Le lien de la section en cours de lecture est mis en évidence.
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) {
      return;
    }

    links.forEach((link) => {
      if (link.getAttribute('href') === '#' + entry.target.id) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  });
}, { rootMargin: '-50% 0px -50% 0px' });

document.querySelectorAll('main section').forEach((section) => observer.observe(section));