import { useEffect, useMemo, useState } from 'react';
import {
  PRODUCTS, CATEGORIES, BRANDS, money, HERO_IMAGE, STORY_IMAGE, CATEGORY_IMAGES,
  type Product, type Category,
} from './data/products';

interface CartLine { key: string; productId: string; size: string; qty: number; }

const load = <T,>(k: string, fallback: T): T => {
  try { const v = localStorage.getItem(k); return v ? (JSON.parse(v) as T) : fallback; }
  catch { return fallback; }
};
const save = (k: string, v: unknown) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } };
const byId = (id: string) => PRODUCTS.find((p) => p.id === id)!;
const FREE_DELIVERY = 5000;

export default function App() {
  const [cart, setCart] = useState<CartLine[]>(() => load('nimo-cart', []));
  const [wishlist, setWishlist] = useState<string[]>(() => load('nimo-wishlist', []));
  const [category, setCategory] = useState<'All' | Category>('All');
  const [brand, setBrand] = useState('All brands');
  const [size, setSize] = useState('Any size');
  const [sort, setSort] = useState('featured');
  const [query, setQuery] = useState('');
  const [quick, setQuick] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkout, setCheckout] = useState(false);
  const [orderNo, setOrderNo] = useState<string | null>(null);
  const [toast, setToast] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [newsletterDone, setNewsletterDone] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', town: '', method: 'M-Pesa' });

  useEffect(() => save('nimo-cart', cart), [cart]);
  useEffect(() => save('nimo-wishlist', wishlist), [wishlist]);
  useEffect(() => {
    document.body.style.overflow = cartOpen || quick || checkout ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [cartOpen, quick, checkout]);

  const showToast = (msg: string) => { setToast(msg); window.setTimeout(() => setToast(''), 2600); };

  const cartCount = cart.reduce((s, l) => s + l.qty, 0);
  const subtotal = cart.reduce((s, l) => s + byId(l.productId).price * l.qty, 0);
  const remaining = Math.max(0, FREE_DELIVERY - subtotal);

  const addToCart = (p: Product, sizeSel: string, qty = 1, openBag = true) => {
    const key = `${p.id}__${sizeSel}`;
    setCart((c) => {
      const found = c.find((l) => l.key === key);
      if (found) return c.map((l) => (l.key === key ? { ...l, qty: l.qty + qty } : l));
      return [...c, { key, productId: p.id, size: sizeSel, qty }];
    });
    showToast(`Added to your bag ✦ ${p.name}`);
    if (openBag) setCartOpen(true);
  };
  const toggleWish = (id: string) => {
    setWishlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : w.concat(id)));
    showToast(wishlist.includes(id) ? 'Removed from wishlist' : 'Saved to wishlist ♡');
  };
  const setQty = (key: string, qty: number) =>
    setCart((c) => (qty <= 0 ? c.filter((l) => l.key !== key) : c.map((l) => (l.key === key ? { ...l, qty } : l))));

  const allSizes = useMemo(() => Array.from(new Set(PRODUCTS.flatMap((p) => p.sizes))).sort(), []);

  const filtered = useMemo(() => {
    let list = PRODUCTS.filter((p) =>
      (category === 'All' || p.category === category) &&
      (brand === 'All brands' || p.brand === brand) &&
      (size === 'Any size' || p.sizes.includes(size)) &&
      (!query || `${p.name} ${p.brand} ${p.category}`.toLowerCase().includes(query.toLowerCase())),
    );
    if (sort === 'price-low') list = [...list].sort((a, b) => a.price - b.price);
    if (sort === 'price-high') list = [...list].sort((a, b) => b.price - a.price);
    if (sort === 'new') list = [...list].sort((a, b) => Number(b.isNew ?? false) - Number(a.isNew ?? false));
    if (sort === 'featured') list = [...list].sort((a, b) => Number(b.bestSeller ?? false) - Number(a.bestSeller ?? false));
    return list;
  }, [category, brand, size, sort, query]);

  const goShop = (cat?: 'All' | Category, br?: string) => {
    if (cat) setCategory(cat);
    if (br) setBrand(br);
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
  };

  const placeOrder = () => {
    if (!form.name.trim() || !form.phone.trim() || !form.town.trim()) {
      showToast('Please add your name, phone and town ♡');
      return;
    }
    setOrderNo('TN-' + Math.floor(1000 + Math.random() * 9000));
    setCart([]);
    setCheckout(false);
    setCartOpen(false);
  };

  return (
    <div className="site">
      {/* ---------- announcement + header ---------- */}
      <div className="topbar">✦ New drops every Friday ✦ Free delivery in town on orders over KSh 5,000 ✦</div>
      <header className="header">
        <button className="icon-btn burger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">☰</button>
        <nav className={`main-nav ${menuOpen ? 'open' : ''}`}>
          <button onClick={() => goShop('All')}>New In</button>
          <button onClick={() => goShop('Shoes')}>Shoes</button>
          <button onClick={() => goShop('Clothing')}>Clothing</button>
          <button onClick={() => goShop('Bags')}>Bags</button>
          <a href="#story">Our Story</a>
        </nav>
        <a className="logo" href="#top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          Thrifted <em>by</em> Nimo
        </a>
        <div className="header-actions">
          <button className="icon-btn" onClick={() => setSearchOpen(!searchOpen)} aria-label="Search">⌕</button>
          <button className="icon-btn" onClick={() => { if (wishlist.length) { setQuery(''); showToast(`${wishlist.length} saved piece(s) — tap ♡ on any card`); } else showToast('Tap ♡ on a piece to save it here'); }} aria-label="Wishlist">
            ♡{wishlist.length > 0 && <span className="count-dot">{wishlist.length}</span>}
          </button>
          <button className="icon-btn" onClick={() => setCartOpen(true)} aria-label="Bag">
            👜{cartCount > 0 && <span className="count-dot">{cartCount}</span>}
          </button>
        </div>
      </header>
      {searchOpen && (
        <div className="search-bar">
          <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search heels, tote, cardigan, SHEIN…" />
          <button onClick={() => { setSearchOpen(false); goShop('All'); }}>Search ✦</button>
        </div>
      )}

      <main id="top">
        {/* ---------- hero ---------- */}
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">Pre-loved ✦ Premium ✦ Pink</p>
            <h1>Thrifted finds,<br /><em>elevated.</em></h1>
            <p className="hero-sub">
              Hand-picked shoes, clothes and bags from SHEIN, Prada and beloved labels —
              checked, cleaned and styled by Nimo, at prices that make sense.
            </p>
            <div className="hero-ctas">
              <button className="btn btn-dark" onClick={() => goShop('All')}>Shop new in ✦</button>
              <button className="btn btn-outline" onClick={() => goShop('Shoes')}>Shop shoes</button>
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
              <button onClick={() => goShop('All')}>See them →</button>
            </div>
            <div className="hero-sticker">from<br />KSh 900 ✦</div>
          </div>
        </section>

        {/* ---------- brand marquee ---------- */}
        <div className="marquee" aria-hidden>
          <div className="marquee-track">
            {[...Array(2)].map((_, i) => (
              <span key={i}>SHEIN ✦ PRADA ✦ ZARA ✦ MANGO ✦ MIXED LABELS ✦ THRIFTED GEMS ✦&nbsp;</span>
            ))}
          </div>
        </div>

        {/* ---------- shop by category ---------- */}
        <section className="section">
          <div className="section-head">
            <div><p className="eyebrow">Start here</p><h2>Shop by category</h2></div>
            <button className="text-link" onClick={() => goShop('All')}>Shop everything →</button>
          </div>
          <div className="cat-grid">
            {(Object.keys(CATEGORY_IMAGES) as Category[]).map((cat) => (
              <button key={cat} className="cat-card" onClick={() => goShop(cat)}>
                <img src={CATEGORY_IMAGES[cat]} alt={cat} loading="lazy" />
                <span className="cat-label">{cat} <small>· {PRODUCTS.filter((p) => p.category === cat).length} pieces</small></span>
              </button>
            ))}
          </div>
        </section>

        {/* ---------- shop ---------- */}
        <section className="section shop-section" id="shop">
          <div className="section-head">
            <div><p className="eyebrow">Curated by Nimo</p><h2>Shop the drop</h2></div>
            <span className="result-count">{filtered.length} piece{filtered.length === 1 ? '' : 's'}</span>
          </div>

          <div className="cat-tabs" role="tablist">
            {CATEGORIES.map((c) => (
              <button key={c} className={category === c ? 'active' : ''} onClick={() => setCategory(c)}>{c}</button>
            ))}
          </div>

          <div className="filters">
            <label>Brand
              <select value={brand} onChange={(e) => setBrand(e.target.value)}>
                {BRANDS.map((b) => <option key={b}>{b}</option>)}
              </select>
            </label>
            <label>Size
              <select value={size} onChange={(e) => setSize(e.target.value)}>
                <option>Any size</option>
                {allSizes.map((s) => <option key={s}>{s}</option>)}
              </select>
            </label>
            <label>Sort
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="featured">Featured</option>
                <option value="new">Newest first</option>
                <option value="price-low">Price: low to high</option>
                <option value="price-high">Price: high to low</option>
              </select>
            </label>
            {(category !== 'All' || brand !== 'All brands' || size !== 'Any size' || query) && (
              <button className="clear-btn" onClick={() => { setCategory('All'); setBrand('All brands'); setSize('Any size'); setQuery(''); }}>Clear filters ✕</button>
            )}
          </div>

          {filtered.length === 0 ? (
            <div className="empty">
              <p className="empty-icon">♡</p>
              <h3>Nothing matches those filters — yet</h3>
              <p>New pieces land every Friday. Clear the filters, or pop us a WhatsApp and we'll hunt for it for you.</p>
              <button className="btn btn-dark" onClick={() => { setCategory('All'); setBrand('All brands'); setSize('Any size'); setQuery(''); }}>Show everything</button>
            </div>
          ) : (
            <div className="product-grid">
              {filtered.map((p) => (
                <ProductCard key={p.id} p={p} wished={wishlist.includes(p.id)}
                  onWish={() => toggleWish(p.id)} onQuick={() => setQuick(p)}
                  onAdd={() => (p.sizes.length === 1 ? addToCart(p, p.sizes[0]) : setQuick(p))} />
              ))}
            </div>
          )}
        </section>

        {/* ---------- shop by brand ---------- */}
        <section className="section brand-band">
          <p className="eyebrow center">The labels you love</p>
          <h2 className="center">Shop by brand</h2>
          <div className="brand-pills">
            {BRANDS.slice(1).map((b) => (
              <button key={b} className={`brand-pill ${brand === b ? 'active' : ''}`} onClick={() => goShop('All', b)}>
                {b}<small>{PRODUCTS.filter((p) => p.brand === b).length} pieces</small>
              </button>
            ))}
          </div>
          <p className="brand-note">Every designer piece is authenticated in person by Nimo — ask for photos on WhatsApp, anytime.</p>
        </section>

        {/* ---------- how it works ---------- */}
        <section className="section how">
          <p className="eyebrow center">Simple, always</p>
          <h2 className="center">From scroll to doorstep in 3 steps</h2>
          <div className="steps">
            <div className="step"><span className="step-num">1</span><h3>Pick your piece</h3><p>Tap a size right on the card, or open it to see the details. Save ♡ anything you love.</p></div>
            <div className="step"><span className="step-num">2</span><h3>Add to bag</h3><p>Your bag floats with you. Checkout is one short form — name, phone, town. Done.</p></div>
            <div className="step"><span className="step-num">3</span><h3>Pay &amp; glow</h3><p>Pay with M-Pesa or card. We deliver fast, and exchanges are kind and easy.</p></div>
          </div>
        </section>

        {/* ---------- story ---------- */}
        <section className="section story" id="story">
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
            <a className="btn btn-dark" href="#shop">Shop my picks →</a>
          </div>
        </section>

        {/* ---------- reviews ---------- */}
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

        {/* ---------- newsletter ---------- */}
        <section className="newsletter">
          <h2>Get first dibs on Friday drops ✦</h2>
          <p>One email a week. Early access, first looks, zero spam.</p>
          {newsletterDone ? (
            <p className="newsletter-done">You're in, gorgeous ♡ Check your inbox for a little welcome.</p>
          ) : (
            <form className="newsletter-form" onSubmit={(e) => { e.preventDefault(); setNewsletterDone(true); }}>
              <input type="email" required placeholder="your@email.com" aria-label="Email address" />
              <button className="btn btn-dark" type="submit">Join the list</button>
            </form>
          )}
        </section>
      </main>

      {/* ---------- footer ---------- */}
      <footer className="footer">
        <div className="footer-logo">Thrifted <em>by</em> Nimo</div>
        <div className="footer-cols">
          <div><h4>Shop</h4>
            <button onClick={() => goShop('Shoes')}>Shoes</button>
            <button onClick={() => goShop('Clothing')}>Clothing</button>
            <button onClick={() => goShop('Bags')}>Bags &amp; accessories</button>
            <button onClick={() => goShop('All', 'Prada')}>Prada</button>
          </div>
          <div><h4>Help</h4>
            <a href="#story">Delivery &amp; returns</a>
            <a href="#story">Size help</a>
            <a href="#story">FAQs &amp; contact</a>
            <a href="https://wa.me/254700000000" target="_blank" rel="noreferrer">WhatsApp us 💬</a>
          </div>
          <div><h4>Follow along</h4>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://tiktok.com" target="_blank" rel="noreferrer">TikTok</a>
            <a href="https://pinterest.com" target="_blank" rel="noreferrer">Pinterest</a>
          </div>
          <div><h4>The fine print</h4>
            <span>Thrifted pieces may show gentle wear — always photographed honestly.</span>
            <span>Designer authenticity guaranteed or your money back.</span>
          </div>
        </div>
        <p className="footer-base">© {new Date().getFullYear()} Thrifted by Nimo ✦ Pre-loved, premium, pink.</p>
      </footer>

      {/* ---------- quick view ---------- */}
      {quick && (
        <QuickView p={quick} wished={wishlist.includes(quick.id)} onWish={() => toggleWish(quick.id)}
          onClose={() => setQuick(null)}
          onAdd={(sizeSel, qty) => { addToCart(quick, sizeSel, qty, false); setQuick(null); setCartOpen(true); }} />
      )}

      {/* ---------- cart drawer ---------- */}
      {cartOpen && (
        <div className="overlay" onClick={() => setCartOpen(false)}>
          <aside className="drawer" onClick={(e) => e.stopPropagation()} aria-label="Shopping bag">
            <header>
              <h3>Your bag {cartCount > 0 && `(${cartCount})`}</h3>
              <button className="icon-btn" onClick={() => setCartOpen(false)} aria-label="Close bag">✕</button>
            </header>
            {cart.length === 0 ? (
              <div className="bag-empty">
                <p className="empty-icon">👜</p>
                <p>Your bag is feeling shy.<br />Add something pretty.</p>
                <button className="btn btn-dark" onClick={() => { setCartOpen(false); goShop('All'); }}>Start shopping</button>
              </div>
            ) : (
              <>
                <div className="ship-progress">
                  {remaining > 0
                    ? <p>Add <strong>{money(remaining)}</strong> more for free town delivery ✦</p>
                    : <p>🎉 You've unlocked <strong>free delivery</strong>!</p>}
                  <div className="bar"><span style={{ width: `${Math.min(100, (subtotal / FREE_DELIVERY) * 100)}%` }} /></div>
                </div>
                <ul className="cart-lines">
                  {cart.map((l) => {
                    const p = byId(l.productId);
                    return (
                      <li key={l.key}>
                        <img src={p.image} alt={p.name} />
                        <div className="line-info">
                          <strong>{p.name}</strong>
                          <span>{p.brand} · Size {l.size}</span>
                          <div className="qty">
                            <button onClick={() => setQty(l.key, l.qty - 1)}>−</button>
                            <span>{l.qty}</span>
                            <button onClick={() => setQty(l.key, l.qty + 1)}>+</button>
                          </div>
                        </div>
                        <div className="line-end">
                          <strong>{money(p.price * l.qty)}</strong>
                          <button className="remove" onClick={() => setQty(l.key, 0)}>Remove</button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
                <div className="bag-foot">
                  <div className="row"><span>Subtotal</span><strong>{money(subtotal)}</strong></div>
                  <div className="row muted"><span>Delivery</span><span>{remaining > 0 ? 'Calculated at checkout' : 'Free ✦'}</span></div>
                  <button className="btn btn-dark wide" onClick={() => setCheckout(true)}>Checkout →</button>
                  <button className="text-link center-block" onClick={() => setCartOpen(false)}>or keep shopping</button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}

      {/* ---------- checkout ---------- */}
      {checkout && (
        <div className="overlay" onClick={() => setCheckout(false)}>
          <div className="modal checkout-modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Checkout">
            <header>
              <h3>Checkout ♡</h3>
              <button className="icon-btn" onClick={() => setCheckout(false)} aria-label="Close checkout">✕</button>
            </header>
            <div className="checkout-body">
              <label>Your name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Amina Lee" /></label>
              <label>Phone (M-Pesa){' '}
                <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="07XX XXX XXX" inputMode="tel" />
              </label>
              <label>Delivery town<input value={form.town} onChange={(e) => setForm({ ...form, town: e.target.value })} placeholder="e.g. Nairobi — CBD pickup" /></label>
              <fieldset>
                <legend>Pay with</legend>
                <div className="pay-options">
                  {['M-Pesa', 'Card', 'Pay on delivery'].map((m) => (
                    <button key={m} type="button" className={form.method === m ? 'active' : ''} onClick={() => setForm({ ...form, method: m })}>{m}</button>
                  ))}
                </div>
              </fieldset>
              <div className="row total"><span>Total to pay</span><strong>{money(subtotal + (remaining > 0 ? 250 : 0))}</strong></div>
              <p className="muted small">{remaining > 0 ? 'Includes KSh 250 delivery. ' : 'Free delivery unlocked ✦ '}{form.method === 'M-Pesa' ? 'We\'ll send you an STK push right after you place the order.' : 'Nimo confirms every order personally on WhatsApp before payment.'}</p>
              <button className="btn btn-dark wide" onClick={placeOrder}>Place order ✦</button>
            </div>
          </div>
        </div>
      )}

      {/* ---------- order success ---------- */}
      {orderNo && (
        <div className="overlay" onClick={() => setOrderNo(null)}>
          <div className="modal success-modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Order confirmed">
            <p className="success-icon">✦</p>
            <h3>Asante sana{form.name ? `, ${form.name.split(' ')[0]}` : ''}!</h3>
            <p>Order <strong>{orderNo}</strong> is in. Nimo will WhatsApp you shortly to confirm delivery — usually within the hour.</p>
            <button className="btn btn-dark" onClick={() => setOrderNo(null)}>Keep shopping ♡</button>
          </div>
        </div>
      )}

      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  );
}

function ProductCard({ p, wished, onWish, onQuick, onAdd }: {
  p: Product; wished: boolean; onWish: () => void; onQuick: () => void; onAdd: () => void;
}) {
  const off = p.compareAt ? Math.round((1 - p.price / p.compareAt) * 100) : 0;
  return (
    <article className="card">
      <div className="card-media" onClick={onQuick}>
        <img src={p.image} alt={p.name} loading="lazy" />
        {p.badge && <span className="card-badge">{p.badge}</span>}
        {off > 0 && <span className="card-off">−{off}%</span>}
      </div>
      <button className={`wish-btn ${wished ? 'active' : ''}`} onClick={onWish} aria-label={wished ? 'Remove from wishlist' : 'Save to wishlist'}>{wished ? '♥' : '♡'}</button>
      <div className="card-body">
        <p className="card-brand">{p.brand} · {p.condition}</p>
        <h3 className="card-name" onClick={onQuick}>{p.name}</h3>
        <p className="card-sizes">Sizes {p.sizes.join(' · ')}</p>
        <div className="card-price">
          <strong>{money(p.price)}</strong>
          {p.compareAt && <s>{money(p.compareAt)}</s>}
        </div>
        <button className="btn btn-dark card-cta" onClick={onAdd}>
          {p.sizes.length === 1 ? 'Add to bag' : 'Choose size +'}
        </button>
      </div>
    </article>
  );
}

function QuickView({ p, wished, onWish, onClose, onAdd }: {
  p: Product; wished: boolean; onWish: () => void; onClose: () => void;
  onAdd: (size: string, qty: number) => void;
}) {
  const [sizeSel, setSizeSel] = useState(p.sizes.length === 1 ? p.sizes[0] : '');
  const [qty, setQty] = useState(1);
  const [error, setError] = useState('');
  const submit = () => {
    if (!sizeSel) { setError('Pick a size first, gorgeous ♡'); return; }
    onAdd(sizeSel, qty);
  };
  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal quick-modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-label={p.name}>
        <button className="icon-btn modal-close" onClick={onClose} aria-label="Close">✕</button>
        <div className="quick-media">
          <img src={p.image} alt={p.name} />
          {p.badge && <span className="card-badge">{p.badge}</span>}
        </div>
        <div className="quick-body">
          <p className="card-brand">{p.brand} · {p.condition}</p>
          <h3>{p.name}</h3>
          <div className="card-price big">
            <strong>{money(p.price)}</strong>
            {p.compareAt && <s>{money(p.compareAt)}</s>}
          </div>
          <p className="quick-blurb"><em>{p.blurb}</em></p>
          <p className="quick-detail">{p.detail}</p>

          <p className="field-label">Size {sizeSel && `— ${sizeSel}`}</p>
          <div className="size-row">
            {p.sizes.map((s) => (
              <button key={s} className={sizeSel === s ? 'active' : ''} onClick={() => { setSizeSel(s); setError(''); }}>{s}</button>
            ))}
          </div>
          <p className="size-tip">Between sizes? Size up for shoes, down for knitwear — or WhatsApp us, we'll measure it for you.</p>
          {error && <p className="field-error">{error}</p>}

          <div className="quick-actions">
            <div className="qty big-qty">
              <button onClick={() => setQty(Math.max(1, qty - 1))}>−</button><span>{qty}</span>
              <button onClick={() => setQty(qty + 1)}>+</button>
            </div>
            <button className="btn btn-dark grow" onClick={submit}>Add to bag · {money(p.price * qty)}</button>
            <button className={`wish-square ${wished ? 'active' : ''}`} onClick={onWish} aria-label="Toggle wishlist">{wished ? '♥' : '♡'}</button>
          </div>

          <details className="accordion"><summary>Delivery &amp; returns</summary>
            <p>Dispatched within 24h from Nairobi. Town delivery KSh 250 — free over KSh 5,000. Exchanges within 3 days if unworn with tags; Nimo covers the swap if we described it wrong.</p>
          </details>
          <details className="accordion"><summary>Condition &amp; authenticity</summary>
            <p>Every piece is inspected, cleaned and photographed by Nimo. Designer items are authenticated in person — extra photos available on WhatsApp before you pay.</p>
          </details>
        </div>
      </div>
    </div>
  );
}
