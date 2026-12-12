import { useState } from 'react';
import type { Product } from '../data/products';
import { money, PRODUCTS } from '../data/products';
import type { CartLine } from '../lib/types';
import { go } from '../lib/router';

const byId = (id: string) => PRODUCTS.find((p) => p.id === id)!;
export const FREE_DELIVERY = 5000;

/* ---------------- Quick view (Sézane quick-shop pop-in) ---------------- */
export function QuickView({ p, wished, onWish, onClose, onAdd }: {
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
        <div className="quick-media" onClick={() => { onClose(); go('/product/' + p.id); }}>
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
          <button className="text-link" onClick={() => { onClose(); go('/product/' + p.id); }}>View full details →</button>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Cart drawer ---------------- */
export function CartDrawer({ cart, onClose, onQty, onCheckout }: {
  cart: CartLine[];
  onClose: () => void;
  onQty: (key: string, qty: number) => void;
  onCheckout: () => void;
}) {
  const count = cart.reduce((s, l) => s + l.qty, 0);
  const subtotal = cart.reduce((s, l) => s + byId(l.productId).price * l.qty, 0);
  const remaining = Math.max(0, FREE_DELIVERY - subtotal);
  return (
    <div className="overlay" onClick={onClose}>
      <aside className="drawer" onClick={(e) => e.stopPropagation()} aria-label="Shopping bag">
        <header>
          <h3>Your bag {count > 0 && `(${count})`}</h3>
          <button className="icon-btn" onClick={onClose} aria-label="Close bag">✕</button>
        </header>
        {cart.length === 0 ? (
          <div className="bag-empty">
            <p className="empty-icon">👜</p>
            <p>Your bag is feeling shy.<br />Add something pretty.</p>
            <button className="btn btn-dark" onClick={() => { onClose(); go('/shop'); }}>Start shopping</button>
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
                    <img src={p.image} alt={p.name} onClick={() => { onClose(); go('/product/' + p.id); }} style={{ cursor: 'pointer' }} />
                    <div className="line-info">
                      <strong>{p.name}</strong>
                      <span>{p.brand} · Size {l.size}</span>
                      <div className="qty">
                        <button onClick={() => onQty(l.key, l.qty - 1)}>−</button>
                        <span>{l.qty}</span>
                        <button onClick={() => onQty(l.key, l.qty + 1)}>+</button>
                      </div>
                    </div>
                    <div className="line-end">
                      <strong>{money(p.price * l.qty)}</strong>
                      <button className="remove" onClick={() => onQty(l.key, 0)}>Remove</button>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="bag-foot">
              <div className="row"><span>Subtotal</span><strong>{money(subtotal)}</strong></div>
              <div className="row muted"><span>Delivery</span><span>{remaining > 0 ? 'Calculated at checkout' : 'Free ✦'}</span></div>
              <button className="btn btn-dark wide" onClick={onCheckout}>Checkout →</button>
              <button className="text-link center-block" onClick={onClose}>or keep shopping</button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
