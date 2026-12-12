import { PRODUCTS, HERO_IMAGE, STORY_IMAGE, CATEGORY_IMAGES, BRANDS, type Category } from '../data/products';
import type { ShopActions } from '../lib/types';
import ProductCard from '../components/ProductCard';
import { go } from '../lib/router';

/**
 * Landing page — restored to the first version (the one the client loved):
 * editorial hero · brand marquee · shop by category · shop the drop ·
 * shop by brand · how it works · Nimo's story · reviews.
 * (Other pages — Shop, Product, Story, Checkout, Wishlist — unchanged.)
 */
export default function Home({ actions }: { actions: ShopActions }) {
  const preview = [
    ...PRODUCTS.filter((p) => p.bestSeller),
    ...PRODUCTS.filter((p) => p.isNew && !p.bestSeller),
  ].slice(0, 8);

  return (
    <main id="top">
      {/* ---------- hero (v1) ---------- */}
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Pre-loved ✦ Premium ✦ Pink</p>
          <h1>Thrifted finds,<br /><em>elevated.</em></h1>
          <p className="hero-sub">
            Hand-picked shoes, clothes and bags from SHEIN, Prada and beloved labels —
            checked, cleaned and styled by Nimo, at prices that make sense.
          </p>
          <div className="hero-ctas">
            <button className="btn btn-dark" onClick={() => go('/shop?view=new')}>Shop new in ✦</button>
            <button className="btn btn-outline" onClick={() => go('/shop?cat=Shoes')}>Shop shoes</button>
          </div>
          <div className="hero-notes">
            <span>♡ Quality-checked</span><span>↩ Easy exchanges</span><span>✦ New every Friday</span>
          </div>
        </div>
        <div className="hero-media">
          <img src={HERO_IMAGE} alt="Curated thrifted fashion finds by Nimo" />
          <div className="hero-card">
            <strong>This week's drop</strong>
            <span>12 new pieces · from KSh 900</span>
            <button onClick={() => go('/shop?view=new')}>See them →</button>
          </div>
          <div className="hero-sticker">from<br />KSh 900 ✦</div>
        </div>
      </section>

      {/* ---------- brand marquee (v1) ---------- */}
      <div className="marquee" aria-hidden>
        <div className="marquee-track">
          {[...Array(2)].map((_, i) => (
            <span key={i}>SHEIN ✦ PRADA ✦ ZARA ✦ MANGO ✦ MIXED LABELS ✦ THRIFTED GEMS ✦&nbsp;</span>
          ))}
        </div>
      </div>

      {/* ---------- shop by category (v1) ---------- */}
      <section className="section">
        <div className="section-head">
          <div><p className="eyebrow">Start here</p><h2>Shop by category</h2></div>
          <button className="text-link" onClick={() => go('/shop')}>Shop everything →</button>
        </div>
        <div className="cat-grid">
          {(Object.keys(CATEGORY_IMAGES) as Category[]).map((cat) => (
            <button key={cat} className="cat-card" onClick={() => go('/shop?cat=' + cat)}>
              <img src={CATEGORY_IMAGES[cat]} alt={cat} loading="lazy" />
              <span className="cat-label">{cat} <small>· {PRODUCTS.filter((p) => p.category === cat).length} pieces</small></span>
            </button>
          ))}
        </div>
      </section>

      {/* ---------- shop the drop preview (v1 grid, now links into the shop) ---------- */}
      <section className="section shop-section">
        <div className="section-head">
          <div><p className="eyebrow">Curated by Nimo</p><h2>Shop the drop</h2></div>
          <button className="text-link" onClick={() => go('/shop')}>Shop everything →</button>
        </div>
        <div className="product-grid">
          {preview.map((p) => (
            <ProductCard key={p.id} p={p} wished={actions.wishlist.includes(p.id)}
              onWish={actions.toggleWish}
              onQuick={(prod) => actions.openQuick(prod.id)}
              onAdd={(prod) => (prod.sizes.length === 1 ? actions.addToCart(prod.id, prod.sizes[0]) : actions.openQuick(prod.id))} />
          ))}
        </div>
        <div className="center-block" style={{ textAlign: 'center', marginTop: '2rem' }}>
          <button className="btn btn-outline" onClick={() => go('/shop')}>See all pieces ✦</button>
        </div>
      </section>

      {/* ---------- shop by brand (v1) ---------- */}
      <section className="section brand-band">
        <p className="eyebrow center">The labels you love</p>
        <h2 className="center">Shop by brand</h2>
        <div className="brand-pills">
          {BRANDS.slice(1).map((b) => (
            <button key={b} className="brand-pill" onClick={() => go('/shop?brand=' + encodeURIComponent(b))}>
              {b}<small>{PRODUCTS.filter((p) => p.brand === b).length} pieces</small>
            </button>
          ))}
        </div>
        <p className="brand-note">Every designer piece is authenticated in person by Nimo — ask for photos on WhatsApp, anytime.</p>
      </section>

      {/* ---------- how it works (v1) ---------- */}
      <section className="section how">
        <p className="eyebrow center">Simple, always</p>
        <h2 className="center">From scroll to doorstep in 3 steps</h2>
        <div className="steps">
          <div className="step"><span className="step-num">1</span><h3>Pick your piece</h3><p>Tap a size right on the card, or open it to see the details. Save ♡ anything you love.</p></div>
          <div className="step"><span className="step-num">2</span><h3>Add to bag</h3><p>Your bag floats with you. Checkout is one short form — name, phone, town. Done.</p></div>
          <div className="step"><span className="step-num">3</span><h3>Pay &amp; glow</h3><p>Pay with M-Pesa or card. We deliver fast, and exchanges are kind and easy.</p></div>
        </div>
      </section>

      {/* ---------- story (v1) ---------- */}
      <section className="section story">
        <div className="story-media"><img src={STORY_IMAGE} alt="Nimo's curated rail of thrifted finds" loading="lazy" /></div>
        <div className="story-copy">
          <p className="eyebrow">Hi, I'm Nimo ♡</p>
          <h2>Every piece, chosen<br />like it's for me.</h2>
          <p>I hunt down the good stuff — the SHEIN finds everyone wants, the Prada pieces worth saving for, and the one-of-one thrifted gems — then I check, clean and style each one before it reaches you.</p>
          <p>No surprise flaws. No mystery smells. Just beautiful clothes with a second life, at a price that lets you say yes more often.</p>
          <ul className="ticks">
            <li>✓ Inspected &amp; cleaned before listing</li>
            <li>✓ Designer pieces authenticated in person</li>
            <li>✓ Honest photos — what you see is what ships</li>
          </ul>
          <button className="btn btn-dark" onClick={() => go('/shop?view=new')}>Shop my picks →</button>
        </div>
      </section>

      {/* ---------- reviews (v1) ---------- */}
      <section className="section reviews">
        <p className="eyebrow center">Word of mouth</p>
        <h2 className="center">Girls are talking</h2>
        <div className="review-grid">
          {[
            ['Wanjiku M.', 'Nairobi', 'The cardigan looked even better in person. Arrived clean, smelling lovely, perfectly packed. This is my new favourite shop.'],
            ['Achieng O.', 'Kisumu', 'Ordered heels on Friday, wore them Saturday. Nimo sent me extra photos before I paid — who does that anymore?'],
            ['Sarah N.', 'Mombasa', 'Finally a thrift shop that feels like a boutique. Exchanged a size with zero drama. 10/10.'],
          ].map(([n, t, q]) => (
            <figure key={n} className="review-card">
              <div className="stars">★★★★★</div>
              <blockquote>“{q}”</blockquote>
              <figcaption>{n} · {t} <span>· verified buyer ✓</span></figcaption>
            </figure>
          ))}
        </div>
      </section>
    </main>
  );
}
