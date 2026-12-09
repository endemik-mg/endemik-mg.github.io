'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { tees, mock, SIZES, SIZE_GUIDE, priceOf, fmtAr } from '@/lib/tees';
import { CONTACT, wa } from '@/lib/contact';
import { Stagger, itemVariants } from './motion';
import '../app/extras.css';

function Tee({ t, i }) {
  const [side, setSide] = useState('front');
  return (
    <motion.article
      className="tee"
      data-side={side}
      variants={itemVariants}
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
    >
      <div className="tee__stage">
        <div className="tee__side tee__front" dangerouslySetInnerHTML={{ __html: mock(t, 'front') }} />
        <div className="tee__side tee__back" dangerouslySetInnerHTML={{ __html: mock(t, 'back') }} />
        <span className={'chip chip--' + t.status.toLowerCase() + ' tee__chip'}>{t.status}</span>
        <span className="tee__no mono">0{i + 1}</span>
        <div className="tee__toggle" role="group" aria-label="View">
          {['front', 'back'].map((v) => (
            <button key={v} className={side === v ? 'is-on' : ''} onClick={() => setSide(v)} aria-pressed={side === v}>
              {side === v && <motion.span layoutId={'pill-' + t.id} className="tee__pill" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
              <span className="tee__pill-label">{v === 'front' ? 'Front' : 'Back'}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="tee__info">
        <h3>{t.name}</h3>
        <span className="tee__swatch" style={{ background: t.fabric }} title="Fabric colour"></span>
      </div>
      <p className="mono tee__latin">{t.latin} · {t.common}</p>
      <p className="tee__fact">{t.fact}</p>
      <p className="mono tee__meta">Oversized · 100% cotton · S–XXL</p>
      <Order t={t} />
    </motion.article>
  );
}

const hasMeasures = SIZES.every((s) => SIZE_GUIDE[s] && SIZE_GUIDE[s].chest && SIZE_GUIDE[s].length);

function SizeGuide() {
  return (
    <div className="guide">
      {hasMeasures ? (
        <table>
          <thead><tr><th>Size</th><th>Chest</th><th>Length</th></tr></thead>
          <tbody>{SIZES.map((s) => <tr key={s}><td>{s}</td><td>{SIZE_GUIDE[s].chest} cm</td><td>{SIZE_GUIDE[s].length} cm</td></tr>)}</tbody>
        </table>
      ) : null}
      <p>Oversized cut: dropped shoulders, wide sleeves, a boxy and longer body. Take <b>your usual size</b> for the relaxed look, or <b>one size down</b> for a closer fit.</p>
      {hasMeasures
        ? <p>Measured flat: chest is armpit to armpit, length is shoulder to hem.</p>
        : <p>Not sure? Send us your height and usual size on WhatsApp and we&apos;ll tell you which one to take.</p>}
    </div>
  );
}

function Order({ t }) {
  const [size, setSize] = useState('');
  const [qty, setQty] = useState(1);
  const [guide, setGuide] = useState(false);
  const price = priceOf(t);
  const msg =
    `Hi ENDEMIK! I'd like to order:\n` +
    `• ${t.name} (${t.common.split(' · ')[0]})\n` +
    `• Size: ${size}\n` +
    `• Quantity: ${qty}\n` +
    (price ? `• Price: ${qty} × ${fmtAr(price)} = ${fmtAr(qty * price)}\n` : '') +
    `\nMy name: \nDelivery city: `;
  return (
    <div className="order">
      <div className="order__row">
        <span className={'order__price' + (price ? '' : ' order__price--ask')}>{price ? fmtAr(price) : 'Price on WhatsApp'}</span>
        <button type="button" className="order__guide-btn" onClick={() => setGuide(!guide)} aria-expanded={guide}>
          Size guide
        </button>
      </div>
      <AnimatePresence initial={false}>
        {guide && (
          <motion.div key="g" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ overflow: 'hidden' }}>
            <SizeGuide />
          </motion.div>
        )}
      </AnimatePresence>
      <div className="order__sizes" role="radiogroup" aria-label={'Size for ' + t.name}>
        {SIZES.map((s) => (
          <button key={s} type="button" role="radio" aria-checked={size === s} className={size === s ? 'is-on' : ''} onClick={() => setSize(s)}>
            {s}
          </button>
        ))}
      </div>
      <div className="order__row">
        <div className="order__qty" aria-label="Quantity">
          <button type="button" onClick={() => setQty(Math.max(1, qty - 1))} aria-label="One less">−</button>
          <span aria-live="polite">{qty}</span>
          <button type="button" onClick={() => setQty(Math.min(20, qty + 1))} aria-label="One more">+</button>
        </div>
        {size && CONTACT.whatsapp ? (
          <a className="order__go" href={wa(msg)} target="_blank" rel="noopener">Order on WhatsApp</a>
        ) : (
          <span className="order__go is-off" aria-disabled="true">Pick a size</span>
        )}
      </div>
      {price && qty > 1 ? <p className="order__total mono">Total {fmtAr(qty * price)}</p> : null}
    </div>
  );
}

export default function Tees() {
  return (
    <Stagger className="tee-grid" gap={0.12}>
      {tees.map((t, i) => <Tee key={t.id} t={t} i={i} />)}
    </Stagger>
  );
}
