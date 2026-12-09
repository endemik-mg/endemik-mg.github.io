'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { REVIEWS, SAMPLE_REVIEW } from '@/lib/reviews';
import { CONTACT, wa } from '@/lib/contact';
import { tees } from '@/lib/tees';
import { Reveal, Stagger, Item } from './motion';
import '../app/extras.css';

const WORDS = ['', 'Poor', 'Fair', 'Good', 'Great', 'Love it'];

function Star({ on, lg }) {
  return (
    <svg viewBox="0 0 24 24" className={'star' + (on ? ' is-on' : '') + (lg ? ' star--lg' : '')} aria-hidden="true">
      <path fill="currentColor" d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z" />
    </svg>
  );
}

export function Stars({ value }) {
  return (
    <span className="stars" role="img" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => <Star key={n} on={n <= Math.round(value)} />)}
    </span>
  );
}

export default function Reviews() {
  const [stars, setStars] = useState(0);
  const [hover, setHover] = useState(0);
  const shown = hover || stars;
  const count = REVIEWS.length;
  const avg = count ? REVIEWS.reduce((s, r) => s + r.stars, 0) / count : 0;

  function submit(e) {
    e.preventDefault();
    if (!stars) return;
    const f = new FormData(e.currentTarget);
    const msg =
      `My ENDEMIK rating: ${'★'.repeat(stars)}${'☆'.repeat(5 - stars)} (${stars}/5)\n` +
      `Tee: ${f.get('tee')}\nName: ${f.get('name')}${f.get('city') ? ', ' + f.get('city') : ''}\n` +
      (f.get('text') ? `Review: ${f.get('text')}\n` : '') +
      'You can show this review on the website.';
    if (CONTACT.whatsapp) window.open(wa(msg), '_blank', 'noopener');
  }

  return (
    <section className="section rate" id="reviews">
      <div className="wrap rate__grid">
        <Reveal>
          <p className="eyebrow">Reviews</p>
          <h2>Rate <span className="serif">your tee.</span></h2>
          {count ? (
            <div className="rate__summary">
              <span className="rate__avg">{avg.toFixed(1)}</span>
              <div><Stars value={avg} /><p className="rate__note">{count} review{count > 1 ? 's' : ''} from customers</p></div>
            </div>
          ) : (
            <p className="lead rate__empty">No reviews yet. The Lemur Drop is brand new, so the first stars here will be yours. Got your tee? Tell us what you think.</p>
          )}
        </Reveal>

        <Reveal delay={0.12}>
          <form className="rate__form" onSubmit={submit}>
            <div className="rate__pick" role="radiogroup" aria-label="Your rating" onMouseLeave={() => setHover(0)}>
              {[1, 2, 3, 4, 5].map((n) => (
                <motion.button
                  type="button"
                  key={n}
                  role="radio"
                  aria-checked={stars === n}
                  aria-label={`${n} star${n > 1 ? 's' : ''}`}
                  onClick={() => setStars(n)}
                  onMouseEnter={() => setHover(n)}
                  onFocus={() => setHover(n)}
                  onBlur={() => setHover(0)}
                  whileHover={{ scale: 1.18, rotate: -8 }}
                  whileTap={{ scale: 0.9 }}
                  animate={stars === n ? { scale: [1, 1.35, 1] } : {}}
                  transition={{ type: 'spring', stiffness: 400, damping: 14 }}
                >
                  <Star on={n <= shown} lg />
                </motion.button>
              ))}
              <AnimatePresence mode="wait">
                <motion.span key={shown} className="rate__word" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2 }}>
                  {shown ? WORDS[shown] : 'Tap a star'}
                </motion.span>
              </AnimatePresence>
            </div>
            <div className="rate__row">
              <label>Your name<input name="name" required autoComplete="given-name" /></label>
              <label>City<input name="city" autoComplete="address-level2" placeholder="Optional" /></label>
            </div>
            <label>Tee
              <select name="tee">{tees.map((t) => <option key={t.id}>{t.name}</option>)}</select>
            </label>
            <label>Your review<textarea name="text" rows={3} placeholder="Fit, fabric, print, delivery..." /></label>
            <button className="btn" type="submit" disabled={!stars} style={{ opacity: stars ? 1 : 0.5 }}>Send my rating on WhatsApp</button>
            <p className="rate__note">Your rating opens WhatsApp with your message ready to send. We only show reviews from real customers, with their permission.</p>
          </form>
        </Reveal>
      </div>

      <div className="wrap">
        <Stagger className="reviews">
          {(count ? REVIEWS : [{ ...SAMPLE_REVIEW, sample: true }]).map((r, i) => (
            <Item as="article" className={'review' + (r.sample ? ' review--sample' : '')} key={i}>
              {r.sample && <span className="review__tag mono">Sample review · not a real customer</span>}
              <Stars value={r.stars} />
              {r.text && <p>“{r.text}”</p>}
              <footer><b>{r.name}</b>{r.city ? `, ${r.city}` : ''} · {r.tee}</footer>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
