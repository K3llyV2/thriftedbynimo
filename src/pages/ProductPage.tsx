import { useMemo, useState } from 'react';
import { PRODUCTS, money, type Product } from '../data/products';
import type { ShopActions } from '../lib/types';
import ProductCard from '../components/ProductCard';
import { go } from '../lib/router';

export default function ProductPage({ id, actions, onBuyNow }: {
  id: string;
  actions: ShopActions;
  onBuyNow: (p: Product, size: string, qty: number) => void;
}) {
  const p = PRODUCTS.find((x) => x.id === id);
  const [sizeSel, setSizeSel] = useState(p && p.sizes.length === 1 ? p.sizes[0] : '');
  const [qty, setQty] = useState(1);
  const [error, setError] = useState('');

  const related = useMemo(() => {
    if (!p) return [];
    const same = PRODUCTS.filter((x) => x.id !== p.id && x.category === p.category);
    const fill = PRODUCTS.filter((x) => x.id !== p.id && x.category !== p.category && x.bestSeller);
    return [...same, ...fill].slice(0, 4);
  }, [p]);

  if (!p) {
    return (
      <main className="section">
        <div className="empty">
          <p className="empty-icon">♡</p>
          <h3>This piece has found a new home</h3>
          <p>It may have sold, or the link went wandering. New pieces land every Friday — come see what's fresh.</p>
          <button className="btn btn-dark" onClick={() => go('/shop')}>Shop what's in stock</button>
        </div>
      </main>
    );
  }

  const wished = actions.wishlist.includes(p.id);
  const off = p.compareAt ? Math.round((1 - p.price / p.compareAt) * 100) : 0;
  const needSize = () => {
    if (!sizeSel) { setError('Pick a size first, gorgeous ♡'); return false; }
    return true;
  };

  return (
    <main className="section product-page">
      <nav className="crumbs">
        <a href="#/" onClick={(e) => { e.preventDefault(); go('/'); }}>Home</a> <span>/</span>{' '}
        <a href={'#/shop?cat=' + p.category} onClick={(e) => { e.preventDefault(); go('/shop?cat=' + p.category); }}>{p.category}</a> <span>/</span> <span>{p.name}</span>
      </nav>

      <div className="pdp">
        <div className="pdp-media">
          <img src={p.image} alt={p.name} />
          {p.badge && <span className="card-badge">{p.badge}</span>}
          {off > 0 && <span className="card-off">−{off}%</span>}
        </div>

        <div className="pdp-body">
          <p className="card-brand">{p.brand} · {p.condition}</p>
          <h1>{p.name}</h1>
          <div className="card-price big">
            <strong>{money(p.price)}</strong>
            {p.compareAt && <s>{money(p.compareAt)}</s>}
            {off > 0 && <span className="save-tag">You save {money(p.compareAt! - p.price)}</span>}
          </div>
          <p className="quick-blurb"><em>{p.blurb}</em></p>

          <p className="field-label">Size {sizeSel && `— ${sizeSel}`}</p>
          <div className="size-row">
            {p.sizes.map((s) => (
              <button key={s} className={sizeSel === s ? 'active' : ''} onClick={() => { setSizeSel(s); setError(''); }}>{s}</button>
            ))}
          </div>
          <p className="size-tip">Between sizes? Size up for shoes, down for knitwear — or WhatsApp us and we'll measure it for you.</p>
          {error && <p className="field-error">{error}</p>}

          <div className="quick-actions">
            <div className="qty big-qty">
              <button onClick={() => setQty(Math.max(1, qty - 1))}>−</button><span>{qty}</span>
              <button onClick={() => setQty(qty + 1)}>+</button>
            </div>
            <button className="btn btn-dark grow" onClick={() => { if (needSize()) actions.addToCart(p.id, sizeSel, qty); }}>
              Add to bag · {money(p.price * qty)}
            </button>
            <button className={`wish-square ${wished ? 'active' : ''}`} onClick={() => actions.toggleWish(p.id)} aria-label="Toggle wishlist">{wished ? '♥' : '♡'}</button>
          </div>
          <button className="btn btn-outline wide" onClick={() => { if (needSize()) onBuyNow(p, sizeSel, qty); }}>Buy now →</button>

          <ul className="pdp-trust">
            <li>✓ Inspected &amp; cleaned by Nimo</li>
            <li>✓ Dispatched within 24h · free town delivery over KSh 5,000</li>
            <li>✓ Easy 3-day exchanges if unworn</li>
          </ul>

          <details className="accordion" open><summary>Description</summary>
            <p>{p.detail}</p>
          </details>
          <details className="accordion"><summary>Delivery &amp; returns</summary>
            <p>Dispatched within 24h from Nairobi. Town delivery KSh 250 — free over KSh 5,000. Exchanges within 3 days if unworn with tags; Nimo covers the swap if we described it wrong.</p>
          </details>
          <details className="accordion"><summary>Condition &amp; authenticity</summary>
            <p>Every piece is inspected, cleaned and photographed by Nimo. Designer items are authenticated in person — extra photos available on WhatsApp before you pay.</p>
          </details>
        </div>
      </div>

      <section className="related">
        <div className="section-head">
          <div><p className="eyebrow">Complete the look</p><h2>You may also like</h2></div>
          <button className="text-link" onClick={() => go('/shop?cat=' + p.category)}>More {p.category.toLowerCase()} →</button>
        </div>
        <div className="product-grid">
          {related.map((r) => (
            <ProductCard key={r.id} p={r} wished={actions.wishlist.includes(r.id)}
              onWish={actions.toggleWish}
              onQuick={(prod) => actions.openQuick(prod.id)}
              onAdd={(prod) => (prod.sizes.length === 1 ? actions.addToCart(prod.id, prod.sizes[0]) : actions.openQuick(prod.id))} />
          ))}
        </div>
      </section>
    </main>
  );
}
