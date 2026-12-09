'use client';
import { useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import '../app/glass.css';

const SURFACES = '.drop-card,.tee,.card,.channel,.order-box,.tees__cta,.qa__item,.look figcaption,.fit > div,.stats > div';

/* Soft colour glows that sit behind the frosted surfaces, drift with the
   scroll, and a light spot that follows the pointer across each glass panel. */
export default function Glass() {
  const { scrollYProgress } = useScroll();
  const p = useSpring(scrollYProgress, { stiffness: 40, damping: 20 });
  const y1 = useTransform(p, [0, 1], ['-10vh', '60vh']);
  const y2 = useTransform(p, [0, 1], ['50vh', '-20vh']);
  const y3 = useTransform(p, [0, 1], ['20vh', '80vh']);
  const x2 = useTransform(p, [0, 1], ['55vw', '5vw']);

  useEffect(() => {
    const on = (e) => {
      const el = e.target.closest && e.target.closest(SURFACES);
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', ((e.clientX - r.left) / r.width) * 100 + '%');
      el.style.setProperty('--my', ((e.clientY - r.top) / r.height) * 100 + '%');
    };
    document.addEventListener('pointermove', on, { passive: true });
    return () => document.removeEventListener('pointermove', on);
  }, []);

  return (
    <div className="ambient" aria-hidden="true">
      {/* The outer layer follows the scroll; the blob inside drifts on its own. */}
      <motion.span style={{ position: 'absolute', inset: 0, y: y1 }}><span className="ambient__blob ambient__blob--red" /></motion.span>
      <motion.span style={{ position: 'absolute', inset: 0, y: y2, x: x2 }}><span className="ambient__blob ambient__blob--green" /></motion.span>
      <motion.span style={{ position: 'absolute', inset: 0, y: y3 }}><span className="ambient__blob ambient__blob--sand" /></motion.span>
    </div>
  );
}
