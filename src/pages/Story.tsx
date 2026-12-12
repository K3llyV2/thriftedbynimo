import { STORY_IMAGE } from '../data/products';
import { go } from '../lib/router';

export default function Story() {
  return (
    <main>
      <section className="story-hero">
        <p className="eyebrow center">Hi, I'm Nimo ♡</p>
        <h1>Every piece, chosen<br />like it's for me.</h1>
      </section>

      <section className="section story-grid">
        <div className="story-media"><img src={STORY_IMAGE} alt="Nimo's curated rail of thrifted finds" loading="lazy" /></div>
        <div className="story-copy">
          <h2>Thrifted, but make it boutique.</h2>
          <p>I hunt down the good stuff — the SHEIN finds everyone wants, the Prada pieces worth saving for, and the one-of-one thrifted gems — then I check, clean and style each one before it reaches you.</p>
          <p>No surprise flaws. No mystery smells. Just beautiful clothes with a second life, at a price that lets you say yes more often.</p>
          <ul className="ticks">
            <li>✓ Inspected &amp; cleaned before listing</li>
            <li>✓ Designer pieces authenticated in person</li>
            <li>✓ Honest photos — what you see is what ships</li>
          </ul>
          <button className="btn btn-dark" onClick={() => go('/shop?view=new')}>Shop my latest drop →</button>
        </div>
      </section>

      <section className="section how how-story">
        <p className="eyebrow center">Simple, always</p>
        <h2 className="center">From scroll to doorstep in 3 steps</h2>
        <div className="steps">
          <div className="step"><span className="step-num">1</span><h3>Pick your piece</h3><p>Tap a size right on the card, or open it to see the details. Save ♡ anything you love.</p></div>
          <div className="step"><span className="step-num">2</span><h3>Add to bag</h3><p>Your bag floats with you. Checkout is one short form — name, phone, town. Done.</p></div>
          <div className="step"><span className="step-num">3</span><h3>Pay &amp; glow</h3><p>Pay with M-Pesa or card. We deliver fast, and exchanges are kind and easy.</p></div>
        </div>
      </section>

      <section className="section reviews">
        <p className="eyebrow center">Word of mouth</p>
        <h2 className="center">Girls are talking</h2>
        <div className="review-grid">
          {[
            ['Wanjiku M.', 'Nairobi', 'The cardigan looked even better in person. Arrived clean, smelling lovely, perfectly packed. This is my new favourite shop.'],
            ['Achieng O.', 'Kisumu', 'Ordered heels on Friday, wore them Saturday. Nimo sent me extra photos before I paid — who does that anymore?'],
            ['Sarah N.', 'Mombasa', 'Finally a thrift shop that feels like a boutique. Exchanged a size with zero drama. 10/10.'],
          ].map(([n, t, q]) => (
            <figure key={n} className="review-card">
              <div className="stars">★★★★★</div>
              <blockquote>“{q}”</blockquote>
              <figcaption>{n} · {t} <span>· verified buyer ✓</span></figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="section story-faq">
        <h2 className="center">Good to know</h2>
        <div className="faq-list">
          <details className="accordion" open><summary>How fast is delivery?</summary>
            <p>Orders are dispatched within 24 hours. Town delivery is KSh 250, and free on orders over KSh 5,000.</p>
          </details>
          <details className="accordion"><summary>Can I exchange?</summary>
            <p>Yes — within 3 days, unworn with tags attached. WhatsApp us and we'll arrange the swap. If we described the piece wrong, the exchange ride is on us.</p>
          </details>
          <details className="accordion"><summary>Are the designer pieces real?</summary>
            <p>Every designer piece is authenticated in person by Nimo and guaranteed — or your money back. Ask on WhatsApp for extra photos before you pay, anytime.</p>
          </details>
          <details className="accordion"><summary>I'm between sizes…</summary>
            <p>Size up for shoes, down for knitwear is our studio rule. Still unsure? Message us your usual size and we'll measure the piece for you.</p>
          </details>
        </div>
      </section>
    </main>
  );
}
