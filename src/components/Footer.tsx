import { useState } from 'react';
import { go } from '../lib/router';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  return (
    <footer className="footer footer-sez">
      <div className="footer-logo footer-logo-sez">Thrifted <em>by</em> Nimo</div>

      <div className="footer-cols footer-cols-sez">
        <div>
          <h4>Help</h4>
          <a href="#/story" onClick={(e) => { e.preventDefault(); go('/story'); }}>Delivery &amp; returns</a>
          <a href="#/story" onClick={(e) => { e.preventDefault(); go('/story'); }}>Size help</a>
          <a href="#/story" onClick={(e) => { e.preventDefault(); go('/story'); }}>FAQs &amp; contact</a>
          <a href="https://wa.me/254700000000" target="_blank" rel="noreferrer">WhatsApp</a>
          <a href="https://m.me/" target="_blank" rel="noreferrer">Messenger</a>
        </div>
        <div>
          <h4>Follow us</h4>
          <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
          <a href="https://tiktok.com" target="_blank" rel="noreferrer">TikTok</a>
          <a href="https://pinterest.com" target="_blank" rel="noreferrer">Pinterest</a>
        </div>
        <div>
          <h4>About us</h4>
          <a href="#/story" onClick={(e) => { e.preventDefault(); go('/story'); }}>Who are we?</a>
          <a href="#/shop?view=new" onClick={(e) => { e.preventDefault(); go('/shop?view=new'); }}>New drops</a>
          <a href="#/shop?view=best" onClick={(e) => { e.preventDefault(); go('/shop?view=best'); }}>Best sellers</a>
          <a href="#/shop?view=gift" onClick={(e) => { e.preventDefault(); go('/shop?view=gift'); }}>Gift guide</a>
        </div>
        <div>
          <h4>Legal notices</h4>
          <span>Thrifted pieces may show gentle wear — always photographed honestly.</span>
          <span>Designer authenticity guaranteed or your money back.</span>
        </div>
      </div>

      <div className="footer-news">
        <h4>Get first dibs on Friday drops</h4>
        <p>Early access to new collections and private restocks — no spam, ever.</p>
        {done ? (
          <p className="footer-news-done">You're in, gorgeous ♡ Check your inbox for a little welcome.</p>
        ) : (
          <form
            className="footer-news-form"
            onSubmit={(e) => { e.preventDefault(); if (email.trim()) setDone(true); }}
          >
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email*" aria-label="Email address" />
            <button type="submit">Confirm</button>
          </form>
        )}
      </div>

      <p className="footer-base footer-base-sez">© {new Date().getFullYear()} Thrifted by Nimo ✦ Pre-loved, premium, pink.</p>
    </footer>
  );
}
