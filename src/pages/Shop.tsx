import { useMemo, useState } from 'react';
import { PRODUCTS, CATEGORIES, BRANDS, type Product, type Category } from '../data/products';
import type { ShopActions } from '../lib/types';
import ProductCard from '../components/ProductCard';
import { go } from '../lib/router';

type View = '' | 'new' | 'best' | 'gift';

const VIEW_COPY: Record<string, { title: string; sub: string }> = {
  gift: { title: 'Gift Guide', sub: 'Pretty things that are ready to give — by budget, because kind gifting should be easy.' },
  best: { title: 'Best Sellers', sub: 'The pieces our girls reach for again and again.' },
  new: { title: 'New In', sub: 'Fresh from Friday\'s drop — when they\'re gone, they\'re gone.' },
};

export default function Shop({ params, actions }: { params: URLSearchParams; actions: ShopActions }) {
  const view = (params.get('view') || '') as View;
  const [category, setCategory] = useState<'All' | Category>((params.get('cat') as Category) || 'All');
  const [brand, setBrand] = useState(params.get('brand') || 'All brands');
  const [size, setSize] = useState('Any size');
  const [sort, setSort] = useState('featured');
  const [query, setQuery] = useState(params.get('q') || '');
  const [band, setBand] = useState('all');
  const [filtersOpen, setFiltersOpen] = useState(false);

  const allSizes = useMemo(() => Array.from(new Set(PRODUCTS.flatMap((p) => p.sizes))).sort(), []);

  const filtered = useMemo(() => {
    let list = PRODUCTS.filter((p) => {
      if (view === 'new' && !p.isNew) return false;
      if (view === 'best' && !p.bestSeller) return false;
      if (category !== 'All' && p.category !== category) return false;
      if (brand !== 'All brands' && p.brand !== brand) return false;
      if (size !== 'Any size' && !p.sizes.includes(size)) return false;
      if (view === 'gift') {
        if (band === 'under2k' && p.price >= 2000) return false;
        if (band === 'mid' && (p.price < 2000 || p.price > 6000)) return false;
        if (band === 'premium' && p.price <= 6000) return false;
      }
      if (query && !`${p.name} ${p.brand} ${p.category} ${p.blurb}`.toLowerCase().includes(query.toLowerCase())) return false;
      return true;
    });
    if (sort === 'price-low') list = [...list].sort((a, b) => a.price - b.price);
    if (sort === 'price-high') list = [...list].sort((a, b) => b.price - a.price);
    if (sort === 'new') list = [...list].sort((a, b) => Number(b.isNew ?? false) - Number(a.isNew ?? false));
    if (sort === 'featured') list = [...list].sort((a, b) => Number(b.bestSeller ?? false) - Number(a.bestSeller ?? false));
    return list;
  }, [view, category, brand, size, sort, query, band]);

  const head = VIEW_COPY[view] || {
    title: category !== 'All' ? category : query ? `Results for “${query}”` : 'Shop All',
    sub: 'Hand-picked, checked and cleaned by Nimo — new pieces every Friday.',
  };

  const clearAll = () => { setCategory('All'); setBrand('All brands'); setSize('Any size'); setQuery(''); setBand('all'); };

  const cardProps = {
    wished: false, // replaced per-card below via wrapper
    onWish: actions.toggleWish,
    onQuick: (p: Product) => actions.openQuick(p.id),
    onAdd: (p: Product) => (p.sizes.length === 1 ? actions.addToCart(p.id, p.sizes[0]) : actions.openQuick(p.id)),
  };

  return (
    <main className="section shop-page">
      <nav className="crumbs">
        <a href="#/" onClick={(e) => { e.preventDefault(); go('/'); }}>Home</a> <span>/</span> <span>{head.title}</span>
      </nav>
      <div className="shop-head">
        <div>
          <p className="eyebrow">Thrifted by Nimo</p>
          <h1>{head.title}</h1>
          <p className="shop-sub">{head.sub}</p>
        </div>
        <span className="result-count">{filtered.length} piece{filtered.length === 1 ? '' : 's'}</span>
      </div>

      {view === 'gift' && (
        <div className="cat-tabs gift-bands">
          {[
            ['all', 'All gifts'], ['under2k', 'Under KSh 2,000'], ['mid', 'KSh 2,000 – 6,000'], ['premium', 'Premium over KSh 6,000'],
          ].map(([v, label]) => (
            <button key={v} className={band === v ? 'active' : ''} onClick={() => setBand(v)}>{label}</button>
          ))}
        </div>
      )}

      <button className="btn btn-outline filters-toggle" onClick={() => setFiltersOpen(!filtersOpen)}>
        {filtersOpen ? 'Hide filters ✕' : 'Show filters ♡'}
      </button>

      <div className="shop-layout">
        <aside className={`filters-panel ${filtersOpen ? 'open' : ''}`}>
          <div className="filter-group">
            <h4>Category</h4>
            {CATEGORIES.map((c) => (
              <button key={c} className={`filter-link ${category === c ? 'active' : ''}`} onClick={() => setCategory(c)}>
                {c} <span>{c === 'All' ? PRODUCTS.length : PRODUCTS.filter((p) => p.category === c).length}</span>
              </button>
            ))}
          </div>
          <div className="filter-group">
            <h4>Brand</h4>
            {BRANDS.map((b) => (
              <button key={b} className={`filter-link ${brand === b ? 'active' : ''}`} onClick={() => setBrand(b)}>
                {b} <span>{b === 'All brands' ? PRODUCTS.length : PRODUCTS.filter((p) => p.brand === b).length}</span>
              </button>
            ))}
          </div>
          <div className="filter-group">
            <h4>Size</h4>
            <div className="size-row small">
              <button className={size === 'Any size' ? 'active' : ''} onClick={() => setSize('Any size')}>Any</button>
              {allSizes.map((s) => (
                <button key={s} className={size === s ? 'active' : ''} onClick={() => setSize(s)}>{s}</button>
              ))}
            </div>
          </div>
          <div className="filter-group">
            <h4>Search</h4>
            <input className="filter-search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Try ‘heels’ or ‘tote’…" />
          </div>
          <button className="text-link" onClick={clearAll}>Clear all filters ✕</button>
          <div className="filter-help">
            <strong>Can't find your size?</strong>
            <p>WhatsApp us — new pieces land every Friday and we happily hunt for you.</p>
          </div>
        </aside>

        <div>
          <div className="shop-toolbar">
            <span className="muted">{query && <>Showing results for <strong>“{query}”</strong> · </>}{filtered.length} pieces</span>
            <label>Sort
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="featured">Featured</option>
                <option value="new">Newest first</option>
                <option value="price-low">Price: low to high</option>
                <option value="price-high">Price: high to low</option>
              </select>
            </label>
          </div>

          {filtered.length === 0 ? (
            <div className="empty">
              <p className="empty-icon">♡</p>
              <h3>Nothing matches those filters — yet</h3>
              <p>New pieces land every Friday. Clear the filters, or pop us a WhatsApp and we'll hunt for it for you.</p>
              <button className="btn btn-dark" onClick={clearAll}>Show everything</button>
            </div>
          ) : (
            <div className="product-grid shop-grid">
              {filtered.map((p) => (
                <ProductCard key={p.id} p={p} {...cardProps} wished={actions.wishlist.includes(p.id)} />
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
