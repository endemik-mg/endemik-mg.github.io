'use client';
import { useState } from 'react';
import { fits, launchPost, reserveDrop } from '@/lib/drop';
import { SIZES } from '@/lib/tees';
import { wa } from '@/lib/contact';

export default function Tees() {
  const [fit, setFit] = useState(fits[0]);
  const [size, setSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const request = reserveDrop({ fit: fit.name, size, quantity });
  return (
    <section className="section" id="tees" aria-labelledby="drop-name">
      <div className="wrap drop">
        <div className="drop__intro">
          <p className="eyebrow">Drop 01 · Reservations open</p>
          <h2 id="drop-name">The Aye-Aye tee</h2>
          <p className="drop__species"><i lang="la">Daubentonia madagascariensis</i></p>
        </div>
        <figure className="drop__photos" id="lookbook">
          <a className="drop__image" href={fit.image} target="_blank" rel="noopener">
            <img src={fit.image} key={fit.name} alt={fit.alt} loading="lazy" />
            <span className="sr-only">Opens in a new tab</span>
            <svg aria-hidden="true" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M14 4h6v6M20 4l-7 7M4 14v6h6M4 20l7-7"/>
            </svg>
          </a>
          <figcaption>
            <span>Front &amp; back</span>
            <a href={launchPost} target="_blank" rel="noopener">See Drop 01 on Facebook</a>
          </figcaption>
        </figure>
        <div id="how" className="drop__details">
          <p>An aye-aye balances on a branch on the front of our first tee. Four words on the back describe how it hunts for food. Tap, listen, gnaw, hook.</p>
          <fieldset>
            <legend>Fit</legend>
            <div className="drop__fits">
              {fits.map(f => (
                <label key={f.name}>
                  <input type="radio" name="fit" value={f.name} checked={fit === f} onChange={() => setFit(f)} />
                  <img src={f.image} alt="" loading="lazy" />
                  <span>{f.name}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>Size</legend>
            <div className="drop__sizes">
              {SIZES.map(s => (
                <label key={s}>
                  <input type="radio" name="size" value={s} checked={size === s} onChange={() => setSize(s)} />
                  <span>{s}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <details className="fit-note">
            <summary>Fit and delivery</summary>
            <p>For a relaxed oversized fit, choose your usual size. For a closer fit, go down one size. Send your city on WhatsApp for delivery options. We confirm the price in ariary before payment.</p>
          </details>
          <div className="drop__order">
            <div className="order__qty">
              <button type="button" disabled={quantity === 1} onClick={() => setQuantity(quantity - 1)} aria-label="One less">−</button>
              <span aria-live="polite">{quantity}</span>
              <button type="button" disabled={quantity === 20} onClick={() => setQuantity(quantity + 1)} aria-label="One more">+</button>
            </div>
            {size ? <a className="btn" href={request} target="_blank" rel="noopener">Reserve on WhatsApp</a>
              : <button type="button" className="btn" disabled>Pick a size</button>}
          </div>
          <a className="drop__help" href={wa(`Hi ENDEMIK! Can you help me with the price and sizing for the ${fit.name} Aye-Aye tee?`)} target="_blank" rel="noopener">Ask about price or sizing</a>
        </div>
      </div>
    </section>
  );
}
