'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const QA = [
  ['Is ENDEMIK a charity?', "We are a young conservation association from Madagascar. We are registering ENDEMIK mg as an association in Madagascar, and we will publish our registration details on this site once they are in place."],
  ['Does buying a tee fund conservation?', "The tees pay for themselves and help us get started. Before we say that part of a tee goes to the Field School or the forest islands, we will publish the exact amount and report the totals every year."],
  ['Can my university or organization work with you?', 'Yes. We are looking for university departments, parks, research stations and villages to work with. Write to us by email or on WhatsApp.'],
  ['How do I order a tee?', "Message us on WhatsApp with the tee and your size, or fill in the short form on the contact page and we'll open WhatsApp with your message ready to send. Pre-orders open soon."],
  ['What does "oversized fit" mean?', 'Dropped shoulders, wide sleeves that fall to the elbow, and a boxy body that is longer than a regular tee. Take your usual size for the relaxed look, or one size down for a closer fit.'],
  ['How much does a tee cost?', "We'll share the price when pre-orders open. Message us on WhatsApp to hear first."],
  ['What do EN and CR mean?', "They are IUCN Red List categories: EN is Endangered and CR is Critically Endangered. We check every species' status again before each print run."],
  ['Do you deliver to my city?', "Ask us on WhatsApp with your city and we'll tell you the delivery options."],
];

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <div className="qa">
      {QA.map(([q, a], i) => {
        const on = open === i;
        return (
          <div className={'qa__item' + (on ? ' is-open' : '')} key={q}>
            <button className="qa__q" aria-expanded={on} onClick={() => setOpen(on ? -1 : i)}>
              <span>{q}</span>
              <motion.span className="qa__icon" animate={{ rotate: on ? 45 : 0 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}>+</motion.span>
            </button>
            <AnimatePresence initial={false}>
              {on && (
                <motion.div
                  key="a"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
                  style={{ overflow: 'hidden' }}
                >
                  <p>{a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
