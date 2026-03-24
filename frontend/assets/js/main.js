// main.js

// Example: Smooth scroll for Subscribe CTA
document.addEventListener('DOMContentLoaded', () => {
  const subscribeBtn = document.querySelector('a[href="#subscribe"]');
  if(subscribeBtn) {
    subscribeBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector('#subscribe');
      if(target) target.scrollIntoView({ behavior: 'smooth' });
    });
  }
});

// Optional: Animate feature cards on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting) {
      entry.target.classList.add('opacity-100', 'translate-y-0');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.grid > div').forEach(card => {
  card.classList.add('opacity-0', 'translate-y-10', 'transition-all', 'duration-700');
  observer.observe(card);
});