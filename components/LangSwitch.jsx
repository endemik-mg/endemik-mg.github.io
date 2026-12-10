'use client';
import { useEffect, useRef, useState } from 'react';
import { LANGS, DICT } from '@/lib/i18n';
import '../app/extras.css';

/* Flags drawn as SVG, because Windows shows flag emoji as two letters. */
function Flag({ code }) {
  if (code === 'fr')
    return (
      <svg className="flag" viewBox="0 0 3 2" aria-hidden="true">
        <rect width="1" height="2" fill="#002654" /><rect x="1" width="1" height="2" fill="#fff" /><rect x="2" width="1" height="2" fill="#CE1126" />
      </svg>
    );
  if (code === 'mg')
    return (
      <svg className="flag" viewBox="0 0 3 2" aria-hidden="true">
        <rect width="3" height="2" fill="#fff" /><rect x="1" width="2" height="1" fill="#FC3D32" /><rect x="1" y="1" width="2" height="1" fill="#007E3A" />
      </svg>
    );
  return (
    <svg className="flag" viewBox="0 0 60 30" aria-hidden="true">
      <rect width="60" height="30" fill="#012169" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" strokeWidth="2.4" />
      <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
      <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
    </svg>
  );
}

/* ---- page translation ----
   The page is written in English. For FR and MG, every text node and
   placeholder whose English text is in lib/i18n.js is swapped in place,
   and swapped back for EN. New text (opened answers, menus) is caught too. */
const ORIG = new WeakMap(); // text node -> English text
const SET = new WeakMap(); // text node -> text we last wrote
let lang = 'en';

function fix(n) {
  if (!n.parentElement || n.parentElement.closest('svg,script,style,[data-no-tr]')) return;
  if (!ORIG.has(n) || (SET.has(n) && n.nodeValue !== SET.get(n))) ORIG.set(n, n.nodeValue);
  const en = ORIG.get(n);
  const key = en.trim();
  const t = lang !== 'en' && key && DICT[lang][key];
  const out = t ? en.replace(key, t) : en;
  if (n.nodeValue !== out) n.nodeValue = out;
  SET.set(n, out);
}
function fixAttr(el) {
  if (!el.hasAttribute('data-ph')) el.setAttribute('data-ph', el.getAttribute('placeholder'));
  const en = el.getAttribute('data-ph');
  const t = lang !== 'en' && DICT[lang][en];
  el.setAttribute('placeholder', t || en);
}
function walk(root) {
  if (root.nodeType === 3) return fix(root);
  if (root.nodeType !== 1) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = w.nextNode())) fix(n);
  if (root.matches && root.matches('[placeholder]')) fixAttr(root);
  root.querySelectorAll && root.querySelectorAll('[placeholder]').forEach(fixAttr);
}
let observer;
function apply(code) {
  lang = code;
  document.documentElement.lang = code;
  if (observer) observer.disconnect();
  walk(document.body);
  observer = new MutationObserver((list) => {
    observer.disconnect();
    for (const m of list) {
      if (m.type === 'characterData') fix(m.target);
      else m.addedNodes.forEach(walk);
    }
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  });
  observer.observe(document.body, { childList: true, subtree: true, characterData: true });
}

export default function LangSwitch() {
  const [code, setCode] = useState('en');
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    let saved = null;
    try { saved = localStorage.getItem('lang'); } catch (e) {}
    const nav = (navigator.language || '').slice(0, 2);
    const start = saved || (nav === 'fr' || nav === 'mg' ? nav : 'en');
    setCode(start);
    if (start !== 'en') apply(start);
  }, []);

  useEffect(() => {
    if (!open) return;
    const off = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const esc = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', off);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('pointerdown', off); document.removeEventListener('keydown', esc); };
  }, [open]);

  function choose(c) {
    setCode(c);
    setOpen(false);
    try { localStorage.setItem('lang', c); } catch (e) {}
    apply(c);
  }

  const cur = LANGS.find((l) => l.code === code) || LANGS[0];
  return (
    <div className="lang" ref={ref} data-no-tr>
      <button type="button" className="lang__btn" aria-haspopup="listbox" aria-expanded={open} aria-label={'Language: ' + cur.label} onClick={() => setOpen(!open)}>
        <Flag code={cur.code} /><span>{cur.short}</span>
        <svg className="lang__caret" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
      </button>
      {open && (
        <ul className="lang__menu" role="listbox" aria-label="Language">
          {LANGS.map((l) => (
            <li key={l.code}>
              <button type="button" role="option" aria-selected={l.code === code} className={l.code === code ? 'is-on' : ''} onClick={() => choose(l.code)}>
                <Flag code={l.code} /><span className="lang__short">{l.short}</span><span>{l.label}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
