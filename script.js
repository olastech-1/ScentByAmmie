window.addEventListener('load', () => {
  const loader = document.getElementById('loading-screen');
  const heroTitle = document.getElementById('hero-title');
  setTimeout(() => {
    loader.classList.add('is-hidden');
    if (heroTitle) {
      setTimeout(() => heroTitle.classList.add('is-visible'), 200);
    }
  }, 600);
});

const scrollProgress = document.getElementById('scroll-progress');
function updateScrollProgress() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  scrollProgress.style.width = percent + '%';
}
updateScrollProgress();
window.addEventListener('scroll', updateScrollProgress);
window.addEventListener('resize', updateScrollProgress);

const siteNav = document.getElementById('site-nav');
function updateNavBackground() {
  if (window.scrollY > 40) {
    siteNav.classList.add('is-scrolled');
  } else {
    siteNav.classList.remove('is-scrolled');
  }
}
updateNavBackground();
window.addEventListener('scroll', updateNavBackground);

const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
menuToggle.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('is-open');
  menuToggle.classList.toggle('is-open', isOpen);
  menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
});

document.querySelectorAll('[data-nav]').forEach((link) => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('is-open');
    menuToggle.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

const navLinks = document.querySelectorAll('.nav-link, .mobile-link');
const sections = Array.from(navLinks)
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

function updateActiveNav() {
  let currentId = '';
  sections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    if (rect.top <= 120 && rect.bottom >= 120) {
      currentId = '#' + section.id;
    }
  });
  navLinks.forEach((link) => {
    link.classList.toggle('is-active', link.getAttribute('href') === currentId);
  });
}
window.addEventListener('scroll', updateActiveNav);
updateActiveNav();

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = el.getAttribute('data-reveal-delay') || 0;
        setTimeout(() => el.classList.add('is-visible'), Number(delay));
        revealObserver.unobserve(el);
      }
    });
  },
  { threshold: 0.15 }
);
document.querySelectorAll('[data-reveal]').forEach((el) => revealObserver.observe(el));

const counters = document.querySelectorAll('[data-counter]');
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);
counters.forEach((counter) => counterObserver.observe(counter));

function animateCounter(el) {
  const target = Number(el.getAttribute('data-target'));
  const duration = 1600;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target);
    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      el.textContent = target;
    }
  }
  requestAnimationFrame(tick);
}

const filterButtons = document.querySelectorAll('.filter-btn');
const masonryItems = document.querySelectorAll('.masonry-item');
filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach((b) => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    const filter = btn.getAttribute('data-filter');
    masonryItems.forEach((item) => {
      const match = filter === 'all' || item.getAttribute('data-category') === filter;
      item.classList.toggle('is-hidden', !match);
    });
  });
});

const magneticButtons = document.querySelectorAll('[data-magnetic]');
magneticButtons.forEach((btn) => {
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.18}px, ${y * 0.35}px)`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = 'translate(0, 0)';
  });
});

document.querySelectorAll('[data-ba-slider]').forEach((slider) => {
  const afterWrap = slider.querySelector('.ba-after-wrap');
  const handle = slider.querySelector('[data-ba-handle]');
  let dragging = false;

  function setPosition(clientX) {
    const rect = slider.getBoundingClientRect();
    let percent = ((clientX - rect.left) / rect.width) * 100;
    percent = Math.max(0, Math.min(100, percent));
    afterWrap.style.width = percent + '%';
    handle.style.left = percent + '%';
  }

  handle.addEventListener('mousedown', () => { dragging = true; });
  window.addEventListener('mouseup', () => { dragging = false; });
  window.addEventListener('mousemove', (e) => {
    if (dragging) setPosition(e.clientX);
  });

  handle.addEventListener('touchstart', () => { dragging = true; });
  window.addEventListener('touchend', () => { dragging = false; });
  window.addEventListener('touchmove', (e) => {
    if (dragging && e.touches[0]) setPosition(e.touches[0].clientX);
  });

  slider.addEventListener('click', (e) => {
    if (e.target === handle || handle.contains(e.target)) return;
    setPosition(e.clientX);
  });
});

const testimonialTrack = document.getElementById('testimonial-track');
const testimonialDotsWrap = document.getElementById('testimonial-dots');
if (testimonialTrack) {
  const slides = testimonialTrack.children;
  let activeSlide = 0;

  for (let i = 0; i < slides.length; i++) {
    const dot = document.createElement('button');
    dot.className = 'testimonial-dot' + (i === 0 ? ' is-active' : '');
    dot.setAttribute('aria-label', 'Go to testimonial ' + (i + 1));
    dot.addEventListener('click', () => goToSlide(i));
    testimonialDotsWrap.appendChild(dot);
  }

  function goToSlide(index) {
    activeSlide = index;
    testimonialTrack.style.transform = `translateX(-${index * 100}%)`;
    Array.from(testimonialDotsWrap.children).forEach((dot, i) => {
      dot.classList.toggle('is-active', i === index);
    });
  }

  setInterval(() => {
    const next = (activeSlide + 1) % slides.length;
    goToSlide(next);
  }, 6000);
}

document.querySelectorAll('.faq-item').forEach((item) => {
  const question = item.querySelector('.faq-question');
  const answer = item.querySelector('.faq-answer');
  question.addEventListener('click', () => {
    const isOpen = item.classList.contains('is-open');
    document.querySelectorAll('.faq-item').forEach((other) => {
      other.classList.remove('is-open');
      other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      other.querySelector('.faq-answer').style.maxHeight = null;
    });
    if (!isOpen) {
      item.classList.add('is-open');
      question.setAttribute('aria-expanded', 'true');
      answer.style.maxHeight = answer.scrollHeight + 'px';
    }
  });
});

function validateForm(form) {
  let isValid = true;
  form.querySelectorAll('[required]').forEach((field) => {
    const group = field.closest('.form-group');
    const filled = field.type === 'file' ? field.files.length > 0 : field.value.trim() !== '';
    if (!filled) {
      isValid = false;
      if (group) group.classList.add('has-error');
    } else if (group) {
      group.classList.remove('has-error');
    }
  });
  return isValid;
}

document.querySelectorAll('.form-group input, .form-group select').forEach((field) => {
  field.addEventListener('input', () => {
    const group = field.closest('.form-group');
    const filled = field.type === 'file' ? field.files.length > 0 : field.value.trim() !== '';
    if (filled && group) group.classList.remove('has-error');
  });
});

const bookingForm = document.getElementById('booking-form');
const bookingSuccess = document.getElementById('booking-success');
if (bookingForm) {
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (validateForm(bookingForm)) {
      bookingForm.style.display = 'none';
      bookingSuccess.classList.add('is-visible');
      bookingSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });
}

const proofForm = document.getElementById('proof-form');
const proofSuccess = document.getElementById('proof-success');
if (proofForm) {
  proofForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (validateForm(proofForm)) {
      proofForm.style.display = 'none';
      proofSuccess.classList.add('is-visible');
      proofSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });
}

const newsletterForm = document.getElementById('newsletter-form');
const newsletterSuccess = document.getElementById('newsletter-success');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailField = document.getElementById('newsletterEmail');
    if (emailField.value.trim() !== '') {
      newsletterForm.reset();
      newsletterSuccess.classList.add('is-visible');
    }
  });
}

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.getElementById('lightbox-close');
document.querySelectorAll('[data-lightbox]').forEach((img) => {
  img.addEventListener('click', () => {
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.classList.add('is-open');
  });
});
function closeLightbox() {
  lightbox.classList.remove('is-open');
}
lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});

const backToTop = document.getElementById('back-to-top');
window.addEventListener('scroll', () => {
  backToTop.classList.toggle('is-visible', window.scrollY > 600);
});
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});