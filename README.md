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

- **Home** — editorial hero, shop-by-category, brand marquee
- **Shop** — category tabs + brand/size filters + sorting + search
- **Quick view** — size picker, quantity, delivery/returns accordions
  (opens from any product card; one-size items add straight to bag)
- **Bag** — slide-out drawer, quantities, free-delivery progress bar
  (free over KSh 5,000), saved to the browser
- **Checkout** — name / phone / town + M-Pesa / Card / Pay-on-delivery,
  order confirmation (demo — wire to a payment provider to go live)
- **Wishlist**, newsletter signup, mobile menu — all persistent locally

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
