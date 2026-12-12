import { useEffect, useState } from 'react';
import { PRODUCTS, money, STORY_IMAGE, type Product } from '../data/products';
import { go } from '../lib/router';

/** Rotating index hook for the changing catalogue pictures. */
function useRotate(count: number, ms = 3500, offset = 0) {
  const [i, setI] = useState(offset % Math.max(count, 1));
  const [manual, setManual] = useState(0);
  useEffect(() => {
    if (count <= 1) return;
    const t = setInterval(() => setI((v) => (v + 1) % count), ms);
    return () => clearInterval(t);
  }, [count, ms, manual]);
  const jump = (n: number) => { setI(((n % count) + count) % count); setManual((m) => m + 1); };
  return [i, jump] as const;
}

const catalogue = PRODUCTS.map((p) => p.image);
const hottest: Product[] = PRODUCTS.filter((p) => p.bestSeller);

interface CatTile { label: string; img: string; to: string; }
const CAT_TILES: CatTile[] = [
  { label: 'Heels', img: 'images/heels-pink.jpg', to: '/shop?cat=Shoes&q=heels' },
  { label: 'Sneakers', img: 'images/sneakers.jpg', to: '/shop?cat=Shoes&q=sneaker' },
  { label: 'Dresses', img: 'images/dress-pink.jpg', to: '/shop?cat=Clothing&q=dress' },
  { label: 'Knitwear', img: 'images/knit.jpg', to: '/shop?cat=Clothing&q=knit' },
  { label: 'Denim', img: 'images/denim.jpg', to: '/shop?cat=Clothing&q=denim' },
  { label: 'Totes', img: 'images/bag.jpg', to: '/shop?cat=Bags&q=tote' },
  { label: 'Bags', img: 'images/bag-pink.jpg', to: '/shop?cat=Bags' },
  { label: 'Skirts', img: 'images/skirt.jpg', to: '/shop?cat=Clothing&q=skirt' },
  { label: 'Boots', img: 'images/boots.jpg', to: '/shop?cat=Shoes&q=boot' },
  { label: 'Accessories', img: 'images/sunglasses.jpg', to: '/shop?cat=Accessories' },
];

function MosaicTile({ offset, interval }: { offset: number; interval: number }) {
  const [idx] = useRotate(catalogue.length, interval, offset);
  return (
    <div className="mosaic-tile">
      {catalogue.map((src, i) => (
        <img key={src + i} src={src} alt="" loading={i === idx ? 'eager' : 'lazy'}
          className={i === idx ? 'show' : ''} />
      ))}
    </div>
  );
}

export default function Home() {
  const [hotIdx, jumpHot] = useRotate(hottest.length, 4200, 0);
  const hot = hottest[hotIdx % hottest.length];

  return (
    <main>
      {/* ===== Sézane-style hero: Gift Guide mosaic + Hottest in stock ===== */}
      <section className="sez-hero">
        <div className="gift-mosaic" onClick={() => go('/shop?view=gift')} role="button" aria-label="Gift guide — shop gifts">
          <MosaicTile offset={0} interval={3400} />
          <MosaicTile offset={3} interval={4100} />
          <MosaicTile offset={6} interval={3000} />
          <MosaicTile offset={9} interval={4600} />
          <MosaicTile offset={2} interval={3800} />
          <div className="hero-tile-label">
            <span className="hero-tile-title">Gift Guide</span>
            <span className="hero-tile-sub">thoughtful pieces from the current drop ♡</span>
          </div>
        </div>

        <div className="hot-panel">
          {hottest.map((p, i) => (
            <img key={p.id} src={p.image} alt={p.name} className={i === hotIdx ? 'show' : ''} loading="lazy" />
          ))}
          <div className="hot-label">
            <span className="eyebrow eyebrow-light">Hottest in stock</span>
            <h2>{hot.name}</h2>
            <p>{hot.brand} · {money(hot.price)}{hot.compareAt && <s> {money(hot.compareAt)}</s>}</p>
            <button className="btn btn-light" onClick={() => go('/product/' + hot.id)}>Shop now →</button>
          </div>
          <div className="hot-dots">
            {hottest.map((p, i) => (
              <button key={p.id} className={i === hotIdx ? 'active' : ''} onClick={() => jumpHot(i)} aria-label={'Show ' + p.name} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== Categories mosaic (Sézane 5 × 2) ===== */}
      <section className="cat-mosaic" aria-label="Shop by category">
        {CAT_TILES.map((t) => (
          <button key={t.label} className="cat-tile" onClick={() => go(t.to)}>
            <img src={t.img} alt={t.label} loading="lazy" />
            <span>{t.label}</span>
          </button>
        ))}
      </section>

      {/* ===== Three edits ===== */}
      <section className="edits-row">
        <button className="edit-tile" onClick={() => go('/shop?view=new')}>
          <img src="images/heels-pink.jpg" alt="New in" loading="lazy" />
          <span>New In ✦<small>fresh from Friday's drop</small></span>
        </button>
        <button className="edit-tile" onClick={() => go('/shop?view=best')}>
          <img src="images/bag.jpg" alt="Best sellers" loading="lazy" />
          <span>Best Sellers<small>the pieces girls re-order</small></span>
        </button>
        <button className="edit-tile" onClick={() => go('/shop?view=gift')}>
          <img src="images/bag-pink.jpg" alt="Gift guide" loading="lazy" />
          <span>Gift Guide<small>pretty things, ready to give</small></span>
        </button>
      </section>

      {/* ===== Our story banner ===== */}
      <section className="story-banner">
        <img src={STORY_IMAGE} alt="Inside Nimo's boutique rail" loading="lazy" />
        <div className="story-banner-copy">
          <h2>Our Story</h2>
          <p>Every piece chosen, checked and cleaned like it's for me — discover how Thrifted by Nimo began.</p>
          <button className="story-link" onClick={() => go('/story')}>Discover →</button>
        </div>
      </section>
    </main>
  );
}
