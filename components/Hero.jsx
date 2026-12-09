'use client';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'motion/react';
import { tees, mock } from '@/lib/tees';
import { RESERVE } from '@/lib/contact';
import { Magnetic, Tilt, EASE } from './motion';

const HERO_BASE = 'https://images.unsplash.com/photo-1792986938320-625a690b7fa8?auto=format&fit=crop&q=70';
const HERO = HERO_BASE + '&w=1800';
const HERO_SET = [900, 1400, 1800, 2400].map((w) => `${HERO_BASE}&w=${w} ${w}w`).join(', ');
const NAMES = ['Maky', 'Aye-aye', 'Sifaka', 'Varecia', 'Indri'];

const word = {
  hidden: { y: '110%' },
  show: (i) => ({ y: '0%', transition: { duration: 1, ease: EASE, delay: 0.25 + i * 0.09 } }),
};

export default function Hero() {
  const { scrollY } = useScroll();
  const imgY = useTransform(scrollY, [0, 900], [0, 220]);
  const fade = useTransform(scrollY, [0, 600], [1, 0.35]);
  const mx = useSpring(useMotionValue(0), { stiffness: 60, damping: 20 });
  const my = useSpring(useMotionValue(0), { stiffness: 60, damping: 20 });
  const maky = tees[0];
  const words = ["Wear", "what's", 'found'];
  return (
    <section
      className="hero"
      onPointerMove={(e) => {
        mx.set((e.clientX / window.innerWidth - 0.5) * -24);
        my.set((e.clientY / window.innerHeight - 0.5) * -16);
      }}
    >
      <motion.img
        className="hero__img"
        src={HERO}
        srcSet={HERO_SET}
        sizes="100vw"
        fetchPriority="high"
        alt="Black-and-white ruffed lemur (Varecia variegata) looking into the camera on a dark background"
        style={{ y: imgY, x: mx, opacity: fade }}
        initial={{ scale: 1.18, filter: 'blur(8px)' }}
        animate={{ scale: 1.06, filter: 'blur(0px)' }}
        transition={{ duration: 2.2, ease: EASE }}
      />
      <div className="hero__shade"></div>
      <div className="wrap hero__grid">
        <div>
          <motion.p className="tag" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.15 }}>
            Drop 01 · Pre-orders on WhatsApp
          </motion.p>
          <h1 className="hero__title" aria-label="Wear what's found nowhere else.">
            {words.map((w, i) => (
              <span key={w}>
                <span className="mask" aria-hidden="true">
                  <motion.span className="mask__in" custom={i} variants={word} initial="hidden" animate="show">{w}</motion.span>
                </span>{' '}
              </span>
            ))}
            <motion.span
              className="serif"
              aria-hidden="true"
              initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1.2, ease: EASE, delay: 0.7 }}
            >
              nowhere else.
            </motion.span>
          </h1>
          <motion.p className="lead" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.95 }}>
            Oversized tees for the lemurs of Madagascar, the only place on Earth where they live in the wild. Real names and real conservation status, printed on a boxy, relaxed cut.
          </motion.p>
          <motion.div className="ctas" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 1.1 }}>
            <Magnetic><a href={RESERVE} target="_blank" rel="noopener" className="btn">Reserve on WhatsApp</a></Magnetic>
            <Magnetic><a href="#tees" className="btn btn--line">See the tees</a></Magnetic>
          </motion.div>
          <motion.div className="hero__meta" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1.3 }}>
            <span><strong>4</strong> tees</span><span><strong>5</strong> lemurs</span><span><strong>S–XXL</strong> oversized</span>
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, x: 60, rotate: 3 }} animate={{ opacity: 1, x: 0, rotate: 0 }} transition={{ duration: 1.2, ease: EASE, delay: 0.5 }}>
          <Tilt className="drop-card" max={6}>
            <div className="drop-card__top"><span>The Lemur Drop</span><span className="chip chip--en">EN</span></div>
            <motion.div
              className="drop-card__art"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              dangerouslySetInnerHTML={{ __html: mock(maky, 'front') }}
            />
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
      <div className="strip">
        <div className="strip__inner">
          <span className="strip__label wrap-pad">Featuring</span>
          <div className="marquee" aria-label={NAMES.join(', ')}>
            <motion.div className="marquee__track" animate={{ x: ['0%', '-50%'] }} transition={{ duration: 28, ease: 'linear', repeat: Infinity }}>
              {[...NAMES, ...NAMES, ...NAMES, ...NAMES].map((n, i) => (i % 2 ? <em key={i}>{n}</em> : <span key={i}>{n}</span>))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
