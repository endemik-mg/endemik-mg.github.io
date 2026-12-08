'use client';
import { useState } from 'react';
import { motion } from 'motion/react';
import { tees, mock } from '@/lib/tees';
import { Stagger, itemVariants } from './motion';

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
    </motion.article>
  );
}

export default function Tees() {
  return (
    <Stagger className="tee-grid" gap={0.12}>
      {tees.map((t, i) => <Tee key={t.id} t={t} i={i} />)}
    </Stagger>
  );
}
