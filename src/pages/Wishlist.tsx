import { PRODUCTS } from '../data/products';
import type { ShopActions } from '../lib/types';
import ProductCard from '../components/ProductCard';
import { go } from '../lib/router';

export default function WishlistPage({ actions }: { actions: ShopActions }) {
  const items = PRODUCTS.filter((p) => actions.wishlist.includes(p.id));
  return (
    <main className="section">
      <nav className="crumbs"><a href="#/" onClick={(e) => { e.preventDefault(); go('/'); }}>Home</a> <span>/</span> <span>Wishlist</span></nav>
      <div className="shop-head">
        <div>
          <p className="eyebrow">Saved by you</p>
          <h1>Your wishlist ♡</h1>
          <p className="shop-sub">Pieces you loved, in one place. Thrifted gems are one of one — don't wait too long.</p>
        </div>
      </div>
      {items.length === 0 ? (
        <div className="empty">
          <p className="empty-icon">♡</p>
          <h3>Nothing saved yet</h3>
          <p>Tap the ♡ on any piece and it will wait for you right here.</p>
          <button className="btn btn-dark" onClick={() => go('/shop')}>Find something to love</button>
        </div>
      ) : (
        <div className="product-grid">
          {items.map((p) => (
            <ProductCard key={p.id} p={p} wished
              onWish={actions.toggleWish}
              onQuick={(prod) => actions.openQuick(prod.id)}
              onAdd={(prod) => (prod.sizes.length === 1 ? actions.addToCart(prod.id, prod.sizes[0]) : actions.openQuick(prod.id))} />
          ))}
        </div>
      )}
    </main>
  );
}
