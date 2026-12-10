'use client';
import { motion, useScroll, useTransform } from 'motion/react';
import { tees, mock } from '@/lib/tees';
import { RESERVE } from '@/lib/contact';
import { EASE, Tilt } from './motion';

const HERO_BASE = 'https://images.unsplash.com/photo-1792986938320-625a690b7fa8?auto=format&fit=crop&q=70';
const HERO = HERO_BASE + '&w=1800';
const HERO_SET = [900, 1400, 1800, 2400].map((w) => `${HERO_BASE}&w=${w} ${w}w`).join(', ');

export default function Hero() {
  const { scrollY } = useScroll();
  const imgY = useTransform(scrollY, [0, 900], [0, 220]);
  const fade = useTransform(scrollY, [0, 600], [1, 0.35]);
  const maky = tees[0];
  return (
    <section className="hero">
      <motion.img
        className="hero__img"
        src={HERO}
        srcSet={HERO_SET}
        sizes="100vw"
        fetchPriority="high"
        alt="Black-and-white ruffed lemur (Varecia variegata) looking into the camera on a dark background"
        style={{ y: imgY, opacity: fade }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
      />
      <div className="hero__shade"></div>
      <div className="wrap hero__grid">
        <div>
          <motion.p className="tag" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.15 }}>
            Drop 01 · Pre-orders on WhatsApp
          </motion.p>
          <motion.h1 className="hero__title" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}>
            Wear what&apos;s found <span className="serif">nowhere else.</span>
          </motion.h1>
          <motion.p className="lead" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.95 }}>
            Oversized tees for the lemurs of Madagascar, the only place on Earth where they live in the wild. Real names and real conservation status, printed on a boxy, relaxed cut.
          </motion.p>
          <motion.div className="ctas" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 1.1 }}>
            <a href={RESERVE} target="_blank" rel="noopener" className="btn">Reserve on WhatsApp</a>
            <a href="#tees" className="btn btn--line">See the tees</a>
          </motion.div>
          <motion.div className="hero__meta" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1.3 }}>
            <span><strong>4</strong> tees</span><span><strong>5</strong> lemurs</span><span><strong>S–XXL</strong> oversized</span>
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: EASE, delay: 0.4 }}>
          <Tilt className="drop-card" max={6}>
            <div className="drop-card__top"><span>The Lemur Drop</span><span className="chip chip--en">EN</span></div>
            <div className="drop-card__art" dangerouslySetInnerHTML={{ __html: mock(maky, 'front') }} />
            <div className="drop-card__name"><h3>Maky tee</h3><span>Lemur catta</span></div>
            <hr />
            <ul className="ticks">
              <li>Oversized boxy fit, dropped shoulders</li>
              <li>100% cotton, sizes S to XXL</li>
              <li>Field label with Red List status on the back</li>
            </ul>
            <a href="#tees" className="btn btn--block">View all four</a>
          </Tilt>
        </motion.div>
      </div>
    </section>
  );
}
