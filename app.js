// ========================================
// ola amr portfolio - interactions & animations
// gsap scroll triggers, particle system,
// terminal typing, dark mode, filter tabs
// ========================================

(function () {
  'use strict';

  // -- config --
  const COLORS = ['#f2a7c9', '#b8a9e8', '#8ec8e8', '#7dd3b8', '#f5b888', '#c49dea', '#f0c75e'];
  const PARTICLE_COUNT = 40;

  // terminal lines that cycle through
  const TERMINAL_LINES = [
    '$ shipped shared memory metric to AWS prod',
    '$ training GNNs on EEG data at Shimojo Lab',
    '$ designed an 8-bit CPU in ABEL HDL',
    '$ built piezoelectric control for LIGO',
    '$ won 1st place, PRIMIS STEM Challenge',
    '$ wrote a full pixel RPG from scratch',
    '$ caltech ECE \'28',
  ];

  // -- page loader --
  function hideLoader() {
    const loader = document.getElementById('loader');
    setTimeout(() => {
      loader.classList.add('hidden');
      setTimeout(animateHeroEntrance, 300);
    }, 800);
  }

  // -- dark mode toggle --
  function setupThemeToggle() {
    const toggle = document.getElementById('themeToggle');
    const icon = document.getElementById('toggleIcon');
    const html = document.documentElement;

    const savedTheme = localStorage.getItem('portfolio-theme');
    if (savedTheme) {
      html.setAttribute('data-theme', savedTheme);
      icon.textContent = savedTheme === 'dark' ? '☀' : '☽';
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      html.setAttribute('data-theme', 'dark');
      icon.textContent = '☀';
    }

    toggle.addEventListener('click', () => {
      const current = html.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-theme', next);
      localStorage.setItem('portfolio-theme', next);
      icon.textContent = next === 'dark' ? '☀' : '☽';
    });
  }

  // -- scroll progress bar --
  function setupScrollProgress() {
    const bar = document.getElementById('scrollProgress');

    function updateProgress() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      bar.style.width = progress + '%';
    }

    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  }

  // -- navigation --
  function setupNavigation() {
    const nav = document.getElementById('nav');
    const mobileToggle = document.getElementById('mobileToggle');
    const mobileNav = document.getElementById('mobileNav');
    let prevScroll = 0;
    let navHidden = false;

    // hide/show nav on scroll direction
    window.addEventListener('scroll', () => {
      const currentScroll = window.scrollY;

      if (currentScroll > prevScroll && currentScroll > 100 && !navHidden) {
        nav.classList.add('hidden');
        navHidden = true;
      } else if (currentScroll < prevScroll && navHidden) {
        nav.classList.remove('hidden');
        navHidden = false;
      }

      prevScroll = currentScroll;
    }, { passive: true });

    // active nav link based on scroll position
    const sections = document.querySelectorAll('.section, .hero');
    const navLinks = document.querySelectorAll('[data-nav]');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === '#' + id);
          });
        }
      });
    }, { threshold: 0.3, rootMargin: '-20% 0px -60% 0px' });

    sections.forEach(section => observer.observe(section));

    // smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
          mobileNav.classList.remove('open');
          mobileToggle.classList.remove('open');
        }
      });
    });

    // mobile nav toggle
    mobileToggle.addEventListener('click', () => {
      mobileToggle.classList.toggle('open');
      mobileNav.classList.toggle('open');
    });
  }

  // -- hero entrance animation (GSAP) --
  function animateHeroEntrance() {
    if (typeof gsap === 'undefined') {
      // fallback: just make everything visible
      document.querySelectorAll('.hero-badge, .hero-name, .hero-subtitle, .terminal, .hero-cta').forEach(el => {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
      const heroRight = document.querySelector('.hero-right');
      if (heroRight) {
        heroRight.style.opacity = '1';
        heroRight.style.transform = 'none';
      }
      startTerminal();
      return;
    }

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.to('.hero-badge', { opacity: 1, y: 0, duration: 0.6 })
      .to('.hero-name', { opacity: 1, y: 0, duration: 0.7 }, '-=0.3')
      .to('.hero-subtitle', { opacity: 1, y: 0, duration: 0.5 }, '-=0.4')
      .to('.terminal', { opacity: 1, y: 0, duration: 0.6 }, '-=0.3')
      .to('.hero-cta', { opacity: 1, y: 0, duration: 0.5 }, '-=0.3')
      .to('.hero-right', { opacity: 1, y: 0, scale: 1, duration: 0.8 }, '-=0.6');

    tl.call(startTerminal, null, '-=0.2');
  }

  // -- terminal typing effect --
  let terminalLineIndex = 0;

  function startTerminal() {
    typeTerminalLine(TERMINAL_LINES[0]);
  }

  function typeTerminalLine(text) {
    const output = document.getElementById('terminalOutput');
    if (!output) return;

    output.textContent = '';
    let i = 0;

    function typeChar() {
      if (i < text.length) {
        output.textContent += text[i];
        i++;
        setTimeout(typeChar, 35 + Math.random() * 25);
      } else {
        setTimeout(() => {
          terminalLineIndex = (terminalLineIndex + 1) % TERMINAL_LINES.length;
          typeTerminalLine(TERMINAL_LINES[terminalLineIndex]);
        }, 2500);
      }
    }

    typeChar();
  }

  // -- GSAP scroll-triggered animations --
  function setupScrollAnimations() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
      // fallback: show everything
      document.querySelectorAll('.project-card, .timeline-item, .achievement-card').forEach(el => {
        el.classList.add('visible');
      });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    // section titles slide in from left
    gsap.utils.toArray('.section-title').forEach(title => {
      gsap.from(title, {
        scrollTrigger: {
          trigger: title,
          start: 'top 85%',
          toggleActions: 'play none none none'
        },
        opacity: 0,
        x: -30,
        duration: 0.6,
        ease: 'power2.out'
      });
    });

    // about paragraphs stagger in
    gsap.utils.toArray('.about-content p').forEach((p, i) => {
      gsap.from(p, {
        scrollTrigger: {
          trigger: p,
          start: 'top 88%',
          toggleActions: 'play none none none'
        },
        opacity: 0,
        y: 20,
        duration: 0.5,
        delay: i * 0.1,
        ease: 'power2.out'
      });
    });

    // timeline items stagger in
    const timelineItems = gsap.utils.toArray('.timeline-item');
    timelineItems.forEach((item, i) => {
      gsap.to(item, {
        scrollTrigger: {
          trigger: item,
          start: 'top 88%',
          toggleActions: 'play none none none'
        },
        opacity: 1,
        y: 0,
        duration: 0.5,
        delay: i * 0.08,
        ease: 'power2.out',
        onComplete: () => item.classList.add('visible')
      });
    });

    // project cards stagger in
    const projectCards = gsap.utils.toArray('.project-card');
    projectCards.forEach((card, i) => {
      gsap.to(card, {
        scrollTrigger: {
          trigger: card,
          start: 'top 88%',
          toggleActions: 'play none none none'
        },
        opacity: 1,
        y: 0,
        duration: 0.5,
        delay: i * 0.06,
        ease: 'power2.out',
        onComplete: () => card.classList.add('visible')
      });
    });

    // achievement cards stagger in
    const achCards = gsap.utils.toArray('.achievement-card');
    achCards.forEach((card, i) => {
      gsap.to(card, {
        scrollTrigger: {
          trigger: card,
          start: 'top 88%',
          toggleActions: 'play none none none'
        },
        opacity: 1,
        y: 0,
        duration: 0.5,
        delay: i * 0.08,
        ease: 'power2.out',
        onComplete: () => card.classList.add('visible')
      });
    });

    // contact cards
    gsap.utils.toArray('.contact-card').forEach((card, i) => {
      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: 'top 90%',
          toggleActions: 'play none none none'
        },
        opacity: 0,
        y: 20,
        scale: 0.95,
        duration: 0.5,
        delay: i * 0.1,
        ease: 'power2.out'
      });
    });

    // timeline line draw effect
    const timelineLine = document.querySelector('.timeline-line');
    if (timelineLine) {
      gsap.from(timelineLine, {
        scrollTrigger: {
          trigger: '.timeline',
          start: 'top 80%',
          end: 'bottom 20%',
          scrub: 1
        },
        scaleY: 0,
        transformOrigin: 'top center',
        ease: 'none'
      });
    }
  }

  // -- project filter tabs --
  function setupProjectFilters() {
    const buttons = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.project-card');

    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;

        cards.forEach(card => {
          if (filter === 'all' || card.dataset.category === filter) {
            card.classList.remove('hidden-filter');
            requestAnimationFrame(() => {
              card.classList.add('visible');
            });
          } else {
            card.classList.add('hidden-filter');
          }
        });
      });
    });
  }

  // -- particle system (background canvas) --
  function setupParticles() {
    const canvas = document.getElementById('bgCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animId;

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    function createParticle(randomY) {
      return {
        x: Math.random() * canvas.width,
        y: randomY ? Math.random() * canvas.height : canvas.height + 10,
        size: Math.random() * 3 + 1.5,
        speedY: -(Math.random() * 0.4 + 0.15),
        speedX: (Math.random() - 0.5) * 0.2,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        opacity: Math.random() * 0.4 + 0.1,
        life: 0,
        maxLife: Math.random() * 500 + 300
      };
    }

    function init() {
      particles = [];
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push(createParticle(true));
      }
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, i) => {
        p.x += p.speedX;
        p.y += p.speedY;
        p.life++;

        const fade = 1 - (p.life / p.maxLife);
        const alpha = p.opacity * Math.max(fade, 0);

        if (p.life >= p.maxLife || p.y < -20) {
          particles[i] = createParticle(false);
          return;
        }

        ctx.fillStyle = p.color;
        ctx.globalAlpha = alpha;
        // pixel-style square particles
        const s = Math.round(p.size);
        ctx.fillRect(Math.round(p.x), Math.round(p.y), s, s);
      });

      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(draw);
    }

    resize();
    init();
    draw();

    window.addEventListener('resize', () => {
      resize();
      init();
    });

    // pause when tab not visible for performance
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        cancelAnimationFrame(animId);
      } else {
        draw();
      }
    });

    // respect reduced motion preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      cancelAnimationFrame(animId);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  // -- card hover sparkle effect --
  function setupCardEffects() {
    const cards = document.querySelectorAll('.project-card, .achievement-card');

    cards.forEach(card => {
      card.addEventListener('mouseenter', () => {
        for (let i = 0; i < 3; i++) {
          setTimeout(() => createSparkle(card), i * 80);
        }
      });
    });
  }

  function createSparkle(parent) {
    const sparkle = document.createElement('div');
    const color = COLORS[Math.floor(Math.random() * COLORS.length)];

    Object.assign(sparkle.style, {
      position: 'absolute',
      width: '4px',
      height: '4px',
      background: color,
      pointerEvents: 'none',
      zIndex: '10',
      top: Math.random() * 100 + '%',
      left: Math.random() * 100 + '%',
      borderRadius: '1px',
      animation: 'sparkle-pop 0.5s ease-out forwards'
    });

    parent.style.position = 'relative';
    parent.style.overflow = 'hidden';
    parent.appendChild(sparkle);

    setTimeout(() => sparkle.remove(), 500);
  }

  // inject sparkle keyframes
  const style = document.createElement('style');
  style.textContent = `
    @keyframes sparkle-pop {
      0% { transform: scale(1.5); opacity: 1; }
      100% { transform: scale(0) translateY(-10px); opacity: 0; }
    }
  `;
  document.head.appendChild(style);

  // -- parallax on hero bg grid --
  function setupParallax() {
    const grid = document.querySelector('.hero-bg-grid');
    if (!grid) return;

    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      if (scrollY < window.innerHeight) {
        grid.style.transform = `translateY(${scrollY * 0.3}px)`;
      }
    }, { passive: true });
  }

  // -- initialize everything --
  function init() {
    setupThemeToggle();
    setupScrollProgress();
    setupNavigation();
    setupScrollAnimations();
    setupProjectFilters();
    setupParticles();
    setupCardEffects();
    setupParallax();
    hideLoader();
  }

  // wait for DOM
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
