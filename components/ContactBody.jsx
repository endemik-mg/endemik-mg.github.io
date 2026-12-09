'use client';
import { motion } from 'motion/react';
import { CHANNELS, CONTACT, Icon, wa } from '@/lib/contact';
import { Reveal, Stagger, itemVariants, EASE } from './motion';

export default function ContactBody() {
  function submit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const msg = `Hi ENDEMIK! I'm ${f.get('name')}. I'd like to reserve the ${f.get('tee')}, size ${f.get('size')}.` + (f.get('msg') ? '\n' + f.get('msg') : '');
    if (CONTACT.whatsapp) window.open(wa(msg), '_blank', 'noopener');
  }
  return (
    <>
      <section className="contact-hero">
        <div className="wrap contact-hero__grid">
          <div>
            <motion.p className="eyebrow" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.2 }}>Contact</motion.p>
            <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: EASE, delay: 0.3 }}>
              Say hi. <span className="serif">stay nosy.</span>
            </motion.h1>
            <motion.p className="contact-hero__lead" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.6 }}>
              Reserve a tee from the Lemur Drop, ask about sizes, or tell us which species should come next. WhatsApp is the fastest way to reach us.
            </motion.p>
          </div>
          <motion.figure className="contact-hero__img" initial={{ opacity: 0, scale: 0.92, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1.2, ease: EASE, delay: 0.3 }}>
            <img src="https://images.unsplash.com/photo-1792986938320-625a690b7fa8?auto=format&fit=crop&w=900&h=900&q=70" decoding="async" alt="Black-and-white ruffed lemur with amber eyes" />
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
              <p className="eyebrow">Reserve a tee</p>
              <h2>Tell us <span className="serif">what you want.</span></h2>
              <p>Pick a tee and a size. We'll open WhatsApp with your message ready to send.</p>
            </div>
            <form className="order-form" onSubmit={submit}>
              <label>Your name<input name="name" required autoComplete="name" /></label>
              <label>Tee
                <select name="tee">
                  <option>Maky tee (ring-tailed lemur)</option>
                  <option>Stay Nosy tee (aye-aye)</option>
                  <option>Sifaka tee (Verreaux's sifaka)</option>
                  <option>Ruffed tee (black-and-white ruffed lemur)</option>
                </select>
              </label>
              <label>Size
                <select name="size" defaultValue="M"><option>S</option><option>M</option><option>L</option><option>XL</option><option>XXL</option></select>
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
