import { useEffect, useMemo, useState } from 'react';
import { PRODUCTS, type Product } from './data/products';
import { useRoute, go } from './lib/router';
import type { CartLine, ShopActions } from './lib/types';
import Header from './components/Header';
import Footer from './components/Footer';
import { QuickView, CartDrawer } from './components/Modals';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductPage from './pages/ProductPage';
import Story from './pages/Story';
import CheckoutPage from './pages/CheckoutPage';
import WishlistPage from './pages/Wishlist';

const load = <T,>(k: string, fallback: T): T => {
  try { const v = localStorage.getItem(k); return v ? (JSON.parse(v) as T) : fallback; }
  catch { return fallback; }
};
const save = (k: string, v: unknown) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } };

const TITLES: Record<string, string> = {
  home: 'Thrifted by Nimo ✦ Pre-loved, Premium, Pink',
  shop: 'Shop ✦ Thrifted by Nimo',
  story: 'Our Story ✦ Thrifted by Nimo',
  checkout: 'Checkout ✦ Thrifted by Nimo',
  wishlist: 'Wishlist ♡ Thrifted by Nimo',
  product: 'Thrifted by Nimo',
  notfound: 'Not found ✦ Thrifted by Nimo',
};

export default function App() {
  const route = useRoute();
  const [cart, setCart] = useState<CartLine[]>(() => load('nimo-cart', []));
  const [wishlist, setWishlist] = useState<string[]>(() => load('nimo-wishlist', []));
  const [quick, setQuick] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState('');

  useEffect(() => save('nimo-cart', cart), [cart]);
  useEffect(() => save('nimo-wishlist', wishlist), [wishlist]);
  useEffect(() => {
    document.body.style.overflow = cartOpen || quick ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [cartOpen, quick]);
  useEffect(() => {
    const p = route.name === 'product' ? PRODUCTS.find((x) => x.id === route.param) : undefined;
    document.title = p ? `${p.name} ✦ Thrifted by Nimo` : (TITLES[route.name] || TITLES.home);
  }, [route]);

  const showToast = (msg: string) => { setToast(msg); window.setTimeout(() => setToast(''), 2600); };

  const addToCart = (productId: string, size: string, qty = 1, openBag = true) => {
    const key = `${productId}__${size}`;
    setCart((c) => {
      const found = c.find((l) => l.key === key);
      if (found) return c.map((l) => (l.key === key ? { ...l, qty: l.qty + qty } : l));
      return [...c, { key, productId, size, qty }];
    });
    const p = PRODUCTS.find((x) => x.id === productId);
    showToast(`Added to your bag ✦ ${p?.name ?? ''}`);
    if (openBag) setCartOpen(true);
  };
  const toggleWish = (id: string) => {
    const has = wishlist.includes(id);
    setWishlist((w) => (has ? w.filter((x) => x !== id) : w.concat(id)));
    showToast(has ? 'Removed from wishlist' : 'Saved to wishlist ♡');
  };
  const setQty = (key: string, qty: number) =>
    setCart((c) => (qty <= 0 ? c.filter((l) => l.key !== key) : c.map((l) => (l.key === key ? { ...l, qty } : l))));

  const actions: ShopActions = useMemo(() => ({
    addToCart,
    toggleWish,
    wishlist,
    openQuick: (id: string) => setQuick(PRODUCTS.find((p) => p.id === id) ?? null),
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }), [wishlist, cart]);

  const cartCount = cart.reduce((s, l) => s + l.qty, 0);

  return (
    <div className="site">
      <Header cartCount={cartCount} wishCount={wishlist.length} onCart={() => setCartOpen(true)} />

      {route.name === 'home' && <Home actions={actions} />}
      {route.name === 'shop' && <Shop key={route.raw} params={route.params} actions={actions} />}
      {route.name === 'product' && (
        <ProductPage
          key={route.param}
          id={route.param || ''}
          actions={actions}
          onBuyNow={(p, size, qty) => { addToCart(p.id, size, qty, false); go('/checkout'); }}
        />
      )}
      {route.name === 'story' && <Story />}
      {route.name === 'wishlist' && <WishlistPage actions={actions} />}
      {route.name === 'checkout' && (
        <CheckoutPage cart={cart} onQty={setQty}
          onPlaceOrder={() => { setCart([]); return 'TN-' + Math.floor(1000 + Math.random() * 9000); }} />
      )}
      {route.name === 'notfound' && (
        <main className="section">
          <div className="empty">
            <p className="empty-icon">✦</p>
            <h3>That page took a little detour</h3>
            <p>The piece or page you're looking for isn't here — but plenty of pretty things are.</p>
            <button className="btn btn-dark" onClick={() => go('/shop')}>Back to the shop</button>
          </div>
        </main>
      )}

      <Footer />

      {quick && (
        <QuickView p={quick} wished={wishlist.includes(quick.id)} onWish={() => toggleWish(quick.id)}
          onClose={() => setQuick(null)}
          onAdd={(sizeSel, qty) => { addToCart(quick.id, sizeSel, qty, false); setQuick(null); setCartOpen(true); }} />
      )}
      {cartOpen && (
        <CartDrawer cart={cart} onClose={() => setCartOpen(false)} onQty={setQty}
          onCheckout={() => { setCartOpen(false); go('/checkout'); }} />
      )}
      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  );
}
