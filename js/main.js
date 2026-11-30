/* Compass Off Road Trailers — shared layout + behaviour */
(function () {
  'use strict';

  const ICONS = {
    facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8V6c0-.9.6-1 1-1h3V1h-4c-4 0-5 3-5 5v2H6v4h3v11h5V12h3.6l.4-4h-4z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9z"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zM12 0a12 12 0 0 0-10.3 18L0 24l6.2-1.6A12 12 0 1 0 12 0z"/></svg>'
  };
  window.ICONS = ICONS;

  const socialHTML = (cls) => `
    <div class="social ${cls}">
      <a href="${SITE.social.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${ICONS.facebook}</a>
      <a href="${SITE.social.youtube}" target="_blank" rel="noopener" aria-label="YouTube">${ICONS.youtube}</a>
      <a href="${SITE.social.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${ICONS.instagram}</a>
    </div>`;
  window.socialHTML = socialHTML;

  const trailerOptions = (placeholder) =>
    `<option value="" disabled selected>${placeholder}</option>` +
    TRAILERS.map(t => `<option value="${t.option}" data-id="${t.id}">${t.option}</option>`).join('');

  const checks = (name, list) => list.map(x =>
    `<label><input type="checkbox" class="filled-in" name="${name}" value="${x}"><span>${x}</span></label>`).join('');

  /* ---------- Header ---------- */
  const page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  const isActive = (p) => page === p ? 'active' : '';
  const specLink = 'off-road-trailer-specification.html';

  const header = `
  <div class="top-bar hide-on-small-only">
    <div class="container">
      <a href="${SITE.phoneHref}"><i class="material-icons">phone</i>${SITE.phone}</a>
      <a href="mailto:${SITE.email}"><i class="material-icons">email</i>${SITE.email}</a>
      <a href="${SITE.social.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${ICONS.facebook}</a>
    </div>
  </div>
  <header class="site-header" id="siteHeader">
    <nav>
      <div class="container nav-wrapper">
        <a href="index.html" class="brand-logo"><img src="${UP}2022/08/Compass-Off-Road_logo_v2.png" alt="Compass Off Road Trailers"></a>
        <ul class="main-menu">
          <li><a class="dropdown-trigger ${isActive(specLink)}" href="${specLink}" data-target="trailersDrop">Trailers<i class="material-icons">arrow_drop_down</i></a></li>
          <li><a href="${specLink}#specs">Trailer Specs</a></li>
          <li><a href="gallery.html" class="${isActive('gallery.html')}">Gallery</a></li>
          <li><a href="index.html#contact">Contact us</a></li>
          <li><a href="trips.html" class="${isActive('trips.html')}">Trips</a></li>
          <li><a href="index.html#map">Location</a></li>
          <li><a href="#quoteModal" class="btn-quote modal-trigger">Request Quote</a></li>
        </ul>
        <a href="#" data-target="mobileNav" class="sidenav-trigger" aria-label="Open menu"><i class="material-icons">menu</i></a>
      </div>
    </nav>
    <ul id="trailersDrop" class="dropdown-content">
      ${MENU_TRAILERS.map(t => `<li><a href="${specLink}#${t.id}">${t.name.toUpperCase()} (${t.sleepers} Sleeper)</a></li>`).join('')}
    </ul>
  </header>
  <ul class="sidenav" id="mobileNav">
    <li class="sidenav-logo"><img src="${UP}2022/08/Compass-Off-Road_logo_v2.png" alt="Compass Off Road"></li>
    <li><a href="index.html"><i class="material-icons">home</i>Home</a></li>
    <li><a href="${specLink}"><i class="material-icons">rv_hookup</i>Trailers</a></li>
    ${MENU_TRAILERS.map(t => `<li><a class="sub sidenav-close" href="${specLink}#${t.id}">${t.name}</a></li>`).join('')}
    <li><a class="sidenav-close" href="${specLink}#specs"><i class="material-icons">build</i>Trailer Specs</a></li>
    <li><a href="gallery.html"><i class="material-icons">photo_library</i>Gallery</a></li>
    <li><a class="sidenav-close" href="index.html#contact"><i class="material-icons">mail</i>Contact us</a></li>
    <li><a href="trips.html"><i class="material-icons">landscape</i>Trips</a></li>
    <li><a class="sidenav-close" href="index.html#map"><i class="material-icons">place</i>Location</a></li>
    <li><div class="divider"></div></li>
    <li><a href="${SITE.phoneHref}"><i class="material-icons">phone</i>${SITE.phone}</a></li>
    <li><a href="#quoteModal" class="btn btn-compass btn-yellow btn-quote-side modal-trigger sidenav-close">Request Quote</a></li>
  </ul>`;

  /* ---------- Footer ---------- */
  const footer = `
  <footer class="site-footer">
    <div class="container grid">
      <div class="col">
        <h6>Address:</h6>
        <p>${SITE.address}</p>
        <h6>Contact:</h6>
        <p><a href="mailto:${SITE.email}">${SITE.email}</a><br>
          ${SITE.contacts.map(c => `${c.name}: <a href="tel:${c.phone.replace(/\s/g, '')}">${c.phone}</a>`).join('<br>')}</p>
        <p><a href="#insuranceModal" class="modal-trigger">Terms &amp; Conditions Apply</a></p>
      </div>
      <div class="col pages">
        <h6>Pages</h6>
        <a href="index.html">Home</a>
        <a href="${specLink}">Trailer Specifications</a>
        <a href="gallery.html">Gallery</a>
        <a href="${specLink}#renoster">Pricing</a>
        <a href="index.html#contact">Contact</a>
        <a href="#quoteModal" class="modal-trigger">Request Quote</a>
        <a href="index.html#map">Location</a>
      </div>
      <div class="brand">
        <img src="${UP}2022/08/Compass-Off-Road_full_logo_v2.png" alt="Compass Off Road">
        <div class="col">
          <p>Compass Off Road | Copyright, ${new Date().getFullYear()} ©</p>
          ${socialHTML('light')}
        </div>
      </div>
    </div>
  </footer>`;

  /* ---------- Modals ---------- */
  const insuranceBody = `
    <a href="https://insureafrica.co.za/" target="_blank" rel="noopener"><img class="partner-logo" src="${UP}2021/11/Insure-Africa-Logo_s.png" alt="InsureAfrica"></a>
    <p><small>InsureAfrica Underwriting Managers (Pty) Ltd | A Licensed Financial Services Provider FSP 15059.</small></p>
    <h4>Insure your trailer</h4>
    <p>For an affordable once off payment, you can insure your trailer for two years against mechanical or electrical failure.</p>
    <p>Leisure under 12 yrs - 2 yrs Trailco, aluminium sides, woodrot, powerpack, refrigerator, gas unit, interior lighting, microwave, wheel bearings, strip and quote, oils and consumables.</p>
    <p><strong>Contact Jana directly: <a href="tel:0832727542">083 272 7542</a></strong></p>
    <p>Visit <a href="https://insureafrica.co.za/" target="_blank" rel="noopener">insureafrica.co.za</a> for more information.</p>
    <p><small>Terms &amp; Conditions Apply.</small></p>`;

  const modals = `
  <div id="quoteModal" class="modal">
    <i class="material-icons modal-close modal-close-x">close</i>
    <div class="modal-content">
      <h2>Request a Quote</h2>
      <form class="flat-form" id="quoteForm" data-subject="Quote request">
        <div class="field"><input class="browser-default" type="text" name="Name" placeholder="Name & Surname" required aria-label="Name and surname"></div>
        <div class="row-2">
          <div class="field"><input class="browser-default" type="tel" name="Number" placeholder="Contact Number" required aria-label="Contact number"></div>
          <div class="field"><input class="browser-default" type="email" name="Email" placeholder="Email Address" required aria-label="Email address"></div>
        </div>
        <div class="field"><select name="Trailer" class="browser-default" required aria-label="Choose trailer">${trailerOptions('Choose Trailer')}</select></div>
        <fieldset><legend>Select Interior Extras</legend><div class="checks">${checks('Interior extras', INTERIOR_EXTRAS)}</div></fieldset>
        <fieldset><legend>Select Exterior Extras</legend><div class="checks">${checks('Exterior extras', EXTERIOR_EXTRAS)}</div></fieldset>
        <div class="row-2">
          <div class="field"><select name="Financing" class="browser-default" aria-label="Request financing">
            <option value="" disabled selected>Request Financing</option>
            <option>Yes, send me financing options &amp; Info</option><option>No thanks</option></select></div>
          <div class="field"><select name="Insurance" class="browser-default" aria-label="Request insurance">
            <option value="" disabled selected>Request Insurance</option>
            <option>Yes, add trailer insurance to my quote (2 years)</option><option>No thanks</option></select></div>
        </div>
        <div class="field"><textarea name="Notes" placeholder="Additional Notes" aria-label="Additional notes"></textarea></div>
        <div class="actions"><button type="submit" class="btn btn-compass">submit request</button></div>
      </form>
    </div>
  </div>

  <div id="insuranceModal" class="modal">
    <i class="material-icons modal-close modal-close-x">close</i>
    <div class="modal-content"><h2>Insurance</h2>${insuranceBody}</div>
    <div class="modal-footer"><a href="#!" class="modal-close btn btn-compass">close</a></div>
  </div>

  <div id="financeModal" class="modal">
    <i class="material-icons modal-close modal-close-x">close</i>
    <div class="modal-content">
      <h2>Finance</h2>
      <img class="partner-logo" src="${UP}2021/02/FNI_Logo_n.jpg" alt="FNI Services">
      <h4>Finance your trailer</h4>
      <p>Compass Off-Road Trailers partnered up with FNI SERVICES to make your dream exploration a reality.</p>
      <p>Ask us for financing options when requesting a quote.</p>
    </div>
    <div class="modal-footer"><a href="#quoteModal" class="modal-close modal-trigger btn btn-compass">request a quote</a></div>
  </div>

  <div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="Image viewer">
    <button class="lb-close" aria-label="Close"><i class="material-icons">close</i></button>
    <button class="lb-prev" aria-label="Previous"><i class="material-icons">chevron_left</i></button>
    <img src="" alt="">
    <button class="lb-next" aria-label="Next"><i class="material-icons">chevron_right</i></button>
    <div class="lb-count"></div>
  </div>

  <div class="whatsapp" id="whatsapp">
    <a class="wa-btn" href="https://wa.me/${SITE.whatsapp}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${ICONS.whatsapp}</a>
    <span class="wa-tip">Have a question?</span>
  </div>
  <a href="#" class="to-top" id="toTop" aria-label="Back to top"><i class="material-icons">keyboard_arrow_up</i></a>`;

  /* ---------- Inject ---------- */
  document.getElementById('site-header').outerHTML = header;
  document.getElementById('site-footer').outerHTML = footer + modals;

  /* Shared contact form markup for pages that include #contact-form-slot */
  const contactSlot = document.getElementById('contact-form-slot');
  if (contactSlot) {
    contactSlot.outerHTML = `
      <form class="flat-form" id="contactForm" data-subject="Website enquiry">
        <div class="field"><input class="browser-default" type="text" name="Name" placeholder="Name & Surname" required aria-label="Name and surname"></div>
        <div class="row-2">
          <div class="field"><input class="browser-default" type="email" name="Email" placeholder="Email Address" required aria-label="Email address"></div>
          <div class="field"><input class="browser-default" type="tel" name="Number" placeholder="Number" aria-label="Number"></div>
        </div>
        <div class="field"><select name="Trailer" class="browser-default" aria-label="Select trailer">${trailerOptions('Select Trailer')}</select></div>
        <div class="field"><textarea name="Message" placeholder="Message" required aria-label="Message"></textarea></div>
        <div class="actions"><button type="submit" class="btn btn-compass">submit</button></div>
      </form>`;
  }
  document.querySelectorAll('[data-social]').forEach(el => { el.outerHTML = socialHTML(el.dataset.social); });

  /* ---------- Materialize init ---------- */
  document.addEventListener('DOMContentLoaded', init);
  if (document.readyState !== 'loading') init();
  let inited = false;
  function init() {
    if (inited) return; inited = true;
    if (window.M) {
      M.Sidenav.init(document.querySelectorAll('.sidenav'), { edge: 'right' });
      M.Dropdown.init(document.querySelectorAll('.dropdown-trigger'), { coverTrigger: false, hover: true, constrainWidth: false });
      M.Modal.init(document.querySelectorAll('.modal'), { opacity: .6 });
      M.Collapsible.init(document.querySelectorAll('.collapsible'));
    }
    wireQuoteButtons();
    wireForms();
    wireScroll();
    wireCounters();
    wireReveal();
    wireLightbox();
  }

  /* Quote buttons may preselect a trailer: <a data-quote="renoster"> */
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

  /* Forms: there is no server here, so compose an email in the visitor's mail app */
  function wireForms() {
    document.querySelectorAll('form.flat-form').forEach(form => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const data = new FormData(form);
        const lines = [];
        const grouped = {};
        for (const [k, v] of data.entries()) {
          if (!v) continue;
          (grouped[k] = grouped[k] || []).push(v);
        }
        Object.entries(grouped).forEach(([k, v]) => lines.push(`${k}: ${v.join(', ')}`));
        const subject = `${form.dataset.subject} - ${grouped.Name ? grouped.Name[0] : ''}`;
        window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
        if (window.M) M.toast({ html: 'Thank you! Your email app will open to send your message.', displayLength: 5000 });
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
      hdr.classList.toggle('shrink', y > 60);
      top.classList.toggle('show', y > 600);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    top.addEventListener('click', (e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
    setTimeout(() => document.getElementById('whatsapp').classList.add('show'), 3000);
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
        c.querySelector('.bar').style.strokeDashoffset = 327 - 327 * pct / 100;
        const num = c.querySelector('.num');
        let n = 0;
        const step = () => { n++; num.textContent = n; if (n < target) setTimeout(step, 1800 / target); };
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
    }, { threshold: .12 });
    els.forEach(e => io.observe(e));
  }

  /* ---------- Lightbox ----------
     Any element with data-lightbox="group" and data-src opens a viewer over its group. */
  function wireLightbox() {
    const lb = document.getElementById('lightbox');
    const img = lb.querySelector('img');
    const count = lb.querySelector('.lb-count');
    let list = [], idx = 0;
    const show = () => { img.src = list[idx]; count.textContent = `${idx + 1} / ${list.length}`; };
    window.openLightbox = (srcs, start) => {
      list = srcs; idx = start || 0; show();
      lb.classList.add('open'); document.body.style.overflow = 'hidden';
    };
    const close = () => { lb.classList.remove('open'); document.body.style.overflow = ''; img.src = ''; };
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
})();
