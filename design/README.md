# Pastel Ceramica – design mockups (V1)

Frontend design proposal for the new site + online store. Client-facing copy is in Romanian.

## What to show the client

- **`Pastel-Ceramica-Design-Mockups.pdf`** – all screens in one file (vector text, zoomable).
- **`mockups/*.jpg`** – the same screens as individual images (2880 px wide).

| # | Screen | Notes |
|---|--------|-------|
| 00 | Cover | Title page for the presentation |
| 01 | Style guide | Concept, colours, typography, components, what the client manages |
| 02 | Home | Hero mosaic, categories, new collections, 360° visualizer, rooms, portfolio, showrooms, blog |
| 03 | Category | Gresie și Faianță listing with filters, active filter chips, sort, promo slot |
| 04 | Product | Gallery, price per m² / per box, quantity calculator, stock per showroom, specs |
| 05 | Cart | Cart drawer open over the product page |
| 06 | Checkout | WooCommerce native checkout, themed to match (delivery, invoicing, payment) |
| 07 | Mobile | Home, category and product at 390 px |

## Design idea

The page is laid like a tiled wall: every content block is a "tile", the page background is the grout
(constant 8 px gap, near-square corners, flat colour). Each product family gets its own pastel:
clay = tiles, sky = sanitary ware, sage = bathroom furniture, sand = parquet, lilac = 360° visualizer.

Fonts: Fraunces (headings), Instrument Sans (UI/text), Lexend Zetta (wordmark stand-in). All are open
source (SIL OFL) and include Romanian diacritics.

## Placeholders to confirm with the client

- **Prices, stock, discounts, delivery fee, voucher code, product specs and counts are illustrative.**
- **Photos** come from the current pastelceramica.ro (manufacturer catalogue images and the client's
  project photos). Final usage rights/imagery need confirming.
- **Logo**: the four-tile mark is a proposal; the wordmark imitates the current wide lettering.
- **Showroom data** copied from the current site, which is inconsistent: Cluj appears as
  "Calea Turzii nr. 178K" on most pages but "Str. Someșului nr. 46–48" on the contact page, and Arad
  has two phone numbers (0738 842 828 / 0738 842 846). The mockups use the first of each.
- Legal/payment/courier badges (ANPC, SOL, Netopia, FAN Courier, Sameday) are text placeholders.

## Regenerating

The mockups are static HTML rendered with headless Chromium; `src/` is only a means to produce the
images, not production code.

```bash
cd design/src
./export.sh        # build HTML → mockups/*.jpg + combined PDF
```

- `src/pages/*.js` – one module per screen; `src/partials.js` – header, footer, product card, icons.
- `src/css/base.css` – design tokens and shared components.
- Requires Node with Playwright (Chromium) and Python 3 with Pillow + pypdf.
