/**
 * Excursions Marrakech Everyday — compact activity video slider
 * Short, muted SD clips from Pexels showing real excursion places & activities.
 * Only the active clip is loaded, and playback pauses off-screen / on reduced motion.
 */
(function () {
  'use strict';

  const root = document.getElementById('activityReel');
  if (!root) return;

  const IMG = 'https://images.pexels.com/photos/';
  const VID = 'https://videos.pexels.com/video-files/';
  const UNSPLASH_ABH = 'https://images.unsplash.com/photo-1527338611623-4e242563220a?auto=format&fit=crop&w=900&q=80';

  const SLIDES = [
    {
      badge: { en: 'Ourika Valley', fr: 'Vallée de l’Ourika', ar: 'وادي أوريكا' },
      thumb: { en: 'Ourika', fr: 'Ourika', ar: 'أوريكا' },
      kicker: { en: 'Atlas Mountains & Berber villages', fr: 'Montagnes de l’Atlas et villages berbères', ar: 'جبال الأطلس والقرى الأمازيغية' },
      title: { en: 'Ourika Valley & Atlas Mountains', fr: 'Vallée de l’Ourika & montagnes de l’Atlas', ar: 'وادي أوريكا وجبال الأطلس' },
      desc: {
        en: 'Walk through green valleys, rivers and traditional Berber villages just an hour from Marrakech.',
        fr: 'Balade dans des vallées verdoyantes, au bord des rivières et dans des villages berbères à une heure de Marrakech.',
        ar: 'تجول في الوديان الخضراء والأنهار والقرى الأمازيغية التقليدية على بُعد ساعة من مراكش.'
      },
      price: '€15',
      href: 'ourika-valley.html',
      poster: IMG + '35449656/pexels-photo-35449656.jpeg?auto=compress&cs=tinysrgb&w=900',
      video: VID + '17639745/17639745-sd_640_360_25fps.mp4'
    },
    {
      badge: { en: 'Ouzoud Falls', fr: 'Cascades d’Ouzoud', ar: 'شلالات أوزود' },
      thumb: { en: 'Ouzoud', fr: 'Ouzoud', ar: 'أوزود' },
      kicker: { en: 'Waterfalls & river boats', fr: 'Cascades et barques', ar: 'الشلالات والقوارب' },
      title: { en: 'Ouzoud Waterfalls', fr: 'Cascades d’Ouzoud', ar: 'شلالات أوزود' },
      desc: {
        en: 'Watch the 110-metre cascades plunge into a natural pool, then hop on a traditional boat below the falls.',
        fr: 'Admirez les cascades de 110 mètres se jeter dans une piscine naturelle, puis montez à bord d’une barque traditionnelle.',
        ar: 'شاهد الشلالات التي يبلغ ارتفاعها 110 أمتار تصب في بركة طبيعية، ثم استقل قارباً تقليدياً عند الأسفل.'
      },
      price: '€20',
      href: 'ouzoud-waterfalls.html',
      poster: IMG + '35669894/pexels-photo-35669894.jpeg?auto=compress&cs=tinysrgb&w=900',
      video: VID + '35752114/15155789_360_640_60fps.mp4',
      portrait: true
    },
    {
      badge: { en: 'Agafay Desert', fr: 'Désert d’Agafay', ar: 'صحراء أغافاي' },
      thumb: { en: 'Agafay', fr: 'Agafay', ar: 'أغافاي' },
      kicker: { en: 'Stone desert & sunset camp', fr: 'Désert de pierres et camp au coucher du soleil', ar: 'الصحراء الحجرية ومخيم الغروب' },
      title: { en: 'Agafay Desert', fr: 'Désert d’Agafay', ar: 'صحراء أغافاي' },
      desc: {
        en: 'Trade the city for rolling stone dunes, camel rides and a golden sunset with Atlas Mountain views.',
        fr: 'Échangez la ville contre des dunes de pierre, une balade à chameau et un coucher de soleil face à l’Atlas.',
        ar: 'استبدل المدينة بالكثبان الحجرية وركوب الجمال وغروب ذهبي بإطلالة على جبال الأطلس.'
      },
      price: '€20',
      href: 'agafay-desert.html',
      poster: IMG + '25447708/pexels-photo-25447708.jpeg?auto=compress&cs=tinysrgb&w=900',
      video: VID + '18980863/18980863-sd_640_360_30fps.mp4'
    },
    {
      badge: { en: 'Hot Air Balloon', fr: 'Montgolfière', ar: 'المنطاد' },
      thumb: { en: 'Balloon', fr: 'Montgolfière', ar: 'المنطاد' },
      kicker: { en: 'Fly over the Palmeraie & Atlas', fr: 'Au-dessus de la palmeraie et de l’Atlas', ar: 'فوق بستان النخيل والأطلس' },
      title: { en: 'Hot Air Balloon over Marrakech', fr: 'Montgolfière au-dessus de Marrakech', ar: 'رحلة منطاد فوق مراكش' },
      desc: {
        en: 'Drift above palm groves and the Red City at sunrise, with a Berber breakfast and flight certificate included.',
        fr: 'Planez au-dessus des palmiers et de la Ville Rouge au lever du soleil, avec petit-déjeuner berbère et certificat de vol.',
        ar: 'حلّق فوق بساتين النخيل والمدينة الحمراء عند الشروق مع فطور أمازيغي وشهادة طيران مشمولة.'
      },
      price: '€65',
      href: 'marrakech-hot-air-balloon.html',
      poster: IMG + '38540300/pexels-photo-38540300.jpeg?auto=compress&cs=tinysrgb&w=900',
      video: VID + '38732575/16455615_640_360_30fps.mp4'
    },
    {
      badge: { en: 'Essaouira', fr: 'Essaouira', ar: 'الصويرة' },
      thumb: { en: 'Essaouira', fr: 'Essaouira', ar: 'الصويرة' },
      kicker: { en: 'Atlantic coast & blue port', fr: 'Côte atlantique et port bleu', ar: 'الساحل الأطلسي والميناء الأزرق' },
      title: { en: 'Essaouira — The Windy City', fr: 'Essaouira, la ville des vents', ar: 'الصويرة مدينة الرياح' },
      desc: {
        en: 'Explore the fortified seaside medina, blue fishing boats and the fresh Atlantic breeze.',
        fr: 'Découvrez la médina fortifiée en bord de mer, les barques de pêche bleues et la brise atlantique.',
        ar: 'استكشف المدينة القديمة المحصنة على البحر والقوارب الزرقاء ونسيم المحيط الأطلسي.'
      },
      price: '€18',
      href: 'essaouira.html',
      poster: IMG + '31930613/pexels-photo-31930613.jpeg?auto=compress&cs=tinysrgb&w=900',
      video: VID + '41574194/17828764_640_360_30fps.mp4'
    },
    {
      badge: { en: 'Ait Ben Haddou', fr: 'Aït Ben Haddou', ar: 'آيت بن حدو' },
      thumb: { en: 'Ait Ben Haddou', fr: 'Aït Ben Haddou', ar: 'آيت بن حدو' },
      kicker: { en: 'UNESCO kasbah & mint tea', fr: 'Kasbah UNESCO et thé à la menthe', ar: 'قصبة اليونسكو وشاي النعناع' },
      title: { en: 'Ait Ben Haddou & Ouarzazate', fr: 'Aït Ben Haddou & Ouarzazate', ar: 'آيت بن حدو وورزازات' },
      desc: {
        en: 'Cross the High Atlas to a UNESCO earthen kasbah, and share mint tea with locals inside the village.',
        fr: 'Franchissez le Haut Atlas jusqu’à une kasbah en terre classée UNESCO et partagez un thé à la menthe avec les habitants.',
        ar: 'اعبر الأطلس العالي إلى قصر طيني مصنّف لدى اليونسكو وشارك شاي النعناع مع أهل القرية.'
      },
      price: '€25',
      href: 'ait-ben-haddou.html',
      poster: UNSPLASH_ABH,
      video: VID + '17892876/17892876-sd_640_360_24fps.mp4'
    },
    {
      badge: { en: 'Merzouga Sahara', fr: 'Sahara de Merzouga', ar: 'صحراء مرزوغة' },
      thumb: { en: 'Erg Chebbi', fr: 'Erg Chebbi', ar: 'عرق الشبي' },
      kicker: { en: 'Desert camp under the stars', fr: 'Campement sous les étoiles', ar: 'مخيم تحت النجوم' },
      title: { en: 'Merzouga Sahara Desert – 3 Days / 2 Nights', fr: 'Sahara de Merzouga – 3 jours / 2 nuits', ar: 'صحراء مرزوغة – 3 أيام / ليلتان' },
      desc: {
        en: 'Cross the High Atlas, Dades & Todra gorges to Erg Chebbi. Sunset camel ride, desert camp under the stars, and half board included.',
        fr: 'Traversez le Haut Atlas et les gorges du Dadès et du Todra jusqu\'à Erg Chebbi. Balade à chameau au coucher du soleil, campement sous les étoiles et demi-pension inclus.',
        ar: 'اعبر الأطلس العالي ومضيقي داديس وتودرا إلى عرق الشبي. رحلة جمل عند الغروب ومخيم تحت النجوم وإقامة بنصف إقامة مشمولة.'
      },
      price: '€95',
      href: 'merzouga-sahara-3-days.html',
      poster: IMG + '30099211/pexels-photo-30099211.jpeg?auto=compress&cs=tinysrgb&w=900',
      video: VID + '30099211/17274131_640_360_30fps.mp4'
    }
  ];

  const UI = {
    en: { explore: 'Explore excursion', play: 'Play video', pause: 'Pause video', prev: 'Previous video', next: 'Next video', from: 'From', person: '/ person', autoplay: 'Playing' },
    fr: { explore: 'Voir l’excursion', play: 'Lire la vidéo', pause: 'Mettre en pause', prev: 'Vidéo précédente', next: 'Vidéo suivante', from: 'À partir de', person: '/ personne', autoplay: 'Lecture' },
    ar: { explore: 'استكشف الرحلة', play: 'تشغيل الفيديو', pause: 'إيقاف مؤقت', prev: 'الفيديو السابق', next: 'الفيديو التالي', from: 'ابتداءً من', person: '/ للشخص', autoplay: 'قيد التشغيل' }
  };

  function lang() {
    return (window.I18N && typeof window.I18N.getLang === 'function') ? window.I18N.getLang() : 'en';
  }
  function tr(obj, l) {
    return (obj && (obj[l] || obj.en)) || '';
  }

  const stage = document.getElementById('reelStage');
  const video = document.getElementById('reelVideo');
  const badge = document.getElementById('reelBadge');
  const kicker = document.getElementById('reelKicker');
  const title = document.getElementById('reelTitle');
  const desc = document.getElementById('reelDesc');
  const priceFrom = document.getElementById('reelPriceFrom');
  const price = document.getElementById('reelPrice');
  const priceUnit = document.getElementById('reelPriceUnit');
  const link = document.getElementById('reelLink');
  const counter = document.getElementById('reelCounter');
  const thumbs = document.getElementById('reelThumbs');
  const prevBtn = document.getElementById('reelPrev');
  const nextBtn = document.getElementById('reelNext');
  const toggleBtn = document.getElementById('reelToggle');

  if (!stage || !video || !thumbs) return;

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let firstRender = true;
  let current = 0;
  let userPaused = reducedMotion;
  let inView = true;
  let timer = null;
  const AUTO_MS = 6500;

  // Build thumbnail strip
  SLIDES.forEach(function (slide, i) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'reel-thumb' + (i === 0 ? ' active' : '');
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', String(i === 0));
    btn.setAttribute('aria-label', tr(slide.title, lang()));

    const img = document.createElement('img');
    img.src = slide.poster;
    img.alt = '';
    img.loading = 'lazy';
    img.decoding = 'async';

    const label = document.createElement('span');
    label.className = 'reel-thumb-label';
    label.textContent = tr(slide.thumb, lang());

    btn.appendChild(img);
    btn.appendChild(label);
    btn.addEventListener('click', function () { show(i); restartTimer(); });
    thumbs.appendChild(btn);
  });

  function renderText() {
    const l = lang();
    const ui = UI[l] || UI.en;
    const slide = SLIDES[current];

    badge.textContent = tr(slide.badge, l);
    kicker.textContent = tr(slide.kicker, l);
    title.textContent = tr(slide.title, l);
    desc.textContent = tr(slide.desc, l);
    priceFrom.textContent = ui.from;
    price.textContent = slide.price;
    priceUnit.textContent = ui.person;
    link.textContent = ui.explore;
    link.setAttribute('href', slide.href);
    link.setAttribute('aria-label', ui.explore + ': ' + tr(slide.title, l));
    counter.textContent = (current + 1) + ' / ' + SLIDES.length;
    prevBtn.setAttribute('aria-label', ui.prev);
    nextBtn.setAttribute('aria-label', ui.next);
    syncPlayState();

    let activeThumb = null;
    thumbs.querySelectorAll('.reel-thumb').forEach(function (btn, i) {
      const on = i === current;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-selected', String(on));
      btn.setAttribute('aria-label', tr(SLIDES[i].title, l));
      btn.querySelector('.reel-thumb-label').textContent = tr(SLIDES[i].thumb, l);
      if (on) activeThumb = btn;
    });
    if (!firstRender && activeThumb && thumbs.scrollWidth > thumbs.clientWidth) {
      activeThumb.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
    }
    firstRender = false;
  }

  function syncPlayState() {
    const playing = !video.paused;
    stage.classList.toggle('is-playing', playing);
    const ui = UI[lang()] || UI.en;
    toggleBtn.textContent = playing ? '❚❚' : '▶';
    toggleBtn.setAttribute('aria-label', playing ? ui.pause : ui.play);
    toggleBtn.setAttribute('aria-pressed', String(!playing));
    toggleBtn.classList.toggle('is-paused', !playing);
  }

  function updatePlayback() {
    if (userPaused || !inView) {
      video.pause();
      return;
    }
    const p = video.play();
    if (p && typeof p.catch === 'function') {
      p.catch(function () {
        // Browser blocked autoplay: show an accurate Play control instead of a frozen "Pause" icon.
        userPaused = true;
        stopTimer();
        syncPlayState();
      });
    }
  }

  function show(i) {
    current = (i + SLIDES.length) % SLIDES.length;
    const slide = SLIDES[current];

    stage.classList.toggle('is-portrait', !!slide.portrait);
    stage.style.setProperty('--reel-poster', 'url("' + slide.poster + '")');
    video.poster = slide.poster;
    if (video.getAttribute('src') !== slide.video) {
      video.setAttribute('src', slide.video);
      video.load();
    }
    renderText();
    updatePlayback();
  }

  function stopTimer() {
    if (timer) { clearInterval(timer); timer = null; }
  }
  function restartTimer() {
    stopTimer();
    if (reducedMotion || userPaused) return;
    timer = setInterval(function () {
      if (!document.hidden && inView && !userPaused) show(current + 1);
    }, AUTO_MS);
  }

  video.addEventListener('play', syncPlayState);
  video.addEventListener('pause', syncPlayState);

  prevBtn.addEventListener('click', function () { show(current - 1); restartTimer(); });
  nextBtn.addEventListener('click', function () { show(current + 1); restartTimer(); });
  toggleBtn.addEventListener('click', function () {
    userPaused = !video.paused;
    updatePlayback();
    restartTimer();
    syncPlayState();
  });
  video.addEventListener('click', function () {
    userPaused = !video.paused;
    updatePlayback();
    restartTimer();
    syncPlayState();
  });

  // Keyboard navigation when focus is inside the slider
  root.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { show(current - 1); restartTimer(); }
    else if (e.key === 'ArrowRight') { show(current + 1); restartTimer(); }
  });

  // Touch swipe on the video stage
  let touchX = 0;
  stage.addEventListener('touchstart', function (e) {
    touchX = e.changedTouches[0].clientX;
  }, { passive: true });
  stage.addEventListener('touchend', function (e) {
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 45) {
      show(dx < 0 ? current + 1 : current - 1);
      restartTimer();
    }
  }, { passive: true });

  // Pause when off-screen or tab hidden to save bandwidth
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      inView = entries[0].isIntersecting;
      updatePlayback();
    }, { threshold: 0.15 }).observe(root);
  }
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) video.pause();
    else updatePlayback();
  });
  window.addEventListener('eme:languagechange', renderText);

  show(0);
  restartTimer();
})();