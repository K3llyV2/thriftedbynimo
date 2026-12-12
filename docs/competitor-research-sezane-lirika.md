# Competitor research — Sézane & Lirika Matoshi

> Saved as project context for **Thrifted by Nimo** (women's clothes/shoes/accessories
> reseller — SHEIN, Prada & other brands; premium look, hints of pink/girly,
> dead-simple buying flow for a non-technical shopper).
>
> _Method note (12 Dec 2026): Lirika Matoshi was read live (Shopify store)._
> _Sézane bot-blocks scrapers (403 + captcha JS), so it was read via the Internet_
> _Archive snapshot of sezane.com/us-en (9 Dec 2026) and /us-en/new-in (21 Nov 2026),_
> _search-index captures of its collection/PDP pages, and UX case studies (Mozza,_
> _Volts, Everstood teardown). Findings below are paraphrased analysis, not copied copy._

---

## 1. Sézane — sezane.com/us-en

**Who/what:** Parisian womenswear house founded online in 2013 by Morgane Sézalory.
Positioning: "premium but not exclusive, aspirational but not intimidating" — a
timeless, feminine wardrobe built over time to be kept, not trend-chased. Recent
(2026) rebrand: handwritten wordmark → refined all-caps serif, cleaner/more grown-up,
more neutral/minimal (COS/Khaite-adjacent), risk = losing the whimsy people loved.

### Visual identity
- **Palette:** warm off-white/cream ground (`#FFFCF8`), near-black text (`#121212`),
  white cards, muted taupe/grey secondary text, warm gold accent (`#b2832c` found in CSS),
  dusty-rose hints in newer tokens. No loud brand colour — restraint *is* the identity.
- **Type:** `Sezane Serif Web` display headings (transition serif, à la EB Garamond/Playfair)
  + EB Garamond body + a clean sans ("Sezane Gothic") for buttons/labels/nav. Uppercase
  serif section titles, centred, generous letterspacing.
- **Photography first ("editorial first" principle):** soft, unhurried, lived-in Paris:
  cafés, old streets, flowers, apartments, vintage '70s French references; models feel
  relatable ("cool girl next door") so you imagine *being* her, not just admiring her.
  Product shots sit in clean confident frames; lookbook/styling imagery is interspersed
  in grids to break up commerce.
- **Voice:** warm, like a letter from a friend; poetic about craft/feeling, then grounded
  in concrete detail (fabric %, length in cm, "runs large — our studio recommends sizing down").
  Footer signup is "RECEIVE OUR INVITATIONS" — sells early access to drops, *not* a discount.

### Homepage anatomy (in order, from the archived page)
1. Slim top bar: a single service message (e.g. complimentary express shipping for a
   limited time). **No % off, no discount code on the first screen.**
2. **Hero = "GIFT GUIDE" / "WINTER EDIT"** full-bleed editorial image, big serif title,
   no price, no product. It sells a world/story, not a SKU.
3. **Category tile row (10 tiles, no prices):** KNITWEAR, LEATHER GOODS, TOPS, LE PARFUM,
   COATS, Shoes, BOTTOMS, JEWELRY, DRESSES, STOLES & SCARVES — a 20%-width "colorama"
   mosaic (5 across on desktop), image-led labels.
4. **Three collection stories side-by-side (33/33/33 lookbook):** LES COMPOSANTES
   (home), OCTOBRE ÉDITIONS (men), PETIT SÉZANE (kids) — sub-brands as editorial cards.
5. **Full-width video feature → "OUR STORY"** with a simple button-link.
6. Footer: 4 text columns (SHOP / NEW IN…, Help: Returns, Track order, FAQ, Email,
   WhatsApp, Messenger | Socials: Instagram, TikTok, YouTube, Facebook, Pinterest |
   About: Who are we?, addresses, careers, care, commitments | Legal), large centred
   wordmark, newsletter ("Receive our invitations"), app QR, B-Corp/mission marks.
   Notably **no press-logo wall, no loud trust badges, no reviews markup** — quiet confidence.

### Navigation / IA
Top nav is the whole shop in one click, split into intent groups:
`SHOP` (New in, Best Sellers, Le Parfum, then a full category tree: Knitwear, Tops,
Coats/Trench, Jackets, Dresses, Pants, Denim, Skirts & Shorts, T-shirts, Scarves,
Shoes, Bags, Jewelry, Belts, Sunglasses, Lifestyle…) · `NEW IN` (per sub-brand +
Back In Stock) · `GIFT GUIDE` (by recipient + by price band: under $200 / $200–400 / over $400,
gift cards, customisation) · `COLLECTIONS` (lookbooks/campaigns — story content, not products) ·
`BEST SELLERS` (= Top 30) · `LAST CHANCE` (archive/sale, separated by sub-brand & season) ·
`MEN` · `KIDS` · `HOME` · `ABOUT`.
**Lesson:** "New in", "Best sellers" and "Last chance" are first-class nav items,
and *Collections* are editorial stories with their own nav slot — browsing pleasure
is designed, not incidental. Mozza's Sézane audit: one-click cross-category nav +
subcategory rows under titles so shoppers orient fast without losing the editorial feel.

### Collection page (PLP) — "New in" as the model
- Page title is a collection story ("Sézane x Lucia Zolea"), products grouped/editorialised
  (JEWELRY, LIFESTYLE… subheads inside the grid), prices printed under every tile
  ($65 charms → $285 jackets; hero Gaspard cardigan $120 / £95 / 100€).
- **Filters (target spec):** Size first, then Colour, then Material / Length / Collection
  when relevant, plus Availability/Season for archives; a *sticky filter drawer on mobile*;
  max ~5–6 filters to stay readable.
- **Product tile:** multiple images (hover/carousel dots), name, price, "Available in X"
  colour note, wishlist heart, and **Quick Shop** — tap a size in a pop-in and add to
  basket *without leaving the listing* (no slider, no colour variants in quickshop,
  deliberately no PDP detour). Tiles are lightened so actions are obvious.
- Grid intercuts lookbook/video blocks so the PLP still feels editorial, not a spreadsheet.

### Product page (PDP)
- Name + colour as headline ("Gaspard Cardigan — Light Pink"), price, wishlist.
- Short evocative line, then a scannable bullet spec list: neckline, buttons, knit,
  length from shoulder for size S. "Behind the label": fabric composition (e.g.
  37% baby alpaca, 37% super kid mohair, 26% polyamide), made-in, traceability,
  recycled-content note — quality you can verify.
- **Sizing treated as a service:** "runs large — choose your usual size / size below"
  advice next to the CTA, full size guide (how to measure chest/waist/hip +
  international conversion table FR/US/UK/DE/IT/JP…).
- Reassurance pulled *adjacent to the buy button*: free shipping over threshold
  (US $200), "Returns, as always, are on us", Paris 2-hour delivery where relevant.
- Scarcity without shouting: "Only a few pieces left", "In another cart — shipping from {date}",
  preorder with split-shipment explained, "Coming soon", create-alert for sold-out.
- Below: discreet "You may also like" / "Shop the look" recommendations that preserve
  buying rhythm instead of derailing it.

### Cart / checkout behaviour (from strings & case studies)
- "Add to basket" → "Added to cart" confirmation; cross-sell pop-in after add;
  wishlist; basket holds items ("in another cart" live-stock honesty).
- Geolocation dialog on first visit: confirm shipping country/language before ordering
  (currency/threshold localised per country).
- Drops discipline: new collections Wednesdays & Sundays, limited runs, sold-out is
  sold-out (no permanent discounts) — scarcity comes from the drop model, not fake timers.

### Strengths to steal / weaknesses to avoid
- ✅ Editorial-first home (story → categories → collections → brand film), zero price noise up top.
- ✅ One-click nav by *intent* (new/best/last chance/gift) as well as category.
- ✅ Quick Shop from the grid = fastest possible path to basket; size-first filters.
- ✅ PDP spec + sizing honesty right at the CTA; free-returns reassurance nearby.
- ✅ Consistent design *system* (type/colour/spacing defined once) so every drop looks on-brand.
- ⚠️ Very restrained = can feel sparse/serious; the 2026 minimal turn drew "looks like every
  other brand" complaints. No customer photo reviews (noted as a gap). Premium calm must
  not become coldness — for us, warmth/pink must stay.

---

## 2. Lirika Matoshi — lirikamatoshi.com

**Who/what:** NYC label founded 2016 by Lirika Matoshi (Kosovo-born, Forbes 30 Under 30
2022), ~2M social followers; viral "strawberry dress", glitter tulle, crystal bows,
sculptural corsets, romantic/`modern romance` femininity. 100% women-made (NYC studio,
Kosovo production). Shopify storefront (Impact-style theme, t/31).

### Visual identity
- **Palette (from live theme):** soft pink `#F37CC3` (243 124 195) as a colour scheme,
  off-white `#EFEFEF`, white, near-black text `#1C1C1C`. Buttons black-on-white /
  white-on-black, **0px radius** (sharp, editorial), uppercase, letter-spacing 0.18em.
- **Type:** `Instrument Sans` headings (uppercase, wide tracking, weight 400) +
  `Nunito` body (rounded, soft, friendly sans — the girly signature). H1≈clamp(22–32px).
- **Imagery:** dreamy, over-the-top romantic product photography — pink tulle, bows,
  polka dots, heart cut-outs, puffers with bows, gemstone coats. Products are styled
  as characters/fantasies (named like people/stories: "The Rose Mini", "The Grand Bow
  Midi", "Crystal Bow Corset"), not SKUs. Instagram-sourced imagery is used on the homepage.
- **Voice:** short, confident, sensory product blurbs ("strapless corset bodice… oversized
  satin bow spans the hips… layers of red tulle") + practical accordions (size guide,
  delivery & returns, care). Press/social proof lives in the footer (The Cut,
  Cosmopolitan, Vogue, ELLE) and About page (NYT/Vogue/Forbes links) rather than star ratings.

### Homepage anatomy (live)
1. Announcement bar + sticky header: centred logo (80px mobile / 130px desktop),
   nav below logo on desktop (`. logo secondary-nav / primary-nav` grid), right side:
   currency/country selector (huge Shopify Markets list, flag + code, e.g. KES KSh
   for this visitor), Login, Search, Cart ("Your cart is empty" drawer).
2. **Hero slideshow (3 full-bleed slides, swipeable):** "New Arrivals", "Explore Bridal",
   "Shop All" — each slide is one romantic image + one text-button CTA. No headline
   copy beyond the button; the dress *is* the headline.
3. That is essentially the whole homepage — it funnels straight into shopping.
   (Their commerce power is in collections, not homepage merchandising.)
4. Footer: INFORMATION (About, Size Guide, FAQs & Contact) · POLICIES (Terms, Privacy,
   Returns) · Socials (Instagram, TikTok, X, Pinterest — strong TikTok/IG emphasis) ·
   Features/press links · Newsletter ("Sign up… to receive exclusive offers", email only) ·
   country selector again · payment icons (Amex, Apple Pay, Google Pay, PayPal, Shop Pay,
   Visa/MC…) · "Powered by Shopify".

### Navigation / IA
Seasonal drop first, then occasion, then categories — all caps, text-only:
`THE HOLIDAY EDIT ✦` · `BRIDAL` · `Shop All` · `Dresses` · `OUTERWEAR` · `TOPS` ·
`BOTTOMS` · `BAGS` · `ACCESSORIES` · `KNITWEAR` · `SETS` · `PETS` (!) · `GIFT CARDS`.
**Lesson:** lead with the *edit/drop* and the *occasion* (Bridal), categories after —
and a playful category (Pets) tells you the brand doesn't take itself too seriously.

### Collection page (PLP) — live read of /collections/all-products (372 products)
- Sort bar: Featured / Most relevant / Best selling / Price low→high / high→low /
  Date new→old / old→new. (No visible size/colour facet bar in the streamed markup —
  browsing is image-led, filtering is light.)
- **Tile:** 2 images with hover-swap (front → on-body/detail), product name as a link,
  price under it, and a **full-width action button on the tile**: `Add to cart` when the
  product has no options, `Choose options` when it needs a size/colour (opens the
  quick-buy popover with qty stepper + "View details"). This is the key mobile pattern:
  the buy action is on the card, not only on the PDP.
- Prices are luxury: Grand Bow Mini ≈ $1,420 (KSh 183,800 seen; $610 Strawberry Midi),
  knit tops ~$348, puffers ~$488 — scarcity + made-to-order timelines justify price
  ("Ships in 4–8 weeks", bridal 2–3 months).

### Product page (PDP) — live read of "The Grand Bow Mini"
- Breadcrumb-ish brand line ("Lirika Matoshi") + product name, sale price,
  image gallery with zoom-on-click, qty stepper, **Add to cart** primary button.
- Accordions directly under buy: DESCRIPTION (2–3 sensory sentences naming fabric,
  silhouette, the bow, the tulle) · SIZE GUIDE (full cm table XS–2XL: bust/waist/hips/
  shoulder-to-floor) **+ interactive "FIND MY SIZE" tool** (enter bust/waist/hips cm →
  recommended size — a standout friction-killer) · DELIVERY & RETURNS (production +
  shipping timelines, 7-day returns, final-sale terms) · CARE INSTRUCTIONS.
- Sticky/secondary add-to-cart appears with the product name+price and "View details"
  link to the full PDP from the quick-buy sheet — quick buy never traps you.

### Strengths to steal / weaknesses to avoid
- ✅ Pink + black/white + sharp uppercase type = premium *and* girly without kitsch.
- ✅ Hero slideshow = one image, one button per slide; zero cognitive load.
- ✅ Tile-level `Add to cart / Choose options` + size-guide/FIND-MY-SIZE on PDP removes
  the two biggest buying fears (effort, fit).
- ✅ Named, story-like products + sensory blurbs make every item feel like a drop, not stock.
- ✅ Socials/press in footer build trust quietly; TikTok/IG-first merchandising.
- ⚠️ Homepage is thin (3 slides, then footer) — she can get away with it on brand heat;
  a reseller needs more merchandising/categories/trust up front. ⚠️ Made-to-order lead
  times and $600+ prices are brand-specific; a reseller must be clearer/faster.
  ⚠️ Country/currency mega-dropdown is heavy. ⚠️ No reviews on PDPs.

---

## 3. Side-by-side

| | Sézane | Lirika Matoshi |
|---|---|---|
| Feel | Warm Parisian boutique, letter-from-a-friend | Modern romance, dreamy princess fantasy |
| Home hero | Editorial collection title, categories next | Full-bleed product image + 1-button CTA |
| Colour | Cream/off-white, near-black, gold accent | Soft pink `#F37CC3`, white, `#1C1C1C`, sharp black buttons |
| Type | Serif display (EB Garamond family) + clean sans labels | Instrument Sans caps headings + Nunito body |
| Nav lead | Intent: New in / Best sellers / Gift / Last chance | Drop & occasion: Holiday Edit ✦ / Bridal, then categories |
| PLP | Story-grouped grid, size-first filters, Quick Shop pop-in | Image-led 372-product grid, sort only light, tile buy buttons |
| PDP trust | Fabric/traceability specs + sizing advice at CTA | Size table + Find-My-Size tool + delivery/care accordions |
| Scarcity | Wed/Sun drops, limited, sold-out stays sold-out | Made-to-order lead times, luxury price |
| Proof | Quiet (B-Corp, packaging, community) | Press logos + 2M social following |
| Weakness | Can tip cold/minimal-generic; no photo reviews | Thin homepage; heavy country picker; no reviews |

## 4. Synthesis — what this means for Thrifted by Nimo

**Borrow the system, not the sameness:**
1. **Sézane's calm commerce architecture** — warm cream ground, one serif display for
   headlines, uppercase tracked labels, story-first hero, intent-based nav
   (New In ✦ / Best Sellers / Shop by Brand / Last Chance), size-first filters,
   Quick Shop from the grid, honest PDP specs + fit advice beside the buy button.
2. **Lirika's girly premium layer** — soft pink as the accent scheme (buttons/badges/
   banners, never the whole page), rounded friendly body font (Nunito-like), bows ✦
   motifs sparingly, story-like product names, sensory 2-sentence blurbs, and the
   FIND-MY-SIZE idea (simplified: "Usually wear M? Start with M").
3. **Reseller-specific clarity neither has:** every product clearly shows **brand
   (SHEIN/Prada/…), condition (new/thrifted), size, and price** on the tile; "Shop by
   Brand" is a first-class entry point since our brands are the draw. Delivery/returns/
   authenticity stated plainly on every PDP (accordion) and in the footer.
4. **Fastest path wins:** tile `Add to bag` / `Choose size` → slide-out bag → checkout.
   No account wall, no slider-only galleries; hover second image like both sites.
5. **Trust without noise:** Instagram/TikTok links + "as seen" style proof in footer,
   WhatsApp/DM contact (Sézane does WhatsApp in-footer — perfect for our market),
   free-returns reassurance near CTA.
6. **Avoid:** Sézane-cold minimalism (keep warmth + pink + personality) and
   Lirika-thin merchandising (our homepage must do selling work: hero → shop by
   category → shop by brand → new drops → best sellers → story → newsletter).

**Suggested starting palette/type for Thrifted by Nimo (to confirm when building):**
cream `#FFFCF8` ground · ink `#1C1C1C` · pink accent `#F37CC3` (softened `#F7C8E0` tints
for banners/badges) · gold `#B2832C` sparingly · serif display (Playfair/EB Garamond)
· Nunito-like rounded sans for body/UI.
