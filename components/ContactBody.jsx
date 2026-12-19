'use client';
import { motion } from 'motion/react';
import { fits, reserveDrop } from '@/lib/drop';
import { SIZES } from '@/lib/tees';
import { CHANNELS, Icon } from '@/lib/contact';
import { Parallax, Reveal, Stagger, itemVariants, EASE } from './motion';

export default function ContactBody() {
  function submit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const request = reserveDrop({
      fit: f.get('fit'), size: f.get('size'), name: f.get('name'), note: f.get('msg'),
    });
    window.open(request, '_blank', 'noopener');
  }
  return (
    <>
      <section className="contact-hero">
        <div className="wrap contact-hero__grid">
          <div>
            <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: EASE, delay: 0.3 }}>
              Say hi
            </motion.h1>
            <motion.p className="contact-hero__lead" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.6 }}>
              Reserve an Aye-Aye tee, ask about sizes or suggest our next species. WhatsApp is the fastest way to reach us.
            </motion.p>
          </div>
          <motion.figure className="contact-hero__img" initial={{ opacity: 0, scale: 0.92, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1.2, ease: EASE, delay: 0.3 }}>
            <Parallax className="contact-hero__frame">
              <img src="https://images.unsplash.com/photo-1792986938320-625a690b7fa8?auto=format&fit=crop&w=900&h=900&q=70" decoding="async" alt="Black-and-white ruffed lemur with amber eyes" />
            </Parallax>
            <figcaption className="mono"><span className="chip chip--cr">CR</span> Varecia variegata</figcaption>
          </motion.figure>
        </div>
      </section>

      <section className="section contact-channels">
        <div className="wrap">
          <Stagger className="channels" gap={0.1}>
            {CHANNELS.map((c) => {
              const live = !!c.href;
              const Tag = live ? motion.a : motion.div;
              return (
                <Tag
                  key={c.k}
                  {...(live ? { href: c.href, target: '_blank', rel: 'noopener' } : {})}
                  className={`channel channel--${c.k}${live ? '' : ' channel--soon'}`}
                  variants={itemVariants}
                  whileHover={live ? { y: -6 } : undefined}
                >
                  <span className="channel__icon"><Icon k={c.k} /></span>
                  <span className="channel__label">{c.label}</span>
                  <span className="channel__val">{live ? c.val : 'Coming soon'}</span>
                  <span className="channel__sub">{c.sub}</span>
                  <span className="channel__cta mono">{live ? c.cta + ' →' : 'Not live yet'}</span>
                </Tag>
              );
            })}
          </Stagger>

          <Reveal className="order-box">
            <div>
              <h2>Reserve a tee</h2>
              <p>Choose the fit and size of your Aye-Aye tee. Your request will open in WhatsApp.</p>
            </div>
            <form className="order-form" onSubmit={submit}>
              <label>Your name<input name="name" required autoComplete="name" /></label>
              <label>Fit
                <select name="fit">
                  {fits.map(f => <option key={f.name} value={f.name}>{f.name}</option>)}
                </select>
              </label>
              <label>Size
                <select name="size" required defaultValue="">
                  <option disabled value="">Pick a size</option>
                  {SIZES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </label>
              <label className="order-form__wide">Message (optional)<textarea name="msg" rows={3} placeholder="City, quantity, questions..." /></label>
              <motion.button className="btn order-form__wide" type="submit" whileTap={{ scale: 0.97 }}>Send on WhatsApp</motion.button>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}
