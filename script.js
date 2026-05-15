
// LOADER
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 1400);
});

// CURSOR
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursorRing');
let mx = 0, my = 0, rx = 0, ry = 0;
document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx - 5 + 'px';
  cursor.style.top = my - 5 + 'px';
});
function animateRing() {
  rx += (mx - rx) * 0.15;
  ry += (my - ry) * 0.15;
  ring.style.left = rx + 'px';
  ring.style.top = ry + 'px';
  requestAnimationFrame(animateRing);
}
animateRing();
document.querySelectorAll('a,button,.service-card,.project-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    ring.style.width = '60px'; ring.style.height = '60px'; ring.style.opacity = '0.3';
  });
  el.addEventListener('mouseleave', () => {
    ring.style.width = '36px'; ring.style.height = '36px'; ring.style.opacity = '0.6';
  });
});

// NAVBAR SCROLL
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 80);
});

// MOBILE MENU
function toggleMenu() {
  document.getElementById('mobileMenu').classList.toggle('open');
}

// SCROLL ANIMATIONS
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 });
document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// COUNTER ANIMATION
function animateCounter(el, target) {
  let current = 0;
  const step = target / 60;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) { el.textContent = target + '+'; clearInterval(timer); }
    else { el.textContent = Math.floor(current) + '+'; }
  }, 25);
}
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const target = parseInt(e.target.dataset.target);
      animateCounter(e.target, target);
      counterObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('.stat-num[data-target]').forEach(el => counterObserver.observe(el));

// TESTIMONIALS SLIDER
let slideIndex = 0;
function slideTestimonials(dir) {
  const track = document.getElementById('testimonialsTrack');
  const cards = track.querySelectorAll('.testimonial-card');
  const cardW = cards[0].offsetWidth + 24;
  const max = cards.length - (window.innerWidth > 900 ? 3 : window.innerWidth > 600 ? 2 : 1);
  slideIndex = Math.max(0, Math.min(slideIndex + dir, max));
  track.style.transform = `translateX(-${slideIndex * cardW}px)`;
}

// PROJECT FILTER
function filterProjects(cat, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.project-card').forEach(card => {
    if (cat === 'all' || card.dataset.cat === cat) {
      card.style.opacity = '1'; card.style.transform = 'scale(1)';
    } else {
      card.style.opacity = '0.2'; card.style.transform = 'scale(0.97)';
    }
    card.style.transition = 'opacity 0.4s, transform 0.4s';
  });
}

// FORM SUBMIT
function submitForm(btn) {
  btn.textContent = '✓ Request Sent — We\'ll contact you soon';
  btn.style.background = '#2ecc71';
  btn.style.clipPath = 'none';
  setTimeout(() => {
    btn.textContent = 'Book Consultation →';
    btn.style.background = 'var(--yellow)';
    btn.style.clipPath = 'polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%)';
  }, 4000);
}

// PARALLAX
window.addEventListener('scroll', () => {
  const hero = document.querySelector('.hero-bg');
  if (hero) hero.style.transform = `scale(1.05) translateY(${window.scrollY * 0.3}px)`;
});
