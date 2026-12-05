/* ==========================================================================
   FR7 ENTERPRISE LLC | JavaScript
   Smooth scroll, header effects, and intersection observer
   ========================================================================== */

(function () {
    'use strict';

    // ---- Header scroll effect ----
    const header = document.getElementById('site-header');

    function handleScroll() {
        if (!header) return;
        if (window.scrollY > 40) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }

    if (header) {
        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
    }

    // ---- Mobile navigation toggle ----
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.getElementById('nav-links');

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', function () {
            var open = navLinks.classList.toggle('open');
            navToggle.classList.toggle('active');
            navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        });

        // Close nav when link is clicked
        navLinks.querySelectorAll('.nav-link').forEach(function (link) {
            link.addEventListener('click', function () {
                navLinks.classList.remove('open');
                navToggle.classList.remove('active');
                navToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // ---- Smooth scroll for anchor links ----
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            var targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            var target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                var headerOffset = 80;
                var elementPosition = target.getBoundingClientRect().top;
                var offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ---- Fade-in animations on scroll ----
    var fadeElements = document.querySelectorAll(
        '.section-header, .about-text, .about-visual, .service-card, .contact-card'
    );

    fadeElements.forEach(function (el) {
        el.classList.add('fade-in');
    });

    var observer = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12,
            rootMargin: '0px 0px -40px 0px'
        }
    );

    fadeElements.forEach(function (el) {
        observer.observe(el);
    });

    // ---- Active nav link highlighting ----
    var sections = document.querySelectorAll('section[id]');

    function highlightNav() {
        var scrollY = window.pageYOffset;

        sections.forEach(function (section) {
            var sectionTop = section.offsetTop - 120;
            var sectionBottom = sectionTop + section.offsetHeight;
            var sectionId = section.getAttribute('id');

            var link = document.querySelector('.nav-link[href="#' + sectionId + '"]');
            if (link) {
                if (scrollY >= sectionTop && scrollY < sectionBottom) {
                    link.classList.add('active');
                } else {
                    link.classList.remove('active');
                }
            }
        });
    }

    window.addEventListener('scroll', highlightNav, { passive: true });

})();
