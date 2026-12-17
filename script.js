/**
 * Excursions Marrakech Everyday
 * Interactions: WhatsApp booking, nav, filters, reveal, FAQ, form
 */
(function () {
  'use strict';

  // ==========================================
  // CONFIG — change the number here if needed
  // ==========================================
  const WHATSAPP_NUMBER = '017460729'; // The WhatsApp number provided by the business
  const BUSINESS_NAME = 'Excursions Marrakech Everyday';

  // Build a WhatsApp-ready number. If it starts with 0, assume Morocco (+212) and drop the 0.
  // Adjust this if your number uses a different country code.
  function buildWaNumber(raw) {
    const digits = String(raw).replace(/\D/g, '');
    if (!digits) return '';
    if (digits.startsWith('0')) {
      // Morocco country code
      return '212' + digits.slice(1);
    }
    return digits;
  }

  const WA_NUMBER_INTL = buildWaNumber(WHATSAPP_NUMBER);

  // i18n helper for WhatsApp message pieces (falls back to English)
  const I18N_WA_FALLBACK = {
    generic: 'Hello! I would like to know more about your excursions from Marrakech.',
    custom: 'Hello! I am looking for a custom/private excursion from Marrakech. Can you help me plan something special?',
    reserveHead: 'Hello Excursions Marrakech Everyday! 👋\n\nI would like to reserve: ',
    reserveTail: '.\n\nPlease let me know the availability and details.\n\nName: \nDate: \nNumber of people: ',
    formHead: 'Hello Excursions Marrakech Everyday! 👋\n\nI would like to make a reservation.\n\n',
    lName: '👤 Name: ',
    lPhone: '📞 My phone: ',
    lExcursion: '🗺️ Excursion: ',
    lDate: '📅 Preferred date: ',
    lGuests: '👥 Number of people: ',
    lNotes: '📝 Notes: ',
    formTail: '\nPlease confirm availability and the total price. Thank you!'
  };

  function I18NW(key) {
    if (window.I18N && typeof window.I18N.wa === 'function') {
      return window.I18N.wa(key);
    }
    return I18N_WA_FALLBACK[key] || '';
  }

  function waUrl(message) {
    const fallback = I18NW('generic');
    const text = encodeURIComponent(message || fallback);
    return 'https://wa.me/' + WA_NUMBER_INTL + '?text=' + text;
  }

  function openWhatsApp(message) {
    window.open(waUrl(message), '_blank', 'noopener');
  }

  // ==========================================
  // Wire up all static WhatsApp links
  // ==========================================
  function setupWhatsAppLinks() {
    const genericMsg = I18NW('generic');

    const staticLinks = [
      'topbarWa',
      'navBookBtn',
      'heroWaBtn',
      'aboutWaBtn',
      'contactWaBtn',
      'floatingWa',
      'bannerWaBtn',
      'faqWaBtn',
      'footerWa',
      'footerWaText'
    ];

    staticLinks.forEach(function (id) {
      const el = document.getElementById(id);
      if (el) {
        el.setAttribute('href', waUrl(genericMsg));
        el.setAttribute('target', '_blank');
        el.setAttribute('rel', 'noopener');
      }
    });

    // Custom tour button
    const customBtn = document.getElementById('customTourBtn');
    if (customBtn) {
      customBtn.setAttribute('href', waUrl(I18NW('custom')));
      customBtn.setAttribute('target', '_blank');
      customBtn.setAttribute('rel', 'noopener');
    }

    // Update displayed phone numbers
    const displayNodes = document.querySelectorAll('[data-wa-display]');
    displayNodes.forEach(function (node) {
      node.textContent = WHATSAPP_NUMBER;
    });
    const topbarNum = document.getElementById('topbarNumber');
    if (topbarNum) topbarNum.textContent = WHATSAPP_NUMBER;

    // Phone tel link
    const telLink = document.getElementById('contactPhoneLink');
    if (telLink) {
      telLink.setAttribute('href', 'tel:' + WHATSAPP_NUMBER.replace(/\s/g, ''));
      telLink.textContent = WHATSAPP_NUMBER;
    }
  }

  // ==========================================
  // NAV: scroll shadow + mobile toggle
  // ==========================================
  function setupNav() {
    const nav = document.getElementById('nav');
    const toggle = document.getElementById('navToggle');
    const menu = document.getElementById('navMenu');

    function onScroll() {
      if (!nav) return;
      if (window.scrollY > 10) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (toggle && menu) {
      toggle.addEventListener('click', function () {
        const isOpen = menu.classList.toggle('open');
        toggle.classList.toggle('active', isOpen);
        toggle.setAttribute('aria-expanded', String(isOpen));
        document.body.classList.toggle('nav-open', isOpen);
      });

      // Close menu when a nav link is clicked
      menu.querySelectorAll('a[href^="#"]').forEach(function (link) {
        link.addEventListener('click', function () {
          menu.classList.remove('open');
          toggle.classList.remove('active');
          toggle.setAttribute('aria-expanded', 'false');
          document.body.classList.remove('nav-open');
        });
      });

      // Close on Escape
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && menu.classList.contains('open')) {
          menu.classList.remove('open');
          toggle.classList.remove('active');
          toggle.setAttribute('aria-expanded', 'false');
          document.body.classList.remove('nav-open');
          toggle.focus();
        }
      });

      // Reset on resize to desktop
      let resizeTimer;
      window.addEventListener('resize', function () {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(function () {
          if (window.innerWidth > 980) {
            menu.classList.remove('open');
            toggle.classList.remove('active');
            toggle.setAttribute('aria-expanded', 'false');
            document.body.classList.remove('nav-open');
          }
        }, 100);
      });
    }
  }

  // ==========================================
  // Smooth scroll for in-page anchors (fallback/enhancement)
  // ==========================================
  function setupSmoothScroll() {
    document.addEventListener('click', function (e) {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const id = link.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const nav = document.getElementById('nav');
      const offset = nav ? nav.offsetHeight + 20 : 20;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' });
      // update hash without jump
      history.pushState(null, '', id);
    });
  }

  // ==========================================
  // FILTERS (excursion categories)
  // ==========================================
  function setupFilters() {
    const buttons = document.querySelectorAll('.filter-btn[data-filter]');
    const cards = document.querySelectorAll('.excursion-card[data-category]');
    if (!buttons.length || !cards.length) return;

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const filter = btn.getAttribute('data-filter');

        buttons.forEach(function (b) { b.classList.remove('active'); b.setAttribute('aria-pressed', 'false'); });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');

        cards.forEach(function (card) {
          const cat = card.getAttribute('data-category');
          const match = filter === 'all' || cat === filter;
          card.classList.toggle('is-hidden', !match);
        });
      });
    });
  }

  // ==========================================
  // EXCURSION CARD -> WhatsApp reservation
  // ==========================================
  function setupExcursionButtons() {
    document.querySelectorAll('.js-reserve').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        const excursion = btn.getAttribute('data-excursion') || 'an excursion';
        const price = btn.getAttribute('data-price') || '';
        let msg = I18NW('reserveHead');
        msg += '*' + excursion + '*';
        if (price) msg += ' (' + price + ')';
        msg += I18NW('reserveTail');
        openWhatsApp(msg);
      });
    });
  }

  // ==========================================
  // BOOKING FORM -> WhatsApp
  // ==========================================
  function setupBookingForm() {
    const form = document.getElementById('bookingForm');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      const name = (document.getElementById('fName') || {}).value || '';
      const phone = (document.getElementById('fPhone') || {}).value || '';
      const excursion = (document.getElementById('fExcursion') || {}).value || '';
      const date = (document.getElementById('fDate') || {}).value || '';
      const guests = (document.getElementById('fGuests') || {}).value || '';
      const notes = (document.getElementById('fNotes') || {}).value || '';

      // Basic validation
      let valid = true;
      const required = form.querySelectorAll('[required]');
      required.forEach(function (field) {
        if (!field.value.trim()) {
          field.classList.add('field-error');
          valid = false;
        } else {
          field.classList.remove('field-error');
        }
      });
      if (!valid) {
        const first = form.querySelector('.field-error');
        if (first) first.focus();
        return;
      }

      let msg = I18NW('formHead');
      msg += I18NW('lName') + name.trim() + '\n';
      if (phone.trim()) msg += I18NW('lPhone') + phone.trim() + '\n';
      msg += I18NW('lExcursion') + excursion + '\n';
      msg += I18NW('lDate') + date + '\n';
      msg += I18NW('lGuests') + guests + '\n';
      if (notes.trim()) msg += I18NW('lNotes') + notes.trim() + '\n';
      msg += I18NW('formTail');

      openWhatsApp(msg);
    });

    // Clear error on input
    form.querySelectorAll('input, select, textarea').forEach(function (field) {
      field.addEventListener('input', function () { field.classList.remove('field-error'); });
      field.addEventListener('change', function () { field.classList.remove('field-error'); });
    });
  }

  // ==========================================
  // FAQ accordion
  // ==========================================
  function setupFaq() {
    const items = document.querySelectorAll('.faq-item');
    items.forEach(function (item) {
      const btn = item.querySelector('.faq-question');
      const answer = item.querySelector('.faq-answer');
      if (!btn || !answer) return;

      btn.addEventListener('click', function () {
        const isOpen = item.classList.contains('open');

        // close others
        items.forEach(function (other) {
          if (other !== item) {
            other.classList.remove('open');
            const b = other.querySelector('.faq-question');
            const a = other.querySelector('.faq-answer');
            if (b) b.setAttribute('aria-expanded', 'false');
            if (a) a.style.maxHeight = '0px';
          }
        });

        item.classList.toggle('open', !isOpen);
        btn.setAttribute('aria-expanded', String(!isOpen));
        answer.style.maxHeight = !isOpen ? (answer.scrollHeight + 'px') : '0px';
      });
    });
  }

  // ==========================================
  // Scroll reveal
  // ==========================================
  function setupReveal() {
    const elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    // If reduced motion, show everything
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      elements.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    if (!('IntersectionObserver' in window)) {
      elements.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    elements.forEach(function (el) { observer.observe(el); });
  }

  // ==========================================
  // Set min date for booking to today
  // ==========================================
  function setupDateMin() {
    const dateInput = document.getElementById('fDate');
    if (!dateInput) return;
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    dateInput.min = yyyy + '-' + mm + '-' + dd;
  }

  // ==========================================
  // Active nav link on scroll
  // ==========================================
  function setupActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const links = document.querySelectorAll('.nav-link[href^="#"]');
    if (!sections.length || !links.length) return;

    function onScroll() {
      const offset = (document.getElementById('nav') || { offsetHeight: 80 }).offsetHeight + 120;
      let current = '';
      sections.forEach(function (section) {
        const top = section.offsetTop - offset;
        const bottom = top + section.offsetHeight;
        if (window.scrollY >= top && window.scrollY < bottom) {
          current = section.getAttribute('id');
        }
      });
      links.forEach(function (link) {
        const href = link.getAttribute('href');
        link.classList.toggle('active', href === '#' + current);
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ==========================================
  // Floating WhatsApp label toggle
  // ==========================================
  function setupFloatingLabel() {
    const fab = document.getElementById('floatingWa');
    if (!fab) return;
    // show label after a bit
    setTimeout(function () { fab.classList.add('show-label'); }, 2200);
    setTimeout(function () { fab.classList.remove('show-label'); }, 7000);
  }

  // ==========================================
  // Init
  // ==========================================
  function init() {
    setupWhatsAppLinks();
    setupNav();
    setupSmoothScroll();
    setupFilters();
    setupExcursionButtons();
    setupBookingForm();
    setupFaq();
    setupReveal();
    setupDateMin();
    setupActiveNav();
    setupFloatingLabel();
  }

  // Refresh WhatsApp links when language changes (labels/messages)
  document.addEventListener('eme:languagechange', function () {
    setupWhatsAppLinks();
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();