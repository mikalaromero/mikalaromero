/* ═══════════════════════════════════════════
   Mikala's Corner — Interactive Scripts
   ═══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ─── STICKY NAV ─── */
  const nav = document.getElementById('main-nav');
  const header = document.querySelector('header');

  const navObserver = new IntersectionObserver(([entry]) => {
    nav.classList.toggle('nav-sticky', !entry.isIntersecting);
  }, { threshold: 0, rootMargin: '-1px 0px 0px 0px' });
  navObserver.observe(header);

  /* ─── MOBILE NAV TOGGLE ─── */
  const mobileToggle = document.getElementById('mobile-nav-toggle');
  const navContainer = document.querySelector('.nav-container');

  mobileToggle.addEventListener('click', () => {
    navContainer.classList.toggle('nav-open');
    mobileToggle.textContent = navContainer.classList.contains('nav-open') ? '✕ Close' : '☰ Menu';
  });

  // Close mobile nav on link click
  document.querySelectorAll('.nav-btn').forEach(link => {
    link.addEventListener('click', () => {
      navContainer.classList.remove('nav-open');
      mobileToggle.textContent = '☰ Menu';
    });
  });

  /* ─── SMOOTH SCROLL ─── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        const offset = nav.offsetHeight + 10;
        const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ─── BACK TO TOP BUTTON ─── */
  const backToTop = document.getElementById('back-to-top');
  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('visible', window.scrollY > 500);
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ─── GUESTBOOK FORM ─── */
  /* Submission is handled by Formspree (see the inline script in index.html). */

  /* ─── SECTION REVEAL ON SCROLL ─── */
  const sections = document.querySelectorAll('.content-panel');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
      }
    });
  }, { threshold: 0.08 });

  sections.forEach(section => revealObserver.observe(section));

  /* ─── SPARKLE CURSOR TRAIL ─── */
  const canvas = document.getElementById('sparkle-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let mouse = { x: -100, y: -100 };
  let animFrame;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  // Throttle mousemove for performance
  let lastSparkle = 0;
  document.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;

    const now = Date.now();
    if (now - lastSparkle > 60) {
      lastSparkle = now;
      for (let i = 0; i < 2; i++) {
        particles.push(createParticle(e.clientX, e.clientY));
      }
    }
  });

  // Click anywhere for a little burst of sparkles! ✨
  document.addEventListener('click', (e) => {
    for (let i = 0; i < 14; i++) {
      const p = createParticle(e.clientX, e.clientY);
      const angle = (Math.PI * 2 * i) / 14;
      const speed = 2 + Math.random() * 2;
      p.vx = Math.cos(angle) * speed;
      p.vy = Math.sin(angle) * speed;
      p.decay = 0.02 + Math.random() * 0.015;
      particles.push(p);
    }
  });

  function createParticle(x, y) {
    const symbols = ['✦', '✧', '⋆', '♡', '✿', '·'];
    const colors = ['#F3A9C8', '#E6DDF5', '#754494', '#FFD6E8', '#FFF8FA'];
    return {
      x: x + (Math.random() - 0.5) * 20,
      y: y + (Math.random() - 0.5) * 20,
      symbol: symbols[Math.floor(Math.random() * symbols.length)],
      color: colors[Math.floor(Math.random() * colors.length)],
      size: Math.random() * 10 + 8,
      life: 1,
      decay: Math.random() * 0.025 + 0.015,
      vx: (Math.random() - 0.5) * 1.5,
      vy: Math.random() * -1.5 - 0.5
    };
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p, i) => {
      p.x += p.vx;
      p.y += p.vy;
      p.life -= p.decay;

      if (p.life <= 0) {
        particles.splice(i, 1);
        return;
      }

      ctx.save();
      ctx.globalAlpha = p.life;
      ctx.font = `${p.size}px serif`;
      ctx.fillStyle = p.color;
      ctx.fillText(p.symbol, p.x, p.y);
      ctx.restore();
    });

    // Cap particles for performance
    if (particles.length > 80) {
      particles = particles.slice(-80);
    }

    animFrame = requestAnimationFrame(animateParticles);
  }
  animateParticles();

  /* ─── VISITOR COUNTER (GoatCounter) ─── */
  // Requires "Allow adding visitor counts on your website" to be enabled
  // in GoatCounter → Settings.
  const GOATCOUNTER_TOTAL = 'https://portfolioviewcnt.goatcounter.com/counter/TOTAL.json';
  const counterDigits = document.querySelector('.counter-digits');
  const counter = document.querySelector('.visitor-counter');
  let visitorCount = null;
  let counterVisible = false;
  let counterAnimated = false;

  function renderDigits(str) {
    counterDigits.innerHTML = '';
    for (const ch of str) {
      const span = document.createElement('span');
      span.className = 'digit';
      span.textContent = ch;
      counterDigits.appendChild(span);
    }
  }

  function animateCounter() {
    if (counterAnimated || visitorCount === null || !counterVisible) return;
    counterAnimated = true;
    const width = Math.max(5, String(visitorCount).length);
    const duration = 1200;
    const start = performance.now();
    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const value = Math.floor(visitorCount * progress);
      renderDigits(String(value).padStart(width, '0'));
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  fetch(GOATCOUNTER_TOTAL)
    .then(res => (res.ok ? res.json() : Promise.reject(res.status)))
    .then(data => {
      // GoatCounter returns a formatted string like "1,234" — strip separators
      visitorCount = parseInt(String(data.count).replace(/\D/g, ''), 10) || 0;
      animateCounter();
    })
    .catch(() => { /* Leave the 00000 placeholder if the count can't load */ });

  if (counter) {
    const counterObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        counterVisible = true;
        animateCounter();
      }
    }, { threshold: 0.5 });
    counterObserver.observe(counter);
  }

  /* ─── GALLERY LIGHTBOX ─── */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');

function openLightbox(img) {
  const caption = img.closest('.scrapbook-item')
    ?.querySelector('.scrapbook-caption')?.textContent || '';
  lightboxImg.src = img.src;
  lightboxImg.alt = img.alt || caption;
  lightboxCaption.textContent = caption;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.querySelectorAll('.gallery-placeholder img').forEach(img => {
  img.tabIndex = 0;                       // lets keyboard users focus it
  img.setAttribute('role', 'button');
  img.addEventListener('click', () => openLightbox(img));
  img.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openLightbox(img);
    }
  });
});

// Close by clicking the dark background or the X (but not the image itself)
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox || e.target.classList.contains('lightbox-close')) {
    closeLightbox();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox();
});

  /* ─── BADGE HOVER WIGGLE ─── */
  document.querySelectorAll('.badge').forEach(badge => {
    badge.addEventListener('mouseenter', () => {
      badge.style.animation = 'none';
      badge.offsetHeight; // trigger reflow
      badge.style.animation = 'badgeWiggle 0.4s ease';
    });
  });

  /* ─── NAV ACTIVE HIGHLIGHT ─── */
  const navLinks = document.querySelectorAll('.nav-btn');
  const sectionIds = Array.from(navLinks).map(link => link.getAttribute('href').slice(1));

  window.addEventListener('scroll', () => {
    let current = '';
    sectionIds.forEach(id => {
      const section = document.getElementById(id);
      if (section) {
        const top = section.offsetTop - nav.offsetHeight - 50;
        if (window.scrollY >= top) {
          current = id;
        }
      }
    });

    navLinks.forEach(link => {
      link.classList.toggle('nav-active', link.getAttribute('href') === `#${current}`);
    });
  });

});
