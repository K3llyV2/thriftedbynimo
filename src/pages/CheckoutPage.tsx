import { useState } from 'react';
import { PRODUCTS, money } from '../data/products';
import type { CartLine } from '../lib/types';
import { FREE_DELIVERY } from '../components/Modals';
import { go } from '../lib/router';

const byId = (id: string) => PRODUCTS.find((p) => p.id === id)!;
const DELIVERY_FEE = 250;

export default function CheckoutPage({ cart, onPlaceOrder, onQty }: {
  cart: CartLine[];
  onPlaceOrder: () => string;
  onQty: (key: string, qty: number) => void;
}) {
  const [form, setForm] = useState({ name: '', phone: '', town: '', method: 'M-Pesa' });
  const [orderNo, setOrderNo] = useState<string | null>(null);
  const [error, setError] = useState('');

  const subtotal = cart.reduce((s, l) => s + byId(l.productId).price * l.qty, 0);
  const delivery = subtotal >= FREE_DELIVERY || subtotal === 0 ? 0 : DELIVERY_FEE;
  const total = subtotal + delivery;

  if (orderNo) {
    return (
      <main className="section">
        <div className="success-panel">
          <p className="success-icon">✦</p>
          <h1>Asante sana{form.name ? `, ${form.name.split(' ')[0]}` : ''}!</h1>
          <p>Order <strong>{orderNo}</strong> is in. Nimo will WhatsApp you shortly to confirm delivery — usually within the hour.</p>
          <button className="btn btn-dark" onClick={() => go('/shop')}>Keep shopping ♡</button>
        </div>
      </main>
    );
  }

  if (cart.length === 0) {
    return (
      <main className="section">
        <div className="empty">
          <p className="empty-icon">👜</p>
          <h3>Your bag is empty</h3>
          <p>Add something pretty first — new pieces land every Friday.</p>
          <button className="btn btn-dark" onClick={() => go('/shop')}>Shop the drop</button>
        </div>
      </main>
    );
  }

  const place = () => {
    if (!form.name.trim() || !form.phone.trim() || !form.town.trim()) {
      setError('Please add your name, phone and town ♡');
      return;
    }
    setOrderNo(onPlaceOrder());
  };

  return (
    <main className="section checkout-page">
      <nav className="crumbs"><a href="#/" onClick={(e) => { e.preventDefault(); go('/'); }}>Home</a> <span>/</span> <span>Checkout</span></nav>
      <h1 className="page-title">Checkout ♡</h1>

      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={(e) => { e.preventDefault(); place(); }}>
          <h2>Your details</h2>
          <label>Your name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Amina Lee" /></label>
          <label>Phone (M-Pesa)<input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="07XX XXX XXX" inputMode="tel" /></label>
          <label>Delivery town / pickup point<input value={form.town} onChange={(e) => setForm({ ...form, town: e.target.value })} placeholder="e.g. Nairobi — CBD pickup" /></label>
          <fieldset>
            <legend>Pay with</legend>
            <div className="pay-options">
              {['M-Pesa', 'Card', 'Pay on delivery'].map((m) => (
                <button key={m} type="button" className={form.method === m ? 'active' : ''} onClick={() => setForm({ ...form, method: m })}>{m}</button>
              ))}
            </div>
          </fieldset>
          <p className="muted small">
            {form.method === 'M-Pesa'
              ? 'We\'ll send you an STK push right after you place the order.'
              : 'Nimo confirms every order personally on WhatsApp before payment.'}
          </p>
          {error && <p className="field-error">{error}</p>}
          <button className="btn btn-dark wide" type="submit">Place order · {money(total)} ✦</button>
          <p className="checkout-secure">Secure checkout · Easy 3-day exchanges · Authenticity guaranteed</p>
        </form>

        <aside className="checkout-summary">
          <h2>Order summary</h2>
          <ul>
            {cart.map((l) => {
              const p = byId(l.productId);
              return (
                <li key={l.key}>
                  <img src={p.image} alt={p.name} />
                  <div className="sum-info">
                    <strong>{p.name}</strong>
                    <span>{p.brand} · Size {l.size}</span>
                    <div className="qty">
                      <button type="button" onClick={() => onQty(l.key, l.qty - 1)}>−</button><span>{l.qty}</span>
                      <button type="button" onClick={() => onQty(l.key, l.qty + 1)}>+</button>
                    </div>
                  </div>
                  <strong>{money(p.price * l.qty)}</strong>
                </li>
              );
            })}
          </ul>
          <div className="row"><span>Subtotal</span><span>{money(subtotal)}</span></div>
          <div className="row"><span>Delivery</span><span>{delivery === 0 ? 'Free ✦' : money(delivery)}</span></div>
          {delivery > 0 && <p className="muted small">Add {money(FREE_DELIVERY - subtotal)} more for free delivery.</p>}
          <div className="row total"><span>Total</span><strong>{money(total)}</strong></div>
        </aside>
      </div>
    </main>
  );
}
