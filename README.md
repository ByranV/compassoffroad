# Compass Off Road Trailers — static site

A static HTML/CSS/JavaScript rebuild of compassoffroad.co.za, styled with
[Materialize CSS](https://materializecss.com/) (Material Design) and responsive for phone, tablet and desktop.

## Pages
| File | Page |
| --- | --- |
| `index.html` | Home: hero video, about, trailer range, features, quality/advice/insurance, vision, contact + map |
| `off-road-trailer-specification.html` | Construction specs, each trailer (price, photos, specs, accessories), standard accessories, videos |
| `gallery.html` | Photo gallery with lightbox |
| `trips.html` | Compass camping trip write-up, photo slider, sponsors and prizes |

## Structure
- `css/style.css` – all site styling (brand colours, Bebas Neue + Comfortaa fonts)
- `js/data.js` – content: contact details, trailers, prices, accessories, photo lists
- `js/main.js` – shared header/footer/modals, quote form, lightbox, counters, scroll effects
- `assets/uploads/` – images and the hero video copied from the original site (same folder layout as WordPress uploads)

Prices, trailer specs and photo lists live in `js/data.js`, so most content edits happen there.

## Forms
There is no server, so the contact and quote forms open the visitor's email app with a
pre-filled message to info@compassoffroad.co.za. Hook them up to a form service
(e.g. Formspree) or a backend if you want submissions without an email client.

## Run locally
Open `index.html` directly, or serve the folder (needed for the YouTube embeds):

```
npx serve .
```

External resources loaded from CDNs: Materialize 1.0.0, Google Fonts, Material Icons, YouTube and Google Maps embeds.

## Device & browser support
Designed mobile-first and tested at 16 device sizes (iPhone SE through iPhone Pro Max in portrait and landscape,
iPad mini/Air/Pro in both orientations, laptop, desktop, Full HD and QHD screens).

- **Phones:** sticky bottom bar (Call · WhatsApp · Get a quote), swipeable trailer cards and photos, full-screen quote form,
  16px form text so iOS doesn't zoom, notch/home-bar safe areas respected.
- **iPad:** two-column layouts; on touch screens the Trailers menu opens on the first tap (no hover needed).
- **Desktop:** full navigation with dropdown, three to five column grids, floating WhatsApp button.
- **Browsers:** current Safari (iOS/iPadOS/macOS), Chrome, Edge, Firefox and Samsung Internet. Older iOS 14 Safari gets
  layout fallbacks (aspect-ratio and flex-gap).
- Hover effects only run on devices with a mouse; the home intro animation is skipped when Reduce Motion is on.
