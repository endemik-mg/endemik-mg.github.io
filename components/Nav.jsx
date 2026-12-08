'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { asset, RESERVE } from '@/lib/contact';

const LINKS = [
  ['The tees', '/#tees'],
  ['Lookbook', '/#lookbook'],
  ['Lemurs', '/#lemurs'],
  ['Story', '/#story'],
  ['FAQ', '/#faq'],
];

export default function Nav({ solid = false, current }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(null);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  const cls = ['nav', solid ? 'nav--static' : '', scrolled || solid ? 'is-solid' : '', open ? 'is-open' : ''].join(' ');
  const close = () => setOpen(false);
  return (
    <motion.header
      className={cls}
      id="top"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}
    >
      <div className="wrap nav__inner">
        <Link href="/" className="nav__logo" aria-label="ENDEMIK mg home">
          <img src={asset('/assets/img/logo-light.png')} alt="ENDEMIK mg" className="logo--light" />
        </Link>
        <nav className="nav__links" aria-label="Main" onMouseLeave={() => setHover(null)}>
          {[...LINKS, ['Contact', '/contact/']].map(([label, href]) => (
            <Link
              key={href}
              href={href}
              onClick={close}
              onMouseEnter={() => setHover(href)}
              aria-current={current === label ? 'page' : undefined}
              className="nav__link"
            >
              {label}
              {hover === href && <motion.span layoutId="nav-underline" className="nav__underline" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
            </Link>
          ))}
          <a href={RESERVE} target="_blank" rel="noopener" className="btn btn--small" onClick={close}>Order</a>
        </nav>
        <button className="nav__toggle" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <span></span><span></span>
        </button>
      </div>
    </motion.header>
  );
}
