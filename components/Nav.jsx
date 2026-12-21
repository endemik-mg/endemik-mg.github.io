'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { asset } from '@/lib/contact';
import LangSwitch from './LangSwitch';

const LINKS = [
  ['What we do', 'work'],
  ['Support us', 'support'],
  ['About us', 'about'],
  ['Lemurs', 'lemurs'],
  ['The tees', 'tees'],
];

export default function Nav({ current }) {
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const [active, setActive] = useState(null);
  const toggle = useRef(null);
  const close = () => setOpen(false);

  useEffect(() => {
    const sections = LINKS.map(([, id]) => document.getElementById(id)).filter(Boolean);
    const pick = () => {
      setCompact(window.scrollY > 8);
      if (current) return;
      const line = window.innerHeight * 0.35;
      const section = sections.filter(el => el.getBoundingClientRect().top <= line).pop();
      setActive(section?.id === 'support' && section.getBoundingClientRect().bottom < line ? null : section?.id);
    };
    pick();
    window.addEventListener('scroll', pick, { passive: true });
    window.addEventListener('resize', pick);
    return () => { window.removeEventListener('scroll', pick); window.removeEventListener('resize', pick); };
  }, [current]);

  useEffect(() => {
    if (!open) return;
    const escape = e => {
      if (e.key === 'Escape') { close(); toggle.current?.focus(); }
    };
    const desktop = window.matchMedia('(min-width: 1191px)');
    desktop.addEventListener('change', close);
    document.addEventListener('keydown', escape);
    return () => {
      desktop.removeEventListener('change', close);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);

  return (
    <header className={open ? 'nav is-open' : 'nav'} id="top" data-compact={compact}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) close(); }}>
      <div className="wrap nav__inner">
        <Link href="/" className="nav__logo" aria-label="ENDEMIK mg home" onClick={close}>
          <img src={asset('/assets/img/logo.png')} alt="ENDEMIK mg" />
        </Link>
        <button ref={toggle} className="nav__toggle" aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>
          <span></span><span></span>
        </button>
        <nav className="nav__links" id="main-nav" aria-label="Main">
          {LINKS.map(([label, id]) => (
            <Link key={id} href={'/#' + id} onClick={close} aria-current={active === id ? 'location' : undefined}>
              {label}
            </Link>
          ))}
          <Link href="/contact/" className="btn" aria-current={current === 'Contact' ? 'page' : undefined} onClick={close}>
            Contact <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M3 13 13 3M3 3h10v10" /></svg>
          </Link>
        </nav>
        <LangSwitch />
      </div>
    </header>
  );
}
