/* ── GSAP + ScrollTrigger ─────────────────────────── */
gsap.registerPlugin(ScrollTrigger);

/* ── SCROLL PROGRESS ─────────────────────────────── */
const progressBar = document.getElementById('scroll-progress');
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const max = document.body.scrollHeight - window.innerHeight;
  progressBar.style.width = (scrolled / max * 100) + '%';
}, { passive: true });

/* ── BURGER MENU ─────────────────────────────────── */
const burger = document.getElementById('burger');
const navLinks = document.getElementById('nav-links');
burger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const isOpen = navLinks.classList.contains('open');
  burger.setAttribute('aria-expanded', isOpen);
});
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

/* ── HERO PARTICLES ──────────────────────────────── */
(function initParticles() {
  const canvas = document.getElementById('hero-canvas');
  const ctx = canvas.getContext('2d');
  const colors = ['#4A8B2A', '#7AB648', '#C8E6C9', '#2D5A1B', '#A5D6A7'];
  let particles = [];
  let W, H;

  function resize() {
    W = canvas.width = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  function randomBetween(a, b) { return a + (b - a) * Math.sin(Date.now() * 0.0001 + a * b) * 0.5 + (b - a) * 0.5; }

  function spawnParticles() {
    particles = [];
    const count = Math.min(80, Math.floor(W * H / 14000));
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 1 + Math.random() * 2.5,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 0.15 + Math.random() * 0.45,
        phase: Math.random() * Math.PI * 2
      });
    }
  }
  spawnParticles();
  window.addEventListener('resize', spawnParticles);

  let frame = 0;
  function draw() {
    ctx.clearRect(0, 0, W, H);
    frame++;

    /* Subtle gradient overlay */
    const grd = ctx.createRadialGradient(W / 2, H / 2, H * 0.05, W / 2, H / 2, H * 0.8);
    grd.addColorStop(0, 'rgba(74,139,42,0.06)');
    grd.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grd;
    ctx.fillRect(0, 0, W, H);

    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < -10) p.x = W + 10;
      if (p.x > W + 10) p.x = -10;
      if (p.y < -10) p.y = H + 10;
      if (p.y > H + 10) p.y = -10;

      const pulse = p.alpha * (0.7 + 0.3 * Math.sin(frame * 0.015 + p.phase));
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = pulse;
      ctx.fill();
      ctx.globalAlpha = 1;
    });

    /* Draw connecting lines for nearby particles */
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = '#4A8B2A';
          ctx.globalAlpha = (1 - dist / 120) * 0.12;
          ctx.lineWidth = 0.8;
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
      }
    }

    requestAnimationFrame(draw);
  }
  draw();
})();

/* ── HERO ENTRANCE ───────────────────────────────── */
gsap.timeline({ delay: 0.2 })
  .from('.hero-badge', { opacity: 0, y: -20, duration: 0.6, ease: 'power2.out' })
  .from('.hero-title', { opacity: 0, y: 40, duration: 0.8, ease: 'power3.out' }, '-=0.3')
  .from('.hero-subtitle', { opacity: 0, y: 30, duration: 0.7, ease: 'power2.out' }, '-=0.4')
  .from('.hero-ctas > *', { opacity: 0, y: 20, stagger: 0.15, duration: 0.6, ease: 'power2.out' }, '-=0.3')
  .from('.hero-scroll', { opacity: 0, duration: 0.8 }, '-=0.2');

/* ── GENERIC REVEAL ON SCROLL ────────────────────── */
gsap.utils.toArray('.reveal').forEach((el) => {
  gsap.fromTo(el,
    { opacity: 0, y: 36 },
    {
      opacity: 1, y: 0, duration: 0.75, ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        toggleActions: 'play none none none'
      }
    }
  );
});

/* ── SECTION TITLE STAGGER REVEAL ────────────────── */
gsap.utils.toArray('section').forEach(section => {
  const tag = section.querySelector('.section-tag');
  const title = section.querySelector('.section-title');
  const lead = section.querySelector('.section-lead');
  const els = [tag, title, lead].filter(Boolean);
  if (!els.length) return;
  gsap.fromTo(els,
    { opacity: 0, y: 28 },
    {
      opacity: 1, y: 0, duration: 0.7, stagger: 0.12, ease: 'power2.out',
      scrollTrigger: { trigger: section, start: 'top 80%', toggleActions: 'play none none none' }
    }
  );
});

/* ── HOOK HEADLINE WORD SPLIT ─────────────────────── */
(function hookAnim() {
  const hook = document.querySelector('.hook-headline');
  if (!hook) return;
  gsap.fromTo(hook,
    { opacity: 0, scale: 0.96 },
    {
      opacity: 1, scale: 1, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: hook, start: 'top 75%', toggleActions: 'play none none none' }
    }
  );
})();

/* ── PROGRESS BARS ANIMATION ─────────────────────── */
function animateBars(containerSelector) {
  const bars = document.querySelectorAll(containerSelector + ' .bar-fill');
  if (!bars.length) return;
  ScrollTrigger.create({
    trigger: containerSelector,
    start: 'top 75%',
    onEnter: () => {
      bars.forEach(bar => {
        const target = bar.getAttribute('data-width') || '0';
        gsap.to(bar, { width: target + '%', duration: 1.4, ease: 'power2.inOut', delay: 0.1 });
      });
    },
    once: true
  });
}
animateBars('#bars-before');
animateBars('#bars-after');
animateBars('#resolution');

/* ── COUNT-UP STATS ──────────────────────────────── */
function countUp(el) {
  if (el.dataset.text) return; // static text, skip
  const target = parseFloat(el.dataset.target);
  const suffix = el.dataset.suffix || '';
  const decimals = el.dataset.decimal ? parseInt(el.dataset.decimal) : 0;
  const duration = 2;
  const start = { val: 0 };

  gsap.to(start, {
    val: target, duration, ease: 'power2.out',
    onUpdate: () => {
      el.textContent = start.val.toFixed(decimals) + suffix;
    },
    onComplete: () => {
      el.textContent = target.toFixed(decimals) + suffix;
    }
  });
}

document.querySelectorAll('.stat-number[data-target]').forEach(el => {
  ScrollTrigger.create({
    trigger: el,
    start: 'top 85%',
    onEnter: () => countUp(el),
    once: true
  });
});

/* ── SHIFT CARDS STAGGER ─────────────────────────── */
gsap.fromTo('.shift-card',
  { opacity: 0, y: 40 },
  {
    opacity: 1, y: 0, duration: 0.7, stagger: 0.15, ease: 'power2.out',
    scrollTrigger: { trigger: '.shift-cards', start: 'top 78%', toggleActions: 'play none none none' }
  }
);

/* ── DEMO CARDS ──────────────────────────────────── */
gsap.fromTo('.demo-card',
  { opacity: 0, y: 40 },
  {
    opacity: 1, y: 0, duration: 0.7, stagger: 0.2, ease: 'power2.out',
    scrollTrigger: { trigger: '.demos-grid', start: 'top 78%', toggleActions: 'play none none none' }
  }
);

/* ── STAT CARDS STAGGER ──────────────────────────── */
gsap.fromTo('.stat-card',
  { opacity: 0, scale: 0.92, y: 30 },
  {
    opacity: 1, scale: 1, y: 0, duration: 0.7, stagger: 0.15, ease: 'back.out(1.4)',
    scrollTrigger: { trigger: '.impact-grid', start: 'top 78%', toggleActions: 'play none none none' }
  }
);

/* ── RESOLUTION BARS ─────────────────────────────── */
ScrollTrigger.create({
  trigger: '#resolution',
  start: 'top 75%',
  onEnter: () => {
    document.querySelectorAll('#resolution .bar-fill').forEach(bar => {
      const target = bar.getAttribute('data-width') || '0';
      gsap.to(bar, { width: target + '%', duration: 1.4, ease: 'power2.inOut', delay: 0.3 });
    });
  },
  once: true
});

/* ── CTA SECTION PARALLAX GLOW ───────────────────── */
gsap.to('.cta-bg', {
  scale: 1.3,
  scrollTrigger: {
    trigger: '#cta-section',
    start: 'top bottom',
    end: 'bottom top',
    scrub: 1.5
  }
});

/* ── NAV ACTIVE HIGHLIGHT ────────────────────────── */
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');

ScrollTrigger.create({
  onUpdate: () => {
    let current = '';
    sections.forEach(section => {
      const top = section.getBoundingClientRect().top;
      if (top <= 80) current = section.id;
    });
    navItems.forEach(a => {
      a.style.color = a.getAttribute('href') === '#' + current
        ? 'var(--green-pale)'
        : '';
    });
  }
});
