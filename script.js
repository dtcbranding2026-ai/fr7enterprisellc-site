(function () {
    'use strict';

    var header = document.getElementById('site-header');
    var toggle = document.getElementById('nav-toggle');
    var links = document.getElementById('nav-links');
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function onScroll() {
        if (!header) return;
        header.classList.toggle('scrolled', window.scrollY > 8);
    }

    if (header) {
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    if (toggle && links) {
        toggle.addEventListener('click', function () {
            var open = links.classList.toggle('open');
            toggle.classList.toggle('active', open);
            if (header) header.classList.toggle('menu-open', open);
            toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
        links.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                links.classList.remove('open');
                toggle.classList.remove('active');
                if (header) header.classList.remove('menu-open');
                toggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            var id = this.getAttribute('href');
            if (!id || id === '#') return;
            var target = document.querySelector(id);
            if (!target) return;
            e.preventDefault();
            var top = target.getBoundingClientRect().top + window.pageYOffset - 84;
            window.scrollTo({ top: top, behavior: reduce ? 'auto' : 'smooth' });
        });
    });

    var nodes = document.querySelectorAll('[data-reveal]');
    if (!reduce && nodes.length && 'IntersectionObserver' in window) {
        nodes.forEach(function (node) { node.classList.add('reveal'); });
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in');
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
        nodes.forEach(function (node) { io.observe(node); });
    }

    var sections = document.querySelectorAll('section[id]');
    function highlight() {
        var y = window.pageYOffset;
        sections.forEach(function (section) {
            var top = section.offsetTop - 120;
            var id = section.getAttribute('id');
            var link = document.querySelector('.nav-links a[href="#' + id + '"]');
            if (!link) return;
            link.classList.toggle('active', y >= top && y < top + section.offsetHeight);
        });
    }
    window.addEventListener('scroll', highlight, { passive: true });
})();
