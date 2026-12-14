'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { asset, RESERVE } from '@/lib/contact';
import LangSwitch from './LangSwitch';

const LINKS = [
  ['What we do', '/#work'],
  ['The tees', '/#tees'],
  ['Lemurs', '/#lemurs'],
  ['About us', '/#story'],
  ['Support us', '/#support'],
];

export default function Nav({ solid = false, current }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(null);
  const [active, setActive] = useState(current === 'Contact' ? '/contact/' : null);
  // Which section is on screen: the red bar under the menu follows it.
  useEffect(() => {
    if (current === 'Contact') return;
    const ids = LINKS.map(([, h]) => h.slice(2));
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!els.length) return;
    const pick = () => {
      const line = window.innerHeight * 0.35;
      let on = null;
      for (const el of els) if (el.getBoundingClientRect().top <= line) on = '/#' + el.id;
      const last = els[els.length - 1].getBoundingClientRect();
      if (on && last.bottom < line) on = null;
      setActive(on);
    };
    pick();
    window.addEventListener('scroll', pick, { passive: true });
    window.addEventListener('resize', pick);
    return () => { window.removeEventListener('scroll', pick); window.removeEventListener('resize', pick); };
  }, [current]);
  const bar = hover || active;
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
              {bar === href && <motion.span layoutId="nav-underline" className="nav__underline" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
            </Link>
          ))}
          <a href={RESERVE} target="_blank" rel="noopener" className="btn btn--small" onClick={close}>Order</a>
        </nav>
        <LangSwitch />
        <button className="nav__toggle" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <span></span><span></span>
        </button>
      </div>
    </motion.header>
  );
}
