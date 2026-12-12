import { useState } from 'react';
import { go } from '../lib/router';

interface Props {
  cartCount: number;
  wishCount: number;
  onCart: () => void;
}

/* V1 header: nav left, "Thrifted by Nimo" wordmark centred, actions right —
   kept on every page. */
const NAV: { label: string; to: string }[] = [
  { label: 'New In', to: '/shop?view=new' },
  { label: 'Shoes', to: '/shop?cat=Shoes' },
  { label: 'Clothing', to: '/shop?cat=Clothing' },
  { label: 'Bags', to: '/shop?cat=Bags' },
  { label: 'Our Story', to: '/story' },
];

export default function Header({ cartCount, wishCount, onCart }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState('');

  const navTo = (to: string) => { setMenuOpen(false); go(to); };
  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchOpen(false);
    go('/shop?q=' + encodeURIComponent(q.trim()));
  };

  return (
    <>
      <div className="topbar">✦ New drops every Friday ✦ Free delivery in town on orders over KSh 5,000 ✦</div>
      <header className="header">
        <nav className={`main-nav ${menuOpen ? 'open' : ''}`}>
          {NAV.map((n) => (
            <a key={n.label} href={'#' + n.to} onClick={(e) => { e.preventDefault(); navTo(n.to); }}>{n.label}</a>
          ))}
        </nav>
        <a className="logo" href="#/" onClick={(e) => { e.preventDefault(); setMenuOpen(false); go('/'); }}>
          Thrifted <em>by</em> Nimo
        </a>
        <div className="header-actions">
          <button className="icon-btn" onClick={() => setSearchOpen(!searchOpen)} aria-label="Search">⌕</button>
          <button className="icon-btn" onClick={() => go('/wishlist')} aria-label="Wishlist">
            ♡{wishCount > 0 && <span className="count-dot">{wishCount}</span>}
          </button>
          <button className="icon-btn" onClick={onCart} aria-label="Bag">
            👜{cartCount > 0 && <span className="count-dot">{cartCount}</span>}
          </button>
          <button className="icon-btn burger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">☰</button>
        </div>
      </header>
      {searchOpen && (
        <form className="search-bar" onSubmit={submitSearch}>
          <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search heels, tote, cardigan, SHEIN…" />
          <button type="submit">Search ✦</button>
        </form>
      )}
    </>
  );
}
