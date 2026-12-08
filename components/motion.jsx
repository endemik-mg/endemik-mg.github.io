'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useSpring, useScroll, useTransform, animate, useReducedMotion } from 'motion/react';

const EASE = [0.2, 0.7, 0.2, 1];

/* Fades and lifts its children into view once, as the page scrolls. */
export function Reveal({ as = 'div', delay = 0, y = 34, className, children, ...rest }) {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </M>
  );
}

/* A parent that staggers its <Item> children in. */
export function Stagger({ as = 'div', className, gap = 0.09, children, ...rest }) {
  const M = motion[as];
  return (
    <M
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.12 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap } } }}
      {...rest}
    >
      {children}
    </M>
  );
}

export const itemVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.85, ease: EASE } },
};

export function Item({ as = 'div', className, children, ...rest }) {
  const M = motion[as];
  return (
    <M className={className} variants={itemVariants} {...rest}>
      {children}
    </M>
  );
}

/* Counts a number up when it scrolls into view. */
export function Counter({ to, suffix = '', duration = 1.6 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration, ease: 'easeOut', onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [inView, to, duration]);
  return <span ref={ref}>{v}{suffix}</span>;
}

/* Tilts toward the pointer in 3D. */
export function Tilt({ className, max = 8, children, ...rest }) {
  const reduce = useReducedMotion();
  const rx = useSpring(useMotionValue(0), { stiffness: 160, damping: 18 });
  const ry = useSpring(useMotionValue(0), { stiffness: 160, damping: 18 });
  function move(e) {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ry.set(px * max * 2);
    rx.set(-py * max * 2);
  }
  function leave() { rx.set(0); ry.set(0); }
  return (
    <motion.div
      className={className}
      onPointerMove={move}
      onPointerLeave={leave}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/* Pulls slightly toward the pointer, like a magnet. */
export function Magnetic({ children, strength = 0.3 }) {
  const x = useSpring(0, { stiffness: 220, damping: 15 });
  const y = useSpring(0, { stiffness: 220, damping: 15 });
  return (
    <motion.span
      style={{ x, y, display: 'inline-flex' }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * strength);
        y.set((e.clientY - r.top - r.height / 2) * strength);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}
    >
      {children}
    </motion.span>
  );
}

/* Thin red bar along the top that fills as you scroll. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  return <motion.div className="progress" style={{ scaleX }} />;
}

/* Image that drifts slower than the page. */
export function Parallax({ src, alt, className, distance = 120, loading }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [-distance, distance]);
  return (
    <div ref={ref} className={className} style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      <motion.img src={src} alt={alt} loading={loading} style={{ y, scale: 1.25, width: '100%', height: '100%', objectFit: 'cover' }} />
    </div>
  );
}

export { motion, EASE };
