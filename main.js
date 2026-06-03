/* ===========================
   STACKLY — MAIN JS
   =========================== */

// ===== CUSTOM CURSOR =====
function initCursor() {
  if (window.innerWidth < 1024) return;
  const cursor = document.getElementById('cursor');
  const cursorDot = document.getElementById('cursor-dot');
  let mouseX = 0, mouseY = 0, curX = 0, curY = 0;
  if (!cursor || !cursorDot) return;
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top = mouseY + 'px';
  });
  function animateCursor() {
    curX += (mouseX - curX) * 0.12;
    curY += (mouseY - curY) * 0.12;
    cursor.style.left = curX + 'px';
    cursor.style.top = curY + 'px';
    requestAnimationFrame(animateCursor);
  }
  animateCursor();
  bindCursorHovers();
}

function bindCursorHovers() {
  const cursor = document.getElementById('cursor');
  if (!cursor) return;
  document.querySelectorAll('a, button, .feature-card, .blog-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.width = '50px';
      cursor.style.height = '50px';
      cursor.style.background = 'rgba(180,150,90,0.1)';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.width = '32px';
      cursor.style.height = '32px';
      cursor.style.background = 'transparent';
    });
  });
}

// ===== BACKGROUND CANVAS PARTICLES =====
function initCanvas() {
  if (window.innerWidth < 768) return;
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];
  function resizeCanvas() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resizeCanvas();
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resizeCanvas, 200);
  });
  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * W;
      this.y = Math.random() * H;
      this.size = Math.random() * 1.5 + 0.3;
      this.speedX = (Math.random() - 0.5) * 0.3;
      this.speedY = (Math.random() - 0.5) * 0.3;
      this.opacity = Math.random() * 0.6 + 0.1;
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(180,150,90,${this.opacity})`;
      ctx.fill();
    }
  }
  for (let i = 0; i < 60; i++) particles.push(new Particle());
  function drawGrid() {
    ctx.clearRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(180,150,90,0.04)';
    ctx.lineWidth = 1;
    const spacing = 80;
    for (let x = 0; x < W; x += spacing) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = 0; y < H; y += spacing) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(drawGrid);
  }
  drawGrid();
}

// ===== NAVBAR SCROLL =====
function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
    updateActiveNav();
  });
}

// ===== MOBILE NAV =====
function initMobileNav() {
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const navClose = document.getElementById('navClose');
  if (!navToggle || !navLinks) return;

  const closeMenu = () => {
    navToggle.classList.remove('open');
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  };

  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.contains('open');
    navToggle.classList.toggle('open');
    navLinks.classList.toggle('open');
    document.body.style.overflow = isOpen ? '' : 'hidden';
  });

  if (navClose) navClose.addEventListener('click', closeMenu);

  navLinks.querySelectorAll('.nav-link, .btn-nav-mobile').forEach(link => {
    link.addEventListener('click', closeMenu);
  });
}

// ===== ACTIVE NAV LINKS =====
function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-link');
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 100;
    if (window.scrollY >= top) current = sec.id;
  });
  links.forEach(l => {
    l.classList.remove('active');
    if (l.getAttribute('href') === '#' + current) l.classList.add('active');
  });
}

// ===== SCROLL REVEAL (CSS fallback when no GSAP) =====
function initReveal() {
  if (typeof gsap !== 'undefined') return;
  const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('revealed');
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => observer.observe(el));
}

// ===== COUNT UP ANIMATION =====
function initCountUp() {
  function countUp(el) {
    const target = parseInt(el.dataset.count);
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    const interval = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = Math.floor(current);
      if (current >= target) clearInterval(interval);
    }, 16);
  }
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.stat-num').forEach(countUp);
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) statsObserver.observe(heroStats);
}

// ===== SMOOTH SCROLL =====
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (href === '#') return;
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

// ===== HERO BACKGROUND SLIDESHOW =====
function initHeroSlideshow() {
  const heroBgImages = [
    'images/hero-bg-2.webp', 'images/hero-bg-3.webp', 'images/hero-bg-4.webp',
    'images/hero-bg-5.webp', 'images/hero-bg-6.webp', 'images/hero-bg-7.webp', 'images/hero-bg-8.webp'
  ];
  let currentBgIndex = 0;
  const heroBg = document.querySelector('.hero-bg img');
  if (heroBg && heroBgImages.length > 0) {
    heroBg.src = heroBgImages[0];
    setInterval(() => {
      currentBgIndex = (currentBgIndex + 1) % heroBgImages.length;
      heroBg.style.opacity = '0';
      heroBg.style.transition = 'opacity 1s ease-in-out';
      setTimeout(() => { heroBg.src = heroBgImages[currentBgIndex]; heroBg.style.opacity = '1'; }, 500);
    }, 3000);
  }
}

// ===== PARALLAX HERO =====
function initParallax() {
  const heroBgEl = document.querySelector('.hero-bg');
  if (!heroBgEl) return;
  window.addEventListener('scroll', () => {
    heroBgEl.style.transform = `translateY(${window.scrollY * 0.3}px)`;
  });
}

// ===== FEATURE CARD SLIDESHOW + TILT =====
function initFeatureCards() {
  document.querySelectorAll('.feature-card[style*="background-image"]').forEach((card, index) => {
    const featureImages = [
      'images/hero-bg-2.webp', 'images/hero-bg-3.webp', 'images/hero-bg-4.webp',
      'images/hero-bg-5.webp', 'images/hero-bg-6.webp', 'images/hero-bg-7.webp', 'images/hero-bg-8.webp'
    ];
    let imgIndex = index % featureImages.length;
    setInterval(() => {
      imgIndex = (imgIndex + 1) % featureImages.length;
      const newImg = new Image();
      newImg.src = featureImages[imgIndex];
      newImg.onload = () => { card.style.backgroundImage = `url('${featureImages[imgIndex]}')`; };
    }, 4000 + (index * 800));
  });
  document.querySelectorAll('.feature-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(600px) rotateY(${x * 12}deg) rotateX(${-y * 8}deg) translateY(-6px) scale(1.02)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });
}

// ===== 3D TILT ON BLOG CARDS =====
function initBlogCards() {
  document.querySelectorAll('.blog-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 5}deg) translateY(-8px)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });
}

// ===== CONTACT FORM =====
function initContactForm() {
  const contactForm = document.getElementById('contactForm');
  if (!contactForm) return;
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const service = document.getElementById('service').value.trim();
    const message = document.getElementById('message').value.trim();
    const errorMsg = document.getElementById('form-error');
    if (!fullName || !/^[A-Za-z\s]+$/.test(fullName)) {
      if (errorMsg) { errorMsg.style.display = 'block'; errorMsg.textContent = 'Name must contain only letters.'; }
      return;
    }
    if (!email || !service || !message) {
      if (errorMsg) { errorMsg.style.display = 'block'; errorMsg.textContent = 'Please fill all fields correctly.'; }
      return;
    }
    if (errorMsg) errorMsg.style.display = 'none';
    window.location.href = '404.html';
  });
}

// ===== NEWSLETTER FORM =====
function initNewsletterForm() {
  const newsletterForm = document.getElementById('newsletterForm');
  if (!newsletterForm) return;
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = document.getElementById('newsletterEmail');
    if (emailInput && emailInput.value.trim()) window.location.href = '404.html';
  });
}

// ===== PROFILE DROPDOWN =====
function initProfileDropdown() {
  const btn = document.getElementById('profileBtn');
  const menu = document.getElementById('profileMenu');
  const dropdown = document.getElementById('profileDropdown');
  if (!btn || !menu || !dropdown) return;
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = menu.classList.contains('open');
    menu.classList.toggle('open');
    btn.classList.toggle('open');
    btn.setAttribute('aria-expanded', !open);
  });
  document.addEventListener('click', (e) => {
    if (!dropdown.contains(e.target)) {
      menu.classList.remove('open');
      btn.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    }
  });
}

// ===== SERVICE ITEM HOVER =====
function initServiceHover() {
  document.querySelectorAll('.service-item').forEach(item => {
    item.addEventListener('mouseenter', () => {
      item.style.paddingLeft = '12px';
      item.style.transition = 'padding-left 0.3s ease';
    });
    item.addEventListener('mouseleave', () => { item.style.paddingLeft = ''; });
  });
}

// ===== GSAP COMPREHENSIVE ANIMATIONS =====
function initGsapAnimations() {
  if (typeof gsap === 'undefined') return;
  if (typeof ScrollTrigger !== 'undefined') gsap.registerPlugin(ScrollTrigger);

  const ST = typeof ScrollTrigger !== 'undefined';

  /* Utility: animate single elements with scroll trigger */
  function anim(el, from, to, extra) {
    if (!el) return;
    gsap.set(el, { opacity: 0, ...from });
    const config = {
      opacity: 1, ...to,
      duration: extra && extra.duration || 0.9,
      ease: extra && extra.ease || 'power3.out',
      delay: extra && extra.delay || 0,
    };
    if (ST) {
      config.scrollTrigger = {
        trigger: el,
        start: 'top 90%',
        toggleActions: 'play none none none',
      };
    }
    gsap.to(el, config);
  }

  /* Utility: stagger animate a NodeList */
  function animList(els, from, to, stagger, extra) {
    if (!els || !els.length) return;
    gsap.set(els, { opacity: 0, ...from });
    const config = {
      opacity: 1, ...to,
      duration: extra && extra.duration || 0.85,
      ease: extra && extra.ease || 'power3.out',
      stagger: stagger || 0.1,
    };
    if (ST) {
      config.scrollTrigger = {
        trigger: els[0].closest('section') || els[0].parentElement,
        start: 'top 88%',
        toggleActions: 'play none none none',
      };
    }
    gsap.to(els, config);
  }

  /* ─── HERO ─── */
  const heroTag = document.querySelector('.hero-tag');
  if (heroTag) gsap.fromTo(heroTag, { opacity: 0, y: 28, letterSpacing: '8px' }, { opacity: 1, y: 0, letterSpacing: '4px', duration: 1.0, ease: 'power3.out', delay: 0.2 });

  document.querySelectorAll('.hero-title .line').forEach((line, i) => {
    gsap.fromTo(line, { opacity: 0, y: 64, skewY: 4 }, { opacity: 1, y: 0, skewY: 0, duration: 1.05, ease: 'power4.out', delay: 0.32 + i * 0.16 });
  });

  const heroDesc = document.querySelector('.hero-desc');
  if (heroDesc) gsap.fromTo(heroDesc, { opacity: 0, y: 32 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', delay: 0.78 });

  const heroCta = document.querySelector('.hero-cta');
  if (heroCta) {
    gsap.fromTo(heroCta.children, { opacity: 0, y: 24, scale: 0.95 }, { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: 'back.out(1.3)', stagger: 0.1, delay: 0.95 });
  }

  const heroStats = document.querySelectorAll('.hero-stats .stat');
  if (heroStats.length) gsap.fromTo(heroStats, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.1, delay: 1.15 });

  const heroScroll = document.querySelector('.hero-scroll');
  if (heroScroll) gsap.fromTo(heroScroll, { opacity: 0 }, { opacity: 1, duration: 1.0, ease: 'power2.out', delay: 1.4 });

  /* ─── SECTION TAGS & TITLES ─── */
  document.querySelectorAll('.section-tag').forEach(el => {
    anim(el, { x: -28, opacity: 0 }, { x: 0 }, { duration: 0.8 });
  });
  document.querySelectorAll('.section-title').forEach(el => {
    anim(el, { y: 48 }, { y: 0 }, { duration: 1.0 });
  });

  /* ─── REVEAL CLASSES ─── */
  document.querySelectorAll('.reveal-up').forEach(el => {
    const d = parseFloat(getComputedStyle(el).getPropertyValue('--d')) || 0;
    anim(el, { y: 55 }, { y: 0 }, { duration: 0.9, delay: d });
  });
  document.querySelectorAll('.reveal-left').forEach(el => {
    anim(el, { x: -60 }, { x: 0 }, { duration: 1.0 });
  });
  document.querySelectorAll('.reveal-right').forEach(el => {
    anim(el, { x: 60 }, { x: 0 }, { duration: 1.0 });
  });

  /* ─── FEATURE CARDS ─── */
  animList(document.querySelectorAll('.feature-card'), { y: 50, scale: 0.95 }, { y: 0, scale: 1 }, 0.1);
  document.querySelectorAll('.feature-card').forEach(card => {
    animList(card.querySelectorAll('h3, p'), { y: 20 }, { y: 0 }, 0.08, { duration: 0.75 });
  });

  /* ─── SERVICES ─── */
  document.querySelectorAll('.service-item').forEach((item, i) => {
    anim(item, { x: i % 2 === 0 ? -40 : 40 }, { x: 0 }, { duration: 0.9 });
  });
  animList(document.querySelectorAll('.service-body h3'), { y: 22 }, { y: 0 }, 0.06, { duration: 0.8 });
  animList(document.querySelectorAll('.service-body p'), { y: 16 }, { y: 0 }, 0.06, { duration: 0.75 });
  animList(document.querySelectorAll('.service-link'), { x: -14 }, { x: 0 }, 0.06, { duration: 0.7 });
  animList(document.querySelectorAll('.service-img-wrap img'), { scale: 1.1 }, { scale: 1 }, 0.1, { duration: 1.2, ease: 'power2.out' });

  /* ─── ABOUT ─── */
  animList(document.querySelectorAll('.about-lead'), { y: 30 }, { y: 0 }, 0, { duration: 0.9 });
  animList(document.querySelectorAll('.about-body'), { y: 24 }, { y: 0 }, 0, { duration: 0.85 });
  animList(document.querySelectorAll('.about-values .value'), { x: -20 }, { x: 0 }, 0.1, { duration: 0.8 });
  animList(document.querySelectorAll('.about-badge'), { scale: 0.7 }, { scale: 1 }, 0, { duration: 0.9, ease: 'back.out(1.5)' });

  /* ─── TEAM ─── */
  animList(document.querySelectorAll('.team-card'), { y: 50, scale: 0.95 }, { y: 0, scale: 1 }, 0.1);
  animList(document.querySelectorAll('.team-card h4'), { y: 16 }, { y: 0 }, 0.1, { duration: 0.7 });
  animList(document.querySelectorAll('.team-card span:not(.section-tag)'), { y: 12 }, { y: 0 }, 0.1, { duration: 0.65 });

  /* ─── BLOG ─── */
  animList(document.querySelectorAll('.blog-card'), { y: 50, scale: 0.96 }, { y: 0, scale: 1 }, 0.12);
  animList(document.querySelectorAll('.blog-body h3'), { y: 22 }, { y: 0 }, 0.08, { duration: 0.8 });
  animList(document.querySelectorAll('.blog-body p'), { y: 16 }, { y: 0 }, 0.08, { duration: 0.75 });
  animList(document.querySelectorAll('.blog-date'), { opacity: 0 }, {}, 0.08, { duration: 0.6 });
  animList(document.querySelectorAll('.blog-link'), { x: -12 }, { x: 0 }, 0.08, { duration: 0.7 });
  animList(document.querySelectorAll('.blog-cat'), { scale: 0.85 }, { scale: 1 }, 0.08, { duration: 0.6 });

  /* ─── ABOUT PAGE EXTRAS ─── */
  animList(document.querySelectorAll('.philosophy-text p'), { y: 28 }, { y: 0 }, 0.12, { duration: 0.85 });
  animList(document.querySelectorAll('.milestone-card'), { y: 45, scale: 0.95 }, { y: 0, scale: 1 }, 0.12);
  animList(document.querySelectorAll('.milestone-year'), { x: -20 }, { x: 0 }, 0.1, { duration: 0.7 });
  animList(document.querySelectorAll('.milestone-info h3'), { y: 20 }, { y: 0 }, 0.1, { duration: 0.75 });
  animList(document.querySelectorAll('.milestone-info p'), { y: 16 }, { y: 0 }, 0.1, { duration: 0.7 });
  animList(document.querySelectorAll('.step'), { x: 30 }, { x: 0 }, 0.13, { duration: 0.85 });
  animList(document.querySelectorAll('.step-num'), { scale: 0.7 }, { scale: 1 }, 0.1, { duration: 0.7, ease: 'back.out(1.4)' });
  animList(document.querySelectorAll('.step-body h3'), { y: 18 }, { y: 0 }, 0.1, { duration: 0.75 });
  animList(document.querySelectorAll('.step-body p'), { y: 14 }, { y: 0 }, 0.1, { duration: 0.7 });

  /* ─── CONTACT ─── */
  animList(document.querySelectorAll('.contact-info > p'), { y: 22 }, { y: 0 }, 0, { duration: 0.8 });
  animList(document.querySelectorAll('.contact-item'), { x: -25 }, { x: 0 }, 0.12, { duration: 0.8 });
  animList(document.querySelectorAll('.contact-item strong'), { y: 12 }, { y: 0 }, 0.08, { duration: 0.65 });
  animList(document.querySelectorAll('.contact-item span'), { y: 10 }, { y: 0 }, 0.08, { duration: 0.6 });
  animList(document.querySelectorAll('.soc-btn'), { y: 20, scale: 0.85 }, { y: 0, scale: 1 }, 0.08, { duration: 0.65 });
  animList(document.querySelectorAll('.contact-form .form-group'), { y: 28 }, { y: 0 }, 0.1, { duration: 0.8 });
  animList(document.querySelectorAll('.contact-form .btn-primary'), { y: 20, scale: 0.95 }, { y: 0, scale: 1 }, 0, { duration: 0.8, ease: 'back.out(1.3)' });

  /* ─── FOOTER ─── */
  animList(document.querySelectorAll('.footer-brand p'), { y: 20 }, { y: 0 }, 0, { duration: 0.8 });
  animList(document.querySelectorAll('.footer-nav h5'), { y: 20 }, { y: 0 }, 0.06, { duration: 0.75 });
  animList(document.querySelectorAll('.footer-nav li'), { y: 14 }, { y: 0 }, 0.05, { duration: 0.65 });
  animList(document.querySelectorAll('.footer-newsletter h5, .footer-newsletter p'), { y: 16 }, { y: 0 }, 0.08, { duration: 0.7 });
  animList(document.querySelectorAll('.newsletter-form'), { y: 18 }, { y: 0 }, 0, { duration: 0.75 });
  animList(document.querySelectorAll('.footer-phone'), { y: 14 }, { y: 0 }, 0, { duration: 0.7 });
  animList(document.querySelectorAll('.footer-socials .fs'), { y: 18, scale: 0.8 }, { y: 0, scale: 1 }, 0.07, { duration: 0.65 });
  animList(document.querySelectorAll('.footer-bottom'), { opacity: 0 }, {}, 0, { duration: 0.8 });

  /* ─── AUTH / FORM PAGES ─── */
  animList(document.querySelectorAll('.auth-head h2'), { y: 36 }, { y: 0 }, 0, { duration: 0.9 });
  animList(document.querySelectorAll('.auth-head p'), { y: 22 }, { y: 0 }, 0, { duration: 0.8 });
  animList(document.querySelectorAll('.role-badge'), { scale: 0.85 }, { scale: 1 }, 0.06, { duration: 0.8, ease: 'back.out(1.4)' });
  animList(document.querySelectorAll('.role-info'), { y: 16 }, { y: 0 }, 0.06, { duration: 0.75 });
  animList(document.querySelectorAll('.auth-box .form-group'), { y: 24 }, { y: 0 }, 0.1, { duration: 0.8 });
  animList(document.querySelectorAll('.terms-wrap'), { y: 16 }, { y: 0 }, 0, { duration: 0.7 });
  animList(document.querySelectorAll('.auth-footer'), { y: 14 }, { y: 0 }, 0, { duration: 0.65 });

  /* ─── 404 PAGE ─── */
  animList(document.querySelectorAll('.err-title'), { y: 50, scale: 0.9 }, { y: 0, scale: 1 }, 0, { duration: 1.0, ease: 'back.out(1.2)' });
  animList(document.querySelectorAll('.err-desc'), { y: 30 }, { y: 0 }, 0, { duration: 0.85 });

  /* ─── MARQUEE ─── */
  const marquee = document.querySelector('.marquee-wrap');
  if (marquee && ST) {
    gsap.fromTo(marquee, { opacity: 0 }, { opacity: 1, duration: 1.0, ease: 'power2.out',
      scrollTrigger: { trigger: marquee, start: 'top 95%', toggleActions: 'play none none none' } });
  }

  /* ─── GENERIC FALLBACK: remaining headings ─── */
  document.querySelectorAll('h1, h2, h3, h4, h5').forEach(el => {
    if (el._gsapDone) return;
    if (el.closest('.hero-title') || el.classList.contains('section-title')) return;
    el._gsapDone = true;
    anim(el, { y: 28 }, { y: 0 }, { duration: 0.85 });
  });

  /* ─── GENERIC FALLBACK: remaining paragraphs ─── */
  document.querySelectorAll('p').forEach(el => {
    if (el._gsapDone) return;
    if (el.closest('.hero-desc, .about-lead, .about-body')) return;
    el._gsapDone = true;
    anim(el, { y: 20 }, { y: 0 }, { duration: 0.75 });
  });

  /* ─── BUTTONS ─── */
  document.querySelectorAll('.btn-primary, .btn-ghost, .service-link').forEach(el => {
    if (el._gsapDone) return;
    el._gsapDone = true;
    anim(el, { y: 18, scale: 0.95 }, { y: 0, scale: 1 }, { duration: 0.75, ease: 'back.out(1.3)' });
  });

  /* ─── IMAGES ─── */
  document.querySelectorAll('img:not(.nav-logo):not(.nav-mobile-logo):not(.profile-avatar)').forEach(el => {
    if (el._gsapDone) return;
    el._gsapDone = true;
    anim(el, { scale: 1.06 }, { scale: 1 }, { duration: 1.1, ease: 'power2.out' });
  });

  /* ─── DIVIDERS ─── */
  document.querySelectorAll('.stat-div, .profile-menu-divider').forEach(el => {
    if (ST) {
      gsap.fromTo(el, { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, duration: 0.8, ease: 'power3.out',
        transformOrigin: 'left center',
        scrollTrigger: { trigger: el, start: 'top 93%', toggleActions: 'play none none none' } });
    }
  });
}

// ===== MASTER INIT =====
function initAll() {
  initCursor();
  initCanvas();
  initNavbarScroll();
  initMobileNav();
  initReveal();
  initCountUp();
  initSmoothScroll();
  initHeroSlideshow();
  initParallax();
  initFeatureCards();
  initBlogCards();
  initContactForm();
  initNewsletterForm();
  initServiceHover();
  initProfileDropdown();
  initGsapAnimations();
}

// ===== BOOT =====
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAll);
} else {
  initAll();
}
