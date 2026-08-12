const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle?.querySelector('.theme-icon');
const themeLabel = themeToggle?.querySelector('.theme-label');

// Mobile navigation
if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Dark / light mode with persistence
const savedTheme = localStorage.getItem('atia-theme');
if (savedTheme === 'light') document.body.classList.add('light');

function updateThemeButton() {
  const light = document.body.classList.contains('light');
  if (!themeToggle) return;
  themeIcon.textContent = light ? '☾' : '☼';
  themeLabel.textContent = light ? 'Dark' : 'Light';
  themeToggle.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
  themeToggle.title = light ? 'Switch to dark mode' : 'Switch to light mode';
}
updateThemeButton();

themeToggle?.addEventListener('click', () => {
  const light = document.body.classList.toggle('light');
  localStorage.setItem('atia-theme', light ? 'light' : 'dark');
  updateThemeButton();
});

// Scroll reveal
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Active navigation section
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
    }
  });
}, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });
sections.forEach(section => sectionObserver.observe(section));

// Cursor-following ambient glow + subtle card tilt on pointer devices
const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
if (canHover) {
  window.addEventListener('pointermove', event => {
    document.documentElement.style.setProperty('--mx', `${event.clientX}px`);
    document.documentElement.style.setProperty('--my', `${event.clientY}px`);
  }, { passive: true });

  document.querySelectorAll('.interactive-card').forEach(card => {
    card.addEventListener('pointermove', event => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      const rx = (0.5 - y) * 3;
      const ry = (x - 0.5) * 3;
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
    });
    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });
}


// Profile photo lightbox
const profilePhotoWrap = document.querySelector('.profile-photo-wrap');
const photoLightbox = document.getElementById('photoLightbox');
const photoLightboxClose = document.getElementById('photoLightboxClose');
const photoLightboxImage = document.getElementById('photoLightboxImage');

function openPhotoLightbox() {
  if (!photoLightbox) return;
  photoLightbox.classList.add('open');
  photoLightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closePhotoLightbox() {
  if (!photoLightbox) return;
  photoLightbox.classList.remove('open');
  photoLightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
profilePhotoWrap?.addEventListener('click', openPhotoLightbox);
profilePhotoWrap?.addEventListener('keydown', event => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    openPhotoLightbox();
  }
});
photoLightboxClose?.addEventListener('click', closePhotoLightbox);
photoLightbox?.addEventListener('click', event => {
  if (event.target === photoLightbox) closePhotoLightbox();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closePhotoLightbox();
});

// Contact form opens a prepared email
const contactForm = document.getElementById('contactForm');
contactForm?.addEventListener('submit', event => {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const subject = document.getElementById('subject').value.trim();
  const message = document.getElementById('message').value.trim();
  const body = `Name: ${name}
Email: ${email}

${message}`;
  window.location.href = `mailto:atianoor465@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

document.getElementById('year').textContent = new Date().getFullYear();
