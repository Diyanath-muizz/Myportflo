/* =========================================================
   CLIfolio — script.js
   Typing animations, scroll effects, nav behavior, form UX
   ========================================================= */

'use strict';

/* ─── ASCII Art ────────────────────────────────────────── */
const ASCII = `
██████╗ ██╗██╗   ██╗ █████╗ ███╗   ██╗ █████╗ ████████╗██╗  ██╗
██╔══██╗██║╚██╗ ██╔╝██╔══██╗████╗  ██║██╔══██╗╚══██╔══╝██║  ██║
██║  ██║██║ ╚████╔╝ ███████║██╔██╗ ██║███████║   ██║   ███████║
██║  ██║██║  ╚██╔╝  ██╔══██║██║╚██╗██║██╔══██║   ██║   ██╔══██║
██████╔╝██║   ██║   ██║  ██║██║ ╚████║██║  ██║   ██║   ██║  ██║
╚═════╝ ╚═╝   ╚═╝   ╚═╝  ╚═╝╚═╝  ╚═══╝╚═╝  ╚═╝   ╚═╝   ╚═╝  ╚═╝
                                                  Web Designer · 2026`;

/* ─── Typing Engine ─────────────────────────────────────── */
class Typer {
  constructor(el, text, speed = 45, cb = null) {
    this.el = el;
    this.text = text;
    this.speed = speed;
    this.cb = cb;
    this.i = 0;
  }
  start() {
    if (!this.el) return;
    this._tick();
  }
  _tick() {
    if (this.i < this.text.length) {
      this.el.textContent += this.text[this.i++];
      setTimeout(() => this._tick(), this.speed + Math.random() * 20);
    } else if (this.cb) {
      this.cb();
    }
  }
}

/* ─── Hero Animation ────────────────────────────────────── */
function initHero() {
  // ASCII Art — instant render then glow
  const asciiEl = document.getElementById('asciiArt');
  if (asciiEl) asciiEl.textContent = ASCII;

  // Typing prompt line
  const cmdEl = document.getElementById('heroCmd');
  const cursor = document.getElementById('heroCursor');
  const subEl  = document.getElementById('heroSub');

  const prompt1 = 'welcome --user=visitor';
  const sub = '// Crafting pixel-perfect digital experiences since 2020.';

  setTimeout(() => {
    new Typer(cmdEl, prompt1, 40, () => {
      // hide cursor briefly on prompt, then start subline
      setTimeout(() => {
        if (cursor) cursor.style.display = 'none';
        new Typer(subEl, sub, 30);
      }, 400);
    }).start();
  }, 600);
}

/* ─── Cursor Glow ───────────────────────────────────────── */
function initCursorGlow() {
  const glow = document.getElementById('cursorGlow');
  if (!glow || window.matchMedia('(pointer: coarse)').matches) return;
  document.addEventListener('mousemove', (e) => {
    glow.style.left = e.clientX + 'px';
    glow.style.top  = e.clientY + 'px';
  });
}

/* ─── Navbar Scroll & Active Links ─────────────────────── */
function initNavbar() {
  const navbar  = document.getElementById('navbar');
  const links   = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  // Scroll: add .scrolled class
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
    highlightActiveLink();
  }, { passive: true });

  function highlightActiveLink() {
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 90;
      if (window.scrollY >= top) current = sec.id;
    });
    links.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  }

  // Smooth close on click (mobile)
  links.forEach(a => a.addEventListener('click', () => {
    if (navLinks.classList.contains('mobile-open')) toggleMobile(false);
  }));

  // Hamburger
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  function toggleMobile(force) {
    const open = force !== undefined ? force : !navLinks.classList.contains('mobile-open');
    navLinks.classList.toggle('mobile-open', open);
    hamburger.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', String(open));
  }

  hamburger.addEventListener('click', () => toggleMobile());
}

/* ─── Scroll Reveal ─────────────────────────────────────── */
function initScrollReveal() {
  const targets = document.querySelectorAll(
    '.terminal-window, .featured-project, .project-card, .blog-card, .timeline-item, .contact-grid > *'
  );

  targets.forEach(el => el.classList.add('fade-in'));

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  targets.forEach(el => io.observe(el));
}

/* ─── Terminal Typeout in About ─────────────────────────── */
function initAboutTerminal() {
  const output = document.getElementById('aboutOutput');
  if (!output) return;

  const ioObs = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      output.style.opacity = '1';
      ioObs.disconnect();
    }
  }, { threshold: 0.2 });

  output.style.opacity = '0';
  output.style.transition = 'opacity 0.6s ease';
  ioObs.observe(output);
}

/* ─── Contact Form ───────────────────────────────────────── */
function initContactForm() {
  const form   = document.getElementById('contactForm');
  const btn    = document.getElementById('sendBtn');
  const status = document.getElementById('formStatus');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name  = form.name.value.trim();
    const email = form.email.value.trim();
    const msg   = form.message.value.trim();

    if (!name || !email || !msg) {
      showStatus('✗ Error: All fields are required.', 'red');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showStatus('✗ Error: Invalid email format.', 'red');
      return;
    }

    // Simulate send
    btn.textContent = './sending...';
    btn.disabled    = true;

    setTimeout(() => {
      showStatus('✓ Message sent! I will get back to you soon.', 'green');
      form.reset();
      btn.textContent = './send-message';
      btn.disabled    = false;
    }, 1600);
  });

  function showStatus(text, color) {
    if (!status) return;
    status.textContent = text;
    status.style.color = color === 'green' ? 'var(--green)' : 'var(--red)';
  }
}

/* ─── Stats Counter Animation ────────────────────────────── */
function animateCounter(el, target, duration = 1200) {
  const start = performance.now();
  const isFloat = target % 1 !== 0;
  const step = (ts) => {
    const p = Math.min((ts - start) / duration, 1);
    const ease = 1 - Math.pow(1 - p, 3);
    const val = isFloat ? (target * ease).toFixed(1) : Math.round(target * ease);
    el.textContent = val;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ─── Interactive Hover on project cards ─────────────────── */
function initCardTilt() {
  const cards = document.querySelectorAll('.project-card, .blog-card');
  if (window.matchMedia('(pointer: coarse)').matches) return;

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = `translateY(-3px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg)`;
      card.style.transition = 'transform 0.1s';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'all 0.25s cubic-bezier(0.4,0,0.2,1)';
    });
  });
}

/* ─── Glitch effect on hero name hover ───────────────────── */
function initGlitch() {
  const name = document.querySelector('.hero-name');
  if (!name) return;

  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*';
  let interval = null;
  let origText = 'DIYANATH K';

  name.addEventListener('mouseenter', () => {
    let iter = 0;
    clearInterval(interval);
    interval = setInterval(() => {
      const nameSpan = name.childNodes[name.childNodes.length - 1];
      if (!nameSpan) return;
      const scrambled = origText.split('').map((ch, idx) => {
        if (ch === ' ') return ' ';
        if (idx < iter) return origText[idx];
        return chars[Math.floor(Math.random() * chars.length)];
      }).join('');
      nameSpan.textContent = ' ' + scrambled;
      if (iter >= origText.length) {
        clearInterval(interval);
        nameSpan.textContent = ' ' + origText;
      }
      iter += 0.5;
    }, 50);
  });
}

/* ─── Boot ───────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initHero();
  initCursorGlow();
  initNavbar();
  initScrollReveal();
  initAboutTerminal();
  initContactForm();
  initCardTilt();
  initGlitch();
});
