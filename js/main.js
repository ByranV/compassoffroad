/* Compass Off Road Trailers — shared layout + behaviour (v2) */
(function () {
  'use strict';

  const ICONS = {
    facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8V6c0-.9.6-1 1-1h3V1h-4c-4 0-5 3-5 5v2H6v4h3v11h5V12h3.6l.4-4h-4z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9z"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zM12 0a12 12 0 0 0-10.3 18L0 24l6.2-1.6A12 12 0 1 0 12 0z"/></svg>'
  };
  window.ICONS = ICONS;

  const socialHTML = (cls = '') => `
    <div class="social ${cls}">
      <a href="${SITE.social.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${ICONS.facebook}</a>
      <a href="${SITE.social.youtube}" target="_blank" rel="noopener" aria-label="YouTube">${ICONS.youtube}</a>
      <a href="${SITE.social.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${ICONS.instagram}</a>
    </div>`;
  window.socialHTML = socialHTML;

  const trailerOptions = (placeholder) =>
    `<option value="" disabled selected>${placeholder}</option>` +
    TRAILERS.map(t => `<option value="${t.option}" data-id="${t.id}">${t.option}</option>`).join('');

  const chipChecks = (name, list) => `<div class="chip-check">${list.map(x =>
    `<label><input type="checkbox" name="${name}" value="${x}"><span>${x}</span></label>`).join('')}</div>`;

  const page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  const specLink = 'off-road-trailer-specification.html';
  const act = (p) => (page === p ? 'active' : '');
  const waLink = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent('Hi Compass Off Road, I have a question about your trailers.')}`;

  /* ---------- Header + side nav ---------- */
  const header = `
  <header class="site-header" id="siteHeader">
    <div class="container bar">
      <a href="index.html" class="logo" aria-label="Compass Off Road home"><img src="${UP}2022/08/Compass-Off-Road_logo_v2.png" alt="Compass Off Road Trailers" width="160" height="48"></a>
      <ul class="main-menu" aria-label="Main">
        <li><a href="index.html" class="${act('index.html')}">Home</a></li>
        <li class="has-sub">
          <a href="${specLink}" class="${act(specLink)}" aria-haspopup="true">Trailers<i class="material-icons">expand_more</i></a>
          <ul class="submenu">
            ${MENU_TRAILERS.map(t => `<li><a href="${specLink}#${t.id}">${t.name}<span>${t.sleepers} sleeper · ${t.price}</span></a></li>`).join('')}
          </ul>
        </li>
        <li><a href="${specLink}#specs">Specs</a></li>
        <li><a href="gallery.html" class="${act('gallery.html')}">Gallery</a></li>
        <li><a href="trips.html" class="${act('trips.html')}">Trips</a></li>
        <li><a href="index.html#contact">Contact</a></li>
      </ul>
      <div class="header-actions">
        <a class="header-call" href="${SITE.phoneHref}"><i class="material-icons">call</i>${SITE.phone}</a>
        <a href="#quoteModal" class="btn-c btn-amber btn-sm header-quote modal-trigger">Get a quote</a>
        <button class="menu-btn sidenav-trigger" data-target="mobileNav" aria-label="Open menu"><i class="material-icons">menu</i></button>
      </div>
    </div>
  </header>
  <ul class="sidenav" id="mobileNav">
    <li class="sn-head"><img src="${UP}2022/08/Compass-Off-Road_logo_v2.png" alt="Compass Off Road"><button class="sidenav-close" aria-label="Close menu"><i class="material-icons">close</i></button></li>
    <li><a href="index.html" class="sidenav-close"><i class="material-icons">home</i>Home</a></li>
    <li class="sn-label">Our trailers</li>
    <li><ul class="sn-trailers">${MENU_TRAILERS.map(t => `<li><a class="sidenav-close" href="${specLink}#${t.id}">${t.name}<small>${t.sleepers} sleeper · ${t.doors}</small></a></li>`).join('')}
      <li><a class="sidenav-close" href="${specLink}#specs">Compare<small>Build &amp; specs</small></a></li></ul></li>
    <li class="sn-label">Explore</li>
    <li><a href="gallery.html" class="sidenav-close"><i class="material-icons">photo_library</i>Gallery</a></li>
    <li><a href="trips.html" class="sidenav-close"><i class="material-icons">cabin</i>Trips</a></li>
    <li><a href="index.html#contact" class="sidenav-close"><i class="material-icons">place</i>Contact &amp; location</a></li>
    <li class="sn-cta">
      <a href="#quoteModal" class="btn-c btn-amber btn-block modal-trigger sidenav-close">Get a quote</a>
      <a href="${SITE.phoneHref}" class="btn-c btn-outline btn-block"><i class="material-icons">call</i>Call ${SITE.contacts[1].phone}</a>
    </li>
  </ul>`;

  /* ---------- Footer ---------- */
  const year = new Date().getFullYear();
  const footer = `
  <footer class="site-footer">
    <div class="container">
      <div class="grid">
        <div class="brand">
          <img src="${UP}2022/08/Compass-Off-Road_full_logo_v2.png" alt="Compass Off Road" width="96" height="96" loading="lazy">
          <p>Tried &amp; tested custom off road trailers, built to order in Rustenburg since 2008.</p>
          ${socialHTML()}
        </div>
        <div>
          <h6>Visit &amp; contact</h6>
          <p>${SITE.address}</p>
          <p><a href="mailto:${SITE.email}">${SITE.email}</a><br>
          ${SITE.contacts.map(c => `${c.name}: <a href="tel:${c.phone.replace(/\s/g, '')}">${c.phone}</a>`).join('<br>')}</p>
        </div>
        <div>
          <h6>Explore</h6>
          <div class="links" role="navigation" aria-label="Footer">
            <a href="index.html">Home</a>
            <a href="${specLink}">Trailers</a>
            <a href="${specLink}#specs">Specifications</a>
            <a href="${specLink}#renoster">Pricing</a>
            <a href="gallery.html">Gallery</a>
            <a href="trips.html">Trips</a>
            <a href="index.html#contact">Contact</a>
            <a href="#quoteModal" class="modal-trigger">Get a quote</a>
          </div>
        </div>
      </div>
      <div class="legal">
        <span>© ${year} Compass Off Road Trailers</span>
        <a href="#insuranceModal" class="modal-trigger">Terms &amp; conditions apply</a>
      </div>
    </div>
  </footer>`;

  /* ---------- Modals & floating UI ---------- */
  const modals = `
  <div id="quoteModal" class="modal" aria-labelledby="quoteTitle">
    <button class="modal-close modal-close-x" aria-label="Close"><i class="material-icons">close</i></button>
    <div class="modal-content">
      <h2 id="quoteTitle">Request a quote</h2>
      <p class="sub">Tell us what you need — we build every trailer to order.</p>
      <form class="form-c" id="quoteForm" data-subject="Quote request">
        <div class="field"><input class="browser-default" type="text" name="Name" placeholder="Name & surname" autocomplete="name" required aria-label="Name and surname"></div>
        <div class="row-2">
          <div class="field"><input class="browser-default" type="tel" name="Number" placeholder="Contact number" autocomplete="tel" inputmode="tel" required aria-label="Contact number"></div>
          <div class="field"><input class="browser-default" type="email" name="Email" placeholder="Email address" autocomplete="email" required aria-label="Email address"></div>
        </div>
        <div class="field"><select name="Trailer" class="browser-default" required aria-label="Choose trailer">${trailerOptions('Choose your trailer')}</select></div>
        <fieldset><legend>Interior extras</legend>${chipChecks('Interior extras', INTERIOR_EXTRAS)}</fieldset>
        <fieldset><legend>Exterior extras</legend>${chipChecks('Exterior extras', EXTERIOR_EXTRAS)}</fieldset>
        <div class="row-2">
          <div class="field"><select name="Financing" class="browser-default" aria-label="Request financing">
            <option value="" disabled selected>Financing?</option>
            <option>Yes, send me financing options &amp; info</option><option>No thanks</option></select></div>
          <div class="field"><select name="Insurance" class="browser-default" aria-label="Request insurance">
            <option value="" disabled selected>Insurance?</option>
            <option>Yes, add trailer insurance to my quote (2 years)</option><option>No thanks</option></select></div>
        </div>
        <div class="field"><textarea name="Notes" placeholder="Additional notes" aria-label="Additional notes"></textarea></div>
        <button type="submit" class="btn-c btn-amber btn-block">Send quote request<i class="material-icons">send</i></button>
      </form>
    </div>
  </div>

  <div id="insuranceModal" class="modal" aria-labelledby="insTitle">
    <button class="modal-close modal-close-x" aria-label="Close"><i class="material-icons">close</i></button>
    <div class="modal-content">
      <h2 id="insTitle">Insurance</h2>
      <a href="https://insureafrica.co.za/" target="_blank" rel="noopener"><img class="partner-logo" src="${UP}2021/11/Insure-Africa-Logo_s.png" alt="InsureAfrica"></a>
      <p><small>InsureAfrica Underwriting Managers (Pty) Ltd | A Licensed Financial Services Provider FSP 15059.</small></p>
      <h4>Insure your trailer</h4>
      <p>For an affordable once off payment, you can insure your trailer for two years against mechanical or electrical failure.</p>
      <p>Leisure under 12 yrs - 2 yrs Trailco, aluminium sides, woodrot, powerpack, refrigerator, gas unit, interior lighting, microwave, wheel bearings, strip and quote, oils and consumables.</p>
      <p><strong>Contact Jana directly: <a href="tel:0832727542">083 272 7542</a></strong></p>
      <p>Visit <a href="https://insureafrica.co.za/" target="_blank" rel="noopener">insureafrica.co.za</a> for more information.</p>
      <p><small>Terms &amp; Conditions Apply.</small></p>
    </div>
  </div>

  <div id="financeModal" class="modal" aria-labelledby="finTitle">
    <button class="modal-close modal-close-x" aria-label="Close"><i class="material-icons">close</i></button>
    <div class="modal-content">
      <h2 id="finTitle">Finance</h2>
      <img class="partner-logo" src="${UP}2021/02/FNI_Logo_n.jpg" alt="FNI Services">
      <h4>Finance your trailer</h4>
      <p>Compass Off-Road Trailers partnered up with FNI SERVICES to make your dream exploration a reality.</p>
      <p>Ask us for financing options when requesting a quote.</p>
    </div>
    <div class="modal-footer"><a href="#quoteModal" class="modal-close modal-trigger btn-c btn-amber">Request a quote</a></div>
  </div>

  <div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="Image viewer">
    <button class="lb-close" aria-label="Close"><i class="material-icons">close</i></button>
    <button class="lb-prev" aria-label="Previous"><i class="material-icons">chevron_left</i></button>
    <img src="" alt="">
    <button class="lb-next" aria-label="Next"><i class="material-icons">chevron_right</i></button>
    <div class="lb-count"></div>
  </div>

  <div class="action-bar" role="navigation" aria-label="Quick actions">
    <a href="${SITE.phoneHref}"><i class="material-icons">call</i>Call</a>
    <a href="${waLink}" class="wa" target="_blank" rel="noopener">${ICONS.whatsapp}WhatsApp</a>
    <a href="#quoteModal" class="quote modal-trigger"><i class="material-icons">request_quote</i>Get a quote</a>
  </div>
  <a class="whatsapp" id="whatsapp" href="${waLink}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${ICONS.whatsapp}</a>
  <a href="#" class="to-top" id="toTop" aria-label="Back to top"><i class="material-icons">keyboard_arrow_up</i></a>`;

  /* ---------- Inject ---------- */
  document.getElementById('site-header').outerHTML = header;
  document.getElementById('site-footer').outerHTML = footer + modals;

  const contactSlot = document.getElementById('contact-form-slot');
  if (contactSlot) {
    contactSlot.outerHTML = `
      <form class="form-c" id="contactForm" data-subject="Website enquiry">
        <div class="field"><input class="browser-default" type="text" name="Name" placeholder="Name & surname" autocomplete="name" required aria-label="Name and surname"></div>
        <div class="row-2">
          <div class="field"><input class="browser-default" type="email" name="Email" placeholder="Email address" autocomplete="email" required aria-label="Email address"></div>
          <div class="field"><input class="browser-default" type="tel" name="Number" placeholder="Phone number" autocomplete="tel" inputmode="tel" aria-label="Phone number"></div>
        </div>
        <div class="field"><select name="Trailer" class="browser-default" aria-label="Trailer of interest">${trailerOptions('Trailer of interest (optional)')}</select></div>
        <div class="field grow"><textarea name="Message" placeholder="How can we help?" required aria-label="Message"></textarea></div>
        <button type="submit" class="btn-c btn-veld btn-block">Send message<i class="material-icons">send</i></button>
      </form>`;
  }
  document.querySelectorAll('[data-social]').forEach(el => { el.outerHTML = socialHTML(el.dataset.social); });
  document.querySelectorAll('[data-map]').forEach(el => { el.src = SITE.mapEmbed; });

  /* ---------- YouTube videos ----------
     <div class="yt-videos" data-videos="id1,id2"> becomes a grid of click-to-play cards (thumbnail + play button).
     The real YouTube player only loads when tapped, so pages stay fast on mobile data.
     Landscape videos get 16:9 frames; YouTube Shorts (VIDEOS[id].short) get a separate grid of 9:16 frames. */
  const ytCard = (id) => {
    const v = (typeof VIDEOS !== 'undefined' && VIDEOS[id]) || { title: 'Compass Off Road video', short: false };
    // Shorts thumbnails are pillarboxed 4:3 images; object-fit: cover crops them to the vertical frame.
    // A missing size comes back as a 120x90 grey placeholder (not an error), so onload checks the size too.
    const thumb = `https://i.ytimg.com/vi/${id}/${v.short ? 'sddefault' : 'maxresdefault'}.jpg`;
    return `
      <div class="yt ${v.short ? 'is-short' : ''} reveal">
        <button type="button" class="yt-btn" data-yt="${id}" aria-label="Play video: ${v.title}">
          <img src="${thumb}" alt="" loading="lazy" data-fallback="https://i.ytimg.com/vi/${id}/hqdefault.jpg"
               onload="if(this.naturalWidth<=120&&this.dataset.fallback){this.src=this.dataset.fallback;this.dataset.fallback=''}"
               onerror="if(this.dataset.fallback){this.src=this.dataset.fallback;this.dataset.fallback=''}">
          <span class="yt-play" aria-hidden="true"><svg viewBox="0 0 68 48"><path d="M66.5 7.7a8.5 8.5 0 0 0-6-6C55.3.3 34 .3 34 .3s-21.3 0-26.5 1.4a8.5 8.5 0 0 0-6 6C.1 13 .1 24 .1 24s0 11 1.4 16.3a8.5 8.5 0 0 0 6 6C12.7 47.7 34 47.7 34 47.7s21.3 0 26.5-1.4a8.5 8.5 0 0 0 6-6C67.9 35 67.9 24 67.9 24s0-11-1.4-16.3z" fill="#e8a33d"/><path d="M45 24 27 14v20z" fill="#2b2118"/></svg></span>
          <span class="yt-title">${v.short ? '<span class="yt-tag">Short</span>' : ''}${v.title}</span>
        </button>
      </div>`;
  };
  document.querySelectorAll('.yt-videos').forEach(box => {
    const ids = box.dataset.videos.split(',').map(s => s.trim()).filter(Boolean);
    const isShort = (id) => typeof VIDEOS !== 'undefined' && VIDEOS[id] && VIDEOS[id].short;
    const wide = ids.filter(id => !isShort(id)), shorts = ids.filter(isShort);
    box.innerHTML =
      (wide.length ? `<div class="yt-grid n${wide.length}">${wide.map(ytCard).join('')}</div>` : '') +
      (shorts.length ? `<div class="yt-grid shorts">${shorts.map(ytCard).join('')}</div>` : '');
  });
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-yt]');
    if (!btn) return;
    const id = btn.dataset.yt;
    const f = document.createElement('iframe');
    // A referrer is required by YouTube's embed player (otherwise "Error 153"); playsinline keeps iPhones from forcing fullscreen.
    f.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1&modestbranding=1`;
    f.title = btn.getAttribute('aria-label').replace('Play video: ', '');
    f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    f.allowFullscreen = true;
    btn.replaceWith(f);
    f.focus();
  });

  /* ---------- Init ---------- */
  let inited = false;
  function init() {
    if (inited) return; inited = true;
    if (window.M) {
      M.Sidenav.init(document.querySelectorAll('.sidenav'), { edge: 'right' });
      M.Modal.init(document.querySelectorAll('.modal'), { opacity: .6 });
      M.Collapsible.init(document.querySelectorAll('.collapsible'), { accordion: false });
    }
    wireQuoteButtons();
    wireForms();
    wireScroll();
    wireCounters();
    wireReveal();
    wireLightbox();
    wireDeviceTweaks();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();

  /* Device-specific behaviour: touch dropdowns, rotation, data saving */
  function wireDeviceTweaks() {
    const touch = window.matchMedia('(hover: none), (pointer: coarse)').matches;

    // iPad (and touch laptops) can't hover: first tap on "Trailers" opens the dropdown, second tap follows the link.
    document.querySelectorAll('.main-menu .has-sub > a').forEach(a => {
      a.addEventListener('click', (e) => {
        if (!touch) return;
        const li = a.parentElement;
        if (!li.classList.contains('open')) { e.preventDefault(); li.classList.add('open'); }
      });
    });
    document.addEventListener('click', (e) => {
      document.querySelectorAll('.main-menu .has-sub.open').forEach(li => { if (!li.contains(e.target)) li.classList.remove('open'); });
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') document.querySelectorAll('.main-menu .has-sub.open').forEach(li => li.classList.remove('open'));
    });

    // Rotating an iPad to landscape shows the full menu, so close the side menu if it was open.
    const wide = window.matchMedia('(min-width: 1024px)');
    const onWide = () => {
      if (!wide.matches || !window.M) return;
      const sn = M.Sidenav.getInstance(document.getElementById('mobileNav'));
      if (sn && sn.isOpen) sn.close();
    };
    if (wide.addEventListener) wide.addEventListener('change', onWide); else if (wide.addListener) wide.addListener(onWide);

    wireHeroIntro();
    wireHeroFlag();
  }

  /* ---------- Waving flag (home hero, top right) ----------
     Slices .flag-cloth into vertical strips that each show their slice of the flag image.
     CSS animates every strip with a delay (--i) and an amplitude (--amp) that grows away from the pole. */
  function wireHeroFlag() {
    const flag = document.querySelector('.hero-flag');
    const cloth = flag && flag.querySelector('.flag-cloth');
    if (!cloth || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return; // static flag stays
    const N = window.innerWidth < 768 ? 18 : 30;
    let html = '';
    for (let i = 0; i < N; i++) {
      const amp = Math.pow(i / (N - 1), 0.85).toFixed(3); // the hoist edge (on the pole) barely moves
      html += `<span class="flag-strip" style="--i:${i};--amp:${amp};width:calc(var(--fw) / ${N} + 1px);background-position:calc(var(--fw) * ${(-i / N).toFixed(4)}) 0"></span>`;
    }
    cloth.innerHTML = html;
    cloth.classList.add('sliced');
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([e]) => flag.classList.toggle('paused', !e.isIntersecting)).observe(flag);
    }
  }

  /* ---------- Home hero intro ----------
     Plays once: CSS drops the trailer out of the sky onto the sand (.play, see style.css "Home hero intro");
     at touchdown this kicks up dust at the wheels; then .done leaves the landed scene static. */
  function wireHeroIntro() {
    const hero = document.querySelector('.hero.intro');
    if (!hero) return;
    const layers = [...hero.querySelectorAll('.hero-scene img')];
    const img = hero.querySelector('.hero-plate') || layers[0];   // used to map photo coordinates to the screen
    const canvas = hero.querySelector('.hero-dust');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const IMPACT_MS = 1300;   // touchdown = 61.9% of the 2.1s trailerFall animation
    const TOTAL_MS = 5200;    // when the dust and haze have settled
    const finish = () => { hero.classList.remove('play', 'pending'); hero.classList.add('done'); };

    if (reduce) { finish(); return; }

    let started = false;
    const start = () => {
      if (started) return; started = true;
      hero.classList.add('play');
      // Fire the dust exactly when the wheels touch the sand: follow the trailerFall animation's own clock
      // (the browser can start a CSS animation a few frames after .play is added). Timer fallback without Web Animations.
      const trailer = hero.querySelector('.hero-trailer');
      const t0 = performance.now();
      let fired = false;
      const fire = () => { if (fired) return; fired = true; dustBurst(); setTimeout(finish, TOTAL_MS - IMPACT_MS); };
      const watch = () => {
        const a = trailer && trailer.getAnimations && trailer.getAnimations().find(x => x.animationName === 'trailerFall');
        const t = a && a.currentTime != null ? a.currentTime : performance.now() - t0;
        if (t >= IMPACT_MS || performance.now() - t0 > IMPACT_MS + 1500) fire(); else requestAnimationFrame(watch);
      };
      requestAnimationFrame(watch);
      setTimeout(fire, IMPACT_MS + 2000); // safety net if frames are paused (e.g. background tab)
    };
    // Start once all three layers (background, shadow, trailer) are ready, so the trailer never drops onto a blank scene.
    const ready = (el) => (el.complete && el.naturalWidth) ? Promise.resolve()
      : new Promise((res, rej) => { el.addEventListener('load', res, { once: true }); el.addEventListener('error', rej, { once: true }); });
    Promise.all(layers.map(ready)).then(start, finish);   // a layer failed to load: just show the landed scene
    setTimeout(start, 2500);                              // slow connection: don't hold the opening state forever

    function dustBurst() {
      const ctx = canvas && canvas.getContext && canvas.getContext('2d');
      if (!ctx || document.hidden) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = hero.clientWidth, H = hero.clientHeight;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Map a point in the source photo (0..1) to the screen, honouring object-fit: cover + object-position.
      const IW = img.naturalWidth || 1920, IH = img.naturalHeight || 800;
      const pos = getComputedStyle(img).objectPosition.split(' ').map(v => parseFloat(v) / 100);
      const s = Math.max(W / IW, H / IH), dw = IW * s, dh = IH * s;
      const ox = (W - dw) * (isNaN(pos[0]) ? .5 : pos[0]), oy = (H - dh) * (isNaN(pos[1]) ? .5 : pos[1]);
      const at = (u, v) => [ox + u * dw, oy + v * dh];

      // Where the trailer touches the sand in the photo: main wheel, jockey wheel, under the body, awning pole feet.
      const sources = [[.57, .87, 1.0], [.36, .93, .55], [.46, .85, .7], [.66, .85, .6], [.76, .9, .35]];
      const unit = Math.max(.6, Math.min(1.6, dh / 800));      // particle size follows the photo's on-screen scale
      const count = W < 768 ? 90 : 170;

      // Soft sand-coloured puff sprite, drawn once
      const spr = document.createElement('canvas'); spr.width = spr.height = 64;
      const sg = spr.getContext('2d'), grad = sg.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, 'rgba(222,190,142,.9)'); grad.addColorStop(.45, 'rgba(210,174,124,.45)'); grad.addColorStop(1, 'rgba(200,165,115,0)');
      sg.fillStyle = grad; sg.fillRect(0, 0, 64, 64);

      const parts = [];
      const rnd = (a, b) => a + Math.random() * (b - a);
      for (let i = 0; i < count; i++) {
        // pick a source weighted by its strength
        let r = Math.random() * 3.2, src = sources[0];
        for (const sc of sources) { r -= sc[2]; if (r <= 0) { src = sc; break; } }
        const [x, y] = at(src[0] + rnd(-.03, .03), src[1] + rnd(-.015, .01));
        const dir = Math.random() < .5 ? -1 : 1;
        parts.push({
          x, y, delay: rnd(0, 380),                                 // emitted over ~0.4s after impact
          vx: dir * rnd(40, 340) * unit, vy: -rnd(60, 300) * unit,  // outward and up, billowing around the body
          r: rnd(18, 56) * unit, grow: rnd(.35, .8),
          life: rnd(2000, 3400), a: rnd(.5, .95)
        });
      }

      const t0 = performance.now();
      let last = t0;
      const frame = (now) => {
        const dt = Math.min(.05, (now - last) / 1000); last = now;
        const el = now - t0;
        ctx.clearRect(0, 0, W, H);
        let alive = 0;
        for (const p of parts) {
          const t = el - p.delay;
          if (t < 0) { alive++; continue; }
          if (t > p.life) continue;
          alive++;
          const k = t / p.life;
          p.vx *= Math.pow(.18, dt);  // air drag
          p.vy *= Math.pow(.25, dt);
          p.vy += 40 * unit * dt;     // dust drifts back down as it settles
          p.x += p.vx * dt; p.y += p.vy * dt;
          const rad = p.r * (1 + p.grow * k * 2.2);
          ctx.globalAlpha = p.a * Math.min(1, t / 120) * Math.pow(1 - k, 1.6);
          ctx.drawImage(spr, p.x - rad, p.y - rad, rad * 2, rad * 2);
        }
        ctx.globalAlpha = 1;
        if (alive && el < 4200) requestAnimationFrame(frame);
        else ctx.clearRect(0, 0, W, H);
      };
      requestAnimationFrame(frame);
    }
  }

  /* Quote buttons can preselect a trailer: <a data-quote="renoster"> */
  function wireQuoteButtons() {
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-quote]');
      if (!btn) return;
      e.preventDefault();
      const sel = document.querySelector('#quoteForm select[name="Trailer"]');
      const opt = sel && sel.querySelector(`option[data-id="${btn.dataset.quote}"]`);
      if (opt) sel.value = opt.value;
      M.Modal.getInstance(document.getElementById('quoteModal')).open();
    });
  }

  /* No server: compose an email in the visitor's mail app */
  function wireForms() {
    document.querySelectorAll('form.form-c').forEach(form => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const grouped = {};
        for (const [k, v] of new FormData(form).entries()) {
          if (v) (grouped[k] = grouped[k] || []).push(v);
        }
        const body = Object.entries(grouped).map(([k, v]) => `${k}: ${v.join(', ')}`).join('\n');
        const subject = `${form.dataset.subject} - ${grouped.Name ? grouped.Name[0] : ''}`;
        window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        if (window.M) M.toast({ html: 'Thanks! Your email app will open to send this.', displayLength: 5000 });
        form.reset();
        const modal = form.closest('.modal');
        if (modal) M.Modal.getInstance(modal).close();
      });
    });
  }

  function wireScroll() {
    const hdr = document.getElementById('siteHeader');
    const top = document.getElementById('toTop');
    const onScroll = () => {
      const y = window.scrollY;
      hdr.classList.toggle('scrolled', y > 10);
      top.classList.toggle('show', y > 800);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    top.addEventListener('click', (e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
    setTimeout(() => document.getElementById('whatsapp').classList.add('show'), 2500);
  }

  function wireCounters() {
    const counters = document.querySelectorAll('.counter');
    if (!counters.length) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        const c = en.target; io.unobserve(c);
        const target = +c.dataset.value || 7;
        const pct = +c.dataset.percent || 70;
        c.querySelector('.bar').style.strokeDashoffset = 289 - 289 * pct / 100;
        const num = c.querySelector('.num');
        let n = 0;
        const step = () => { n++; num.textContent = n; if (n < target) setTimeout(step, 1500 / target); };
        step();
      });
    }, { threshold: .4 });
    counters.forEach(c => io.observe(c));
  }

  function wireReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: .08, rootMargin: '0px 0px -40px 0px' });
    els.forEach(e => io.observe(e));
  }

  /* Lightbox: elements with data-lightbox="group" (+ data-src or href) open a viewer over their group */
  function wireLightbox() {
    const lb = document.getElementById('lightbox');
    const img = lb.querySelector('img');
    const count = lb.querySelector('.lb-count');
    let list = [], idx = 0, lastFocus = null;
    const show = () => { img.src = list[idx]; count.textContent = `${idx + 1} / ${list.length}`; };
    window.openLightbox = (srcs, start) => {
      lastFocus = document.activeElement;
      list = srcs; idx = start || 0; show();
      lb.classList.add('open'); document.body.style.overflow = 'hidden';
      lb.querySelector('.lb-close').focus();
    };
    const close = () => {
      lb.classList.remove('open'); document.body.style.overflow = ''; img.src = '';
      if (lastFocus) lastFocus.focus();
    };
    const move = (d) => { idx = (idx + d + list.length) % list.length; show(); };
    lb.querySelector('.lb-close').onclick = close;
    lb.querySelector('.lb-prev').onclick = (e) => { e.stopPropagation(); move(-1); };
    lb.querySelector('.lb-next').onclick = (e) => { e.stopPropagation(); move(1); };
    lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
    document.addEventListener('keydown', (e) => {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') move(-1);
      if (e.key === 'ArrowRight') move(1);
    });
    let sx = null;
    lb.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', (e) => {
      if (sx === null) return;
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 40) move(dx < 0 ? 1 : -1);
      sx = null;
    });
    document.addEventListener('click', (e) => {
      const el = e.target.closest('[data-lightbox]');
      if (!el) return;
      e.preventDefault();
      const group = [...document.querySelectorAll(`[data-lightbox="${el.dataset.lightbox}"]`)];
      openLightbox(group.map(g => g.dataset.src || g.getAttribute('href')), group.indexOf(el));
    });
  }

  /* Simple swipe helper used by page scripts */
  window.onSwipe = (el, fn) => {
    let sx = null;
    el.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
    el.addEventListener('touchend', (e) => {
      if (sx === null) return;
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 40) fn(dx < 0 ? 1 : -1);
      sx = null;
    });
  };
})();
