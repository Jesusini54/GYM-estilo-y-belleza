// ============================================
// NAVBAR: Cambiar estilo al hacer scroll
// ============================================
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ============================================
// SMOOTH SCROLL: Cerrar menú mobile al hacer
// click en un enlace del navbar
// ============================================
document.querySelectorAll('.nav-link-custom').forEach(link => {
  link.addEventListener('click', () => {
    const navCollapse = document.getElementById('navMenu');
    if (navCollapse && navCollapse.classList.contains('show')) {
      const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
      if (bsCollapse) bsCollapse.hide();
    }
  });
});

// ============================================
// REVEAL ON SCROLL: Animaciones de entrada
// ============================================
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -30px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

// ============================================
// FORMULARIO: Simular envío
// ============================================
function handleFormSubmit() {
  const successMsg = document.getElementById('formSuccess');
  if (!successMsg) return;
  successMsg.style.display = 'block';
  successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  setTimeout(() => {
    successMsg.style.display = 'none';
  }, 5000);
}

// ============================================
// CONTADOR ANIMADO en el Hero (número 1700)
// ============================================
function animateCounter(el, target, duration) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      el.textContent = target.toLocaleString();
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(start).toLocaleString();
    }
  }, 16);
}

window.addEventListener('load', () => {
  setTimeout(() => {
    // Anima el contador de seguidores (primer stat con número)
    const counterEl = document.querySelector('[data-counter]');
    if (counterEl) {
      const target = parseInt(counterEl.dataset.counter, 10);
      const suffix = counterEl.dataset.suffix || '';
      animateCounter({
        set textContent(val) { counterEl.textContent = val + suffix; },
        get textContent() { return counterEl.textContent; }
      }, target, 1400);
    }
  }, 800);
});