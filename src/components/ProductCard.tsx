import type { Product } from '../data/products';
import { money } from '../data/products';
import { go } from '../lib/router';

interface Props {
  p: Product;
  wished: boolean;
  onWish: (id: string) => void;
  onQuick: (p: Product) => void;
  onAdd: (p: Product) => void;
}

export default function ProductCard({ p, wished, onWish, onQuick, onAdd }: Props) {
  const off = p.compareAt ? Math.round((1 - p.price / p.compareAt) * 100) : 0;
  const open = () => go('/product/' + p.id);
  return (
    <article className="card">
      <div className="card-media" onClick={open}>
        <img src={p.image} alt={p.name} loading="lazy" />
        {p.badge && <span className="card-badge">{p.badge}</span>}
        {off > 0 && <span className="card-off">−{off}%</span>}
      </div>
      <button className={`wish-btn ${wished ? 'active' : ''}`} onClick={() => onWish(p.id)} aria-label={wished ? 'Remove from wishlist' : 'Save to wishlist'}>{wished ? '♥' : '♡'}</button>
      <div className="card-body">
        <p className="card-brand">{p.brand} · {p.condition}</p>
        <h3 className="card-name" onClick={open}>{p.name}</h3>
        <p className="card-sizes">Sizes {p.sizes.join(' · ')}</p>
        <div className="card-price">
          <strong>{money(p.price)}</strong>
          {p.compareAt && <s>{money(p.compareAt)}</s>}
        </div>
        <button className="btn btn-dark card-cta" onClick={() => onAdd(p)}>
          {p.sizes.length === 1 ? 'Add to bag' : 'Choose size +'}
        </button>
      </div>
    </article>
  );
}
