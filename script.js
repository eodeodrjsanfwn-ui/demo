// ========== Scroll reveal animation ==========
const observerOptions = {
  threshold: 0.12,
  rootMargin: '0px 0px -30px 0px'
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = entry.target.dataset.delay || 0;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('[data-aos]').forEach((el, index) => {
  const parent = el.parentElement;
  const siblings = Array.from(parent.querySelectorAll('[data-aos]'));
  const localIndex = siblings.indexOf(el);
  el.dataset.delay = localIndex * 80;
  revealObserver.observe(el);
});

// ========== Card hover ripple effect ==========
document.querySelectorAll('.blue-card').forEach(card => {
  card.addEventListener('mouseenter', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--ripple-x', `${x}px`);
    card.style.setProperty('--ripple-y', `${y}px`);
  });
});

// ========== Smooth scroll for anchor links ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (href === '#') return;
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
