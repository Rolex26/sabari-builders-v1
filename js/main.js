/* ============================================
   SABARI BUILDERS — Main JavaScript
   Handles: Navigation, Scroll Reveals, Form, 
   Smooth Scroll, Number Counter Animations
   ============================================ */

(function () {
  'use strict';

  // ========================
  // 1. NAVBAR SCROLL BEHAVIOR
  // ========================
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const navOverlay = document.getElementById('navOverlay');
  let lastScroll = 0;

  function handleNavScroll() {
    const currentScroll = window.scrollY;

    if (currentScroll > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll(); // Run on load

  // ========================
  // 2. MOBILE MENU TOGGLE
  // ========================
  function toggleMobileMenu() {
    const isOpen = navLinks.classList.contains('open');

    navLinks.classList.toggle('open');
    navToggle.classList.toggle('active');
    navOverlay.classList.toggle('active');
    navToggle.setAttribute('aria-expanded', !isOpen);

    // Prevent body scroll when menu is open
    document.body.style.overflow = isOpen ? '' : 'hidden';
  }

  function closeMobileMenu() {
    navLinks.classList.remove('open');
    navToggle.classList.remove('active');
    navOverlay.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (navToggle) {
    navToggle.addEventListener('click', toggleMobileMenu);
  }

  if (navOverlay) {
    navOverlay.addEventListener('click', closeMobileMenu);
  }

  // Close menu when a nav link is clicked
  document.querySelectorAll('.nav__link, .nav__cta').forEach(function (link) {
    link.addEventListener('click', closeMobileMenu);
  });

  // Close menu on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) {
      closeMobileMenu();
    }
  });

  // ========================
  // 3. SMOOTH SCROLL
  // ========================
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      var targetId = this.getAttribute('href');

      if (targetId === '#') return;

      var targetElement = document.querySelector(targetId);
      if (targetElement) {
        var offset = navbar.offsetHeight + 16;
        var targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - offset;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // ========================
  // 4. SCROLL REVEAL (Intersection Observer)
  // ========================
  var revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            // Once revealed, stop observing for performance
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    revealElements.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    // Fallback: show everything immediately
    revealElements.forEach(function (el) {
      el.classList.add('revealed');
    });
  }

  // ========================
  // 5. COUNTER ANIMATION (Hero Stats)
  // ========================
  var statsAnimated = false;

  function animateCounter(element, target, suffix) {
    suffix = suffix || '';
    var duration = 2000;
    var start = 0;
    var startTime = null;

    // Handle special cases
    if (isNaN(target)) {
      element.textContent = element.textContent; // Keep original text
      return;
    }

    function easeOutQuart(t) {
      return 1 - Math.pow(1 - t, 4);
    }

    function updateCounter(timestamp) {
      if (!startTime) startTime = timestamp;
      var elapsed = timestamp - startTime;
      var progress = Math.min(elapsed / duration, 1);
      var easedProgress = easeOutQuart(progress);
      var current = Math.floor(easedProgress * target);

      element.textContent = current + suffix;

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        element.textContent = target + suffix;
      }
    }

    requestAnimationFrame(updateCounter);
  }

  function startCounterAnimation() {
    if (statsAnimated) return;

    var stats = document.querySelectorAll('.hero__stat-number');
    stats.forEach(function (stat) {
      var text = stat.textContent.trim();

      if (text === '20+') {
        animateCounter(stat, 20, '+');
      } else if (text === '100%') {
        animateCounter(stat, 100, '%');
      }
      // Skip non-numeric stats like "₹/sqft"
    });

    statsAnimated = true;
  }

  // Trigger counter when hero stats are visible
  var heroStats = document.querySelector('.hero__stats');
  if (heroStats && 'IntersectionObserver' in window) {
    var statsObserver = new IntersectionObserver(
      function (entries) {
        if (entries[0].isIntersecting) {
          startCounterAnimation();
          statsObserver.unobserve(heroStats);
        }
      },
      { threshold: 0.5 }
    );
    statsObserver.observe(heroStats);
  }

  // ========================
  // 6. ACTIVE NAV LINK HIGHLIGHT
  // ========================
  var sections = document.querySelectorAll('section[id]');

  function highlightActiveNav() {
    var scrollPos = window.scrollY + navbar.offsetHeight + 100;

    sections.forEach(function (section) {
      var sectionTop = section.offsetTop;
      var sectionHeight = section.offsetHeight;
      var sectionId = section.getAttribute('id');

      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        document.querySelectorAll('.nav__link').forEach(function (link) {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + sectionId) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', highlightActiveNav, { passive: true });

  // ========================
  // 7. CONTACT FORM HANDLING
  // ========================
  var contactForm = document.getElementById('contactForm');
  var submitBtn = document.getElementById('submitBtn');
  var formStatus = document.getElementById('formStatus');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      // Basic validation
      var name = document.getElementById('name').value.trim();
      var phone = document.getElementById('phone').value.trim();

      if (!name || !phone) {
        showFormStatus('Please fill in your name and phone number.', 'error');
        return;
      }

      // Phone validation (Indian format)
      var phoneRegex = /^[\+]?[0-9\s\-]{10,15}$/;
      if (!phoneRegex.test(phone.replace(/\s/g, ''))) {
        showFormStatus('Please enter a valid phone number.', 'error');
        return;
      }

      // Show loading state
      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Sending... <span class="btn__arrow">⏳</span>';

      // Submit via fetch
      var formData = new FormData(contactForm);

      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      })
        .then(function (response) {
          return response.json();
        })
        .then(function (data) {
          if (data.success) {
            showFormStatus(
              '✅ Thank you! Your quote request has been sent. We\'ll get back to you within 24 hours.',
              'success'
            );
            contactForm.reset();
          } else {
            showFormStatus(
              '❌ Something went wrong. Please try calling us directly or send a WhatsApp message.',
              'error'
            );
          }
        })
        .catch(function () {
          showFormStatus(
            '❌ Network error. Please try calling us directly at the phone number above.',
            'error'
          );
        })
        .finally(function () {
          submitBtn.disabled = false;
          submitBtn.innerHTML = 'Send Quote Request <span class="btn__arrow">→</span>';
        });
    });
  }

  function showFormStatus(message, type) {
    if (!formStatus) return;
    formStatus.textContent = message;
    formStatus.className = 'form-status';
    formStatus.classList.add('form-status--' + type);

    // Auto-hide after 8 seconds
    setTimeout(function () {
      formStatus.className = 'form-status';
    }, 8000);
  }

  // ========================
  // 8. PARALLAX-LITE (Hero only)
  // ========================
  var heroBgImg = document.querySelector('.hero__bg-img');

  function handleParallax() {
    if (window.innerWidth < 768) return; // Skip on mobile for performance

    var scrolled = window.scrollY;
    if (scrolled < window.innerHeight && heroBgImg) {
      heroBgImg.style.transform = 'scale(1.05) translateY(' + scrolled * 0.15 + 'px)';
    }
  }

  window.addEventListener('scroll', handleParallax, { passive: true });

  // ========================
  // 9. YEAR IN FOOTER (Dynamic)
  // ========================
  var yearElements = document.querySelectorAll('.footer__copy');
  yearElements.forEach(function (el) {
    el.innerHTML = el.innerHTML.replace('© 2024', '© ' + new Date().getFullYear());
  });

})();
