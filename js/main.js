/* ═══════════════════════════════════════
   簪花人物图 · 交互脚本
   Figures with Hair Flowers · Interactions
   ═══════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ─── Loader ───
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('hidden'), 400);
  });
  // Fallback: hide loader after 3s even if load event is slow
  setTimeout(() => loader.classList.add('hidden'), 3000);

  // ─── Scroll Reveal (Intersection Observer) ───
  const revealEls = document.querySelectorAll('[data-reveal]');

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
  );

  revealEls.forEach((el) => revealObserver.observe(el));

  // ─── Navbar scroll effect ───
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // ─── Mobile nav toggle ───
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (navToggle) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });

    // Close nav on link click (mobile)
    document.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
      });
    });
  }

  // ─── Hero Particles ───
  const particlesContainer = document.getElementById('hero-particles');
  if (particlesContainer) {
    const particleCount = Math.min(30, Math.floor(window.innerWidth / 40));
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.top = Math.random() * 100 + '%';
      particle.style.width = particle.style.height = (2 + Math.random() * 4) + 'px';
      particle.style.animationDelay = Math.random() * 6 + 's';
      particle.style.animationDuration = (4 + Math.random() * 6) + 's';
      particlesContainer.appendChild(particle);
    }
  }

  // ─── Gallery Filter ───
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryCards = document.querySelectorAll('.gallery-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      // Update active button
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      galleryCards.forEach((card) => {
        if (filter === 'all' || card.dataset.era === filter) {
          card.classList.remove('hidden');
          // Re-trigger reveal animation
          card.classList.remove('revealed');
          // Force reflow, then re-observe
          void card.offsetWidth;

          // Quick reveal for visible cards
          const rect = card.getBoundingClientRect();
          const isVisible = rect.top < window.innerHeight + 100 && rect.bottom > -100;
          if (isVisible) {
            setTimeout(() => card.classList.add('revealed'), 50);
          } else {
            revealObserver.observe(card);
          }
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // ─── Lightbox ───
  const lightbox = document.getElementById('lightbox');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxDesc = document.getElementById('lightbox-desc');
  const lightboxDynasty = document.getElementById('lightbox-dynasty');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxPlaceholder = document.getElementById('lightbox-placeholder');
  const lightboxClose = document.querySelector('.lightbox-close');

  // Open lightbox
  document.querySelectorAll('.card-expand').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const title = btn.dataset.title;
      const desc = btn.dataset.desc;
      const dynasty = btn.dataset.dynasty;
      const imgSrc = btn.dataset.img;

      lightboxTitle.textContent = title;
      lightboxDesc.textContent = desc;
      lightboxDynasty.textContent = dynasty;

      // Show image
      if (imgSrc && lightboxImg) {
        lightboxImg.src = imgSrc;
        lightboxImg.alt = title;
        lightboxImg.style.display = 'block';
        if (lightboxPlaceholder) lightboxPlaceholder.style.display = 'none';
      }

      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  // Close lightbox
  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  lightboxClose.addEventListener('click', closeLightbox);

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  // ─── Smooth anchor scroll (fallback for older browsers) ───
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const offset = parseInt(getComputedStyle(document.documentElement).scrollPaddingTop) || 72;
        const targetPos = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: targetPos, behavior: 'smooth' });
      }
    });
  });

  // ─── Timeline era hover parallax ───
  document.querySelectorAll('.era-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / centerY * -3;
      const rotateY = (x - centerX) / centerX * 3;
      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateX(4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) translateX(4px)';
    });
  });

  // ─── Parallax hero mouse tracking ───
  const hero = document.getElementById('hero');
  if (hero) {
    hero.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      const bg = hero.querySelector('.hero-bg');
      if (bg) {
        bg.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px) scale(1.05)`;
      }
    });
  }

  // ─── Window resize: re-filter gallery ───
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      // Re-check visible cards
      galleryCards.forEach((card) => {
        if (!card.classList.contains('hidden') && !card.classList.contains('revealed')) {
          const rect = card.getBoundingClientRect();
          const isVisible = rect.top < window.innerHeight + 100 && rect.bottom > -100;
          if (isVisible) {
            card.classList.add('revealed');
          } else {
            revealObserver.observe(card);
          }
        }
      });
    }, 200);
  });

  // ─── Initial reveal for visible elements on load ───
  setTimeout(() => {
    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      const isVisible = rect.top < window.innerHeight + 100 && rect.bottom > -100;
      if (isVisible) {
        el.classList.add('revealed');
        revealObserver.unobserve(el);
      }
    });
  }, 600);

  // ─── Keyboard navigation for gallery ───
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;

    // Left/Right arrows to navigate through visible cards
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      const visibleCards = [...document.querySelectorAll('.gallery-card:not(.hidden)')];
      if (visibleCards.length === 0) return;

      // Find current index based on lightbox title
      const currentTitle = lightboxTitle.textContent;
      const currentIndex = visibleCards.findIndex((card) => {
        const btn = card.querySelector('.card-expand');
        return btn && btn.dataset.title === currentTitle;
      });

      let nextIndex;
      if (e.key === 'ArrowRight') {
        nextIndex = (currentIndex + 1) % visibleCards.length;
      } else {
        nextIndex = (currentIndex - 1 + visibleCards.length) % visibleCards.length;
      }

      const nextCard = visibleCards[nextIndex];
      const nextBtn = nextCard.querySelector('.card-expand');
      if (nextBtn) {
        // Scroll card into view
        nextCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        // Trigger click on the expand button
        nextBtn.click();
      }
    }
  });

  // ─── Console Easter Egg ───
  console.log(
    '%c🌸 簪花人物图 %c Figures with Hair Flowers ',
    'background:#c9a84c;color:#0a0a0f;font-size:16px;font-weight:bold;padding:8px 12px;border-radius:4px 0 0 4px;font-family:serif;',
    'background:#1a1a2e;color:#e8e0d0;font-size:16px;padding:8px 12px;border-radius:0 4px 4px 0;font-family:sans-serif;'
  );
  console.log('%c跨越千年的发间之美', 'color:#c9a84c;font-size:14px;font-family:serif;');
});
