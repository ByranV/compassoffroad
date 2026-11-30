# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A static rebuild of compassoffroad.co.za (a South African off-road trailer maker) in plain HTML/CSS/JS on top of **Materialize CSS 1.0.0** (loaded from CDN). There is no build step, package manager, linter or test suite.

## Running it

Serve the folder over HTTP (YouTube embeds fail from `file://`):

```
npx serve .
```

Opening `index.html` directly works for everything except the embeds. There is no backend: the contact and quote forms build a `mailto:` link to info@compassoffroad.co.za (see `wireForms` in `js/main.js`).

## Architecture

**Most page content is rendered by JavaScript, not written in the HTML.** Every page has the same skeleton:

1. `<div id="site-header">` and `<div id="site-footer">` placeholders.
2. Materialize JS, then `js/data.js`, then an inline page script that renders data-driven sections, then `js/main.js`.

- **`js/data.js`** is the single content source. It holds contact details and social links (`SITE`), the five trailers (`TRAILERS`: price, specs, included accessories, photos, sleeper/door labels), quote-form extras, standard accessories, gallery/trip photo lists, sponsors and prizes. `MENU_TRAILERS` sets the menu order; `COVERS` (appended at the end) sets each home-page card photo and also derives `t.doors`. Prices and specs change here, not in the HTML.
- **`js/main.js`** is the shared layout and behaviour. On load it replaces the placeholders with the header, side menu, footer, three modals (`#quoteModal`, `#insuranceModal`, `#financeModal`), lightbox, mobile action bar and floating WhatsApp button. It fills `#contact-form-slot`, every `[data-social]` element and every `iframe[data-map]`, then initialises Materialize (Sidenav, Modal, Collapsible) on `DOMContentLoaded`.
- **Inline page scripts run before `main.js`.** Anything they create (trailer sections, cards, collapsibles, `.reveal` elements) is in the DOM before `main.js` initialises it. Code that needs helpers `main.js` defines later (`openLightbox`, `onSwipe`) must call them from click handlers or `DOMContentLoaded`, not immediately.

Shared hooks in `main.js`:
- `data-quote="<trailer id>"` on any link opens the quote modal with that trailer preselected.
- `data-lightbox="<group>"` plus `data-src`/`href` opens the full-screen viewer over every element in that group.
- `.modal-trigger` with `href="#<modalId>"` opens a modal (standard Materialize).
- `.reveal` fades the element in on scroll; `.counter[data-value][data-percent]` animates the setup-time ring.

## Styling

`css/style.css` is mobile-first, with design tokens in `:root`: veld green, khaki/sand/cream, koffie brown, campfire amber and rust. Fonts are Bebas Neue for headings and Inter for body text. Breakpoints: 600 (large phone), 768 (iPad portrait), 1024 (iPad landscape, where the full menu replaces the hamburger), 1280. The phone-only bottom action bar sets `--bar-h`, which the body padding, toast and back-to-top position depend on.

The file ends with a "Cross-device compatibility layer". It holds safe-area padding, 44px tap targets, touch-only dropdown behaviour (`.has-sub.open`, toggled in `wireDeviceTweaks`), landscape-phone tweaks, and fallbacks for pre-15 iOS Safari (no `aspect-ratio`; `inset` swapped for explicit sides). Keep new rules compatible with those fallbacks.

**Materialize class collisions:** Materialize's global styles clash with generic names. That's why the site uses `.btn-c`, `.chip-c`, `.card-c`, `.tags`, `.tag-new` and `.form-c` instead of `.btn`, `.chip`, `.card`, `.chips`, `.badge` and `.form`. Other collisions to avoid:
- Don't use `<nav>`; use `<div role="navigation">`.
- Form inputs and selects need `class="browser-default"`.
- Checkbox pills need the overrides at the end of the stylesheet.

## YouTube videos

Don't hard-code `<iframe>` embeds. Put `<div class="yt-videos" data-videos="id1,id2">` in the page; `main.js` turns it into click-to-play cards (thumbnail and play button). The real player (`youtube-nocookie.com`, with a referrer policy YouTube requires) loads only when a card is tapped.

Each ID needs an entry in `VIDEOS` in `data.js`. `short: true` marks a vertical YouTube Short, which is rendered in its own 9:16 grid instead of a 16:9 frame. Check whether a new video is a Short: `https://www.youtube.com/shorts/<id>` returns 200 for Shorts and redirects for normal videos.

Missing thumbnail sizes come back from YouTube as a 120×90 grey placeholder rather than an error. The card's `onload` check falls back to `hqdefault.jpg`. The embeds need the site served over http(s); YouTube refuses to play them from `file://`.

## Home hero intro

The home hero has no video. It is a one-shot animation over a still of the caravan (`compass_off_road_trailers_header_final.jpg`, the last frame of the original header video, which is no longer used).

`wireHeroIntro` in `main.js` adds `.play` to `.hero.intro` once the image loads (or after 2.5s). That class runs CSS keyframes in `style.css` (section "Home hero intro"): `heroDrop`, a 3.6s camera drop with impact at 52%; the tint; the haze; and the text fade-in. At impact (`IMPACT_MS`) the script draws a dust burst on `canvas.hero-dust`. Particle sources are photo coordinates (0–1) mapped to the screen through `object-fit: cover` and `object-position`. At `TOTAL_MS` it swaps `.play` for `.done`, which leaves everything static with no animations running.

The waving South African flag in the hero's top right (`figure.hero-flag`, artwork `assets/flags/za.svg`, public domain from Wikimedia Commons) is sliced into strips by `wireHeroFlag`. Each strip gets `--i` (wave delay), `--amp` (swing grows away from the pole), an exact width (`--fw / N + 1px` with `-1px` margin) and a background offset. The flag keeps waving after the intro ends, pauses when scrolled off screen, and is static under reduced motion. On screens under 600px the hero's top padding is increased so the headline clears it.

If you change the drop duration or impact keyframe, keep `IMPACT_MS` in step. If you change the photo, update `transform-origin` and the dust `sources`. Reduced-motion visitors skip straight to `.done`.

## Assets

`assets/uploads/` mirrors the original WordPress `wp-content/uploads/YYYY/MM/` layout and is referenced through the `UP` prefix in `data.js`. Gallery thumbnails are the `-400x284.jpg` variants of each full image.

## Verifying changes

There are no tests. After editing, check pages in a browser at phone (375), iPad (768 and 1024) and desktop widths, and confirm there is no horizontal overflow and no console errors. If you add images to `data.js`, check that every referenced file exists under `assets/uploads/`.
