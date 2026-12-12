# Thrifted by Nimo ✦

Pre-loved, premium, pink — a women's clothes & shoes reseller storefront
(SHEIN, Prada and other beloved labels), designed to be **simple enough for
anyone to buy from in seconds**, with the calm, editorial polish of Sézane
and the soft pink romance of Lirika Matoshi.

Research behind the design lives in
[`docs/competitor-research-sezane-lirika.md`](docs/competitor-research-sezane-lirika.md).

## Run it

```bash
npm install
npm run dev      # local development
npm run build    # production build into dist/
```

## What's inside

A multi-page shop (hash routing — works on any static host):

- **Home** — Sézane-style landing: *Gift Guide* mosaic that rotates through
  the live catalogue, a *Hottest in stock* panel cycling best-sellers,
  a 5×2 category mosaic, three edit tiles (New In / Best Sellers /
  Gift Guide), then a full-width *Our Story* banner
- **Shop** (`#/shop`) — sidebar filters (category, brand, size, search),
  sorting, plus preset views: New In, Best Sellers, and a Gift Guide
  with price-band chips
- **Product pages** (`#/product/:id`) — full details, size/quantity,
  Buy now, trust accordions, “You may also like”
- **Quick view** — Sézane-style pop-in from any card (`Choose size +`)
- **Bag** — slide-out drawer, quantities, free-delivery progress bar
  (free over KSh 5,000), saved to the browser
- **Checkout page** (`#/checkout`) — name / phone / town, M-Pesa / Card /
  Pay-on-delivery, order summary + confirmation (demo — wire to a
  payment provider to go live)
- **Our Story** (`#/story`), **Wishlist** (`#/wishlist`) — all persistent locally

## Making it yours

- **Products:** edit `src/data/products.ts` — name, brand, sizes, price,
  condition, blurb and image path per piece. Images live in `public/images/`
  (swap in Nimo's real product photos as they come in; keep filenames or
  update the `image:` field).
- **Prices** are in KSh. Delivery fee / free-delivery threshold are
  `FREE_DELIVERY` and the KSh 250 fee in `src/App.tsx`.
- **WhatsApp number** is a placeholder (`254700000000`) in the footer —
  replace with Nimo's real number.

## Stack

React + TypeScript + Vite, hand-written CSS (no UI framework).
Fonts: Playfair Display (serif display) + Nunito (rounded sans).
