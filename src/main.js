import './style.css'

document.addEventListener('DOMContentLoaded', () => {
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Вибираємо елементи для анімації
  const animateElements = document.querySelectorAll('.section-title, .section-subtitle, .feature-card, .pricing-card, .workflow-list li, .testimonial-card, .hero-content > *, .hero-image-wrapper');
  
  animateElements.forEach((el, index) => {
    el.classList.add('fade-up');
    // Додаємо невелику затримку для елементів одного ряду
    el.style.transitionDelay = `${(index % 3) * 0.15}s`;
    observer.observe(el);
  });
});
