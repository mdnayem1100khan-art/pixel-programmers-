/* =============================================
   BEYOND GPA — Motion & Interaction System
   ============================================= */

(function () {
  'use strict';

  /* --- Navbar scroll behavior --- */
  const navbar = document.getElementById('navbar');
  let lastScrollY = 0;
  let ticking = false;

  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(function () {
        const currentScrollY = window.scrollY;

        if (currentScrollY > 80) {
          navbar.classList.add('scrolled');
        } else {
          navbar.classList.remove('scrolled');
        }

        if (currentScrollY > lastScrollY && currentScrollY > 400) {
          navbar.classList.add('hidden');
        } else {
          navbar.classList.remove('hidden');
        }

        lastScrollY = currentScrollY;
        ticking = false;
      });
      ticking = true;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  /* --- Mobile menu --- */
  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', function () {
      menuBtn.classList.toggle('active');
      mobileMenu.classList.toggle('open');
      document.body.style.overflow = mobileMenu.classList.contains('open')
        ? 'hidden'
        : '';
    });

    var mobileLinks = mobileMenu.querySelectorAll('.mobile-menu__link');
    mobileLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        menuBtn.classList.remove('active');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* --- Scroll reveal animations --- */
  var revealElements = document.querySelectorAll('.reveal-up, .reveal-line');

  var revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var delay = entry.target.dataset.delay || 0;
          setTimeout(function () {
            entry.target.classList.add('visible');
          }, delay);
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: '0px 0px -60px 0px',
    }
  );

  revealElements.forEach(function (el, index) {
    var parent = el.parentElement;
    var siblings = parent
      ? Array.from(parent.children).filter(function (child) {
          return (
            child.classList.contains('reveal-up') ||
            child.classList.contains('reveal-line')
          );
        })
      : [];
    var siblingIndex = siblings.indexOf(el);
    if (siblingIndex > 0) {
      el.dataset.delay = siblingIndex * 120;
    }
    revealObserver.observe(el);
  });

  /* --- Stagger problem cards --- */
  var problemCards = document.querySelectorAll('.problem-card');
  problemCards.forEach(function (card, i) {
    card.style.transitionDelay = i * 0.08 + 's';
  });

  /* --- Stagger bento cards --- */
  var bentoCards = document.querySelectorAll('.bento-card');
  bentoCards.forEach(function (card, i) {
    card.style.transitionDelay = i * 0.06 + 's';
  });

  /* --- Smooth scroll for anchor links --- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        var navHeight = parseInt(
          getComputedStyle(document.documentElement).getPropertyValue(
            '--nav-height'
          )
        );
        var offset = target.getBoundingClientRect().top + window.scrollY - navHeight;
        window.scrollTo({ top: offset, behavior: 'smooth' });
      }
    });
  });

  /* --- Parallax orbs on mouse move (desktop only) --- */
  if (window.matchMedia('(min-width: 769px)').matches) {
    var heroSection = document.querySelector('.hero');
    var orbs = document.querySelectorAll('.hero__orb');

    if (heroSection) {
      heroSection.addEventListener('mousemove', function (e) {
        var rect = heroSection.getBoundingClientRect();
        var x = (e.clientX - rect.left) / rect.width - 0.5;
        var y = (e.clientY - rect.top) / rect.height - 0.5;

        orbs.forEach(function (orb, i) {
          var factor = (i + 1) * 20;
          orb.style.transform =
            'translate(' + x * factor + 'px, ' + y * factor + 'px)';
        });
      });
    }
  }

  /* --- Vision section scroll-based morph --- */
  var visionSection = document.querySelector('.vision');
  if (visionSection) {
    var visionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            visionSection.classList.add('in-view');
          }
        });
      },
      { threshold: 0.3 }
    );
    visionObserver.observe(visionSection);
  }

  /* --- Hero content initial animation on load --- */
  window.addEventListener('load', function () {
    var heroReveals = document.querySelectorAll('.hero .reveal-up');
    heroReveals.forEach(function (el, i) {
      setTimeout(function () {
        el.classList.add('visible');
      }, 300 + i * 200);
    });
  });
})();
