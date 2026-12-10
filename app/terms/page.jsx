import { SHARE_IMAGE } from '@/lib/share';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { CONTACT, wa } from '@/lib/contact';
import { TERMS, UPDATED, BUSINESS } from '@/lib/terms';

export const metadata = {
  title: 'Terms and conditions · ENDEMIK mg',
  description: 'How ordering, payment, delivery, exchanges, reviews and your information work at ENDEMIK mg.',
  alternates: { canonical: '/terms/' },
  openGraph: {
    type: 'website',
    url: 'https://endemik-mg.github.io/terms/',
    siteName: 'ENDEMIK mg',
    title: 'Terms and conditions · ENDEMIK mg',
    description: 'How ordering, payment, delivery, exchanges, reviews and your information work at ENDEMIK mg.',
    images: [SHARE_IMAGE],
  },
};

export default function Terms() {
  const biz = [
    BUSINESS.legalName && ['Business name', BUSINESS.legalName],
    BUSINESS.nif && ['NIF', BUSINESS.nif],
    BUSINESS.stat && ['STAT', BUSINESS.stat],
    BUSINESS.address && ['Address', BUSINESS.address],
  ].filter(Boolean);
  return (
    <div className="page-terms">
      <Nav solid current="Terms" />
      <main className="terms wrap">
        <h1>Terms and conditions</h1>
        <p className="terms__date mono small"><span>Last updated</span> {UPDATED}</p>
        <p className="terms__intro">These terms apply when you order from ENDEMIK mg or use this website. By placing an order, you agree to them. If anything here is unclear, ask us before you order.</p>
        {TERMS.map(([h, ps], i) => (
          <section key={h}>
            <h2><span className="terms__n">{String(i + 1).padStart(2, '0')}</span>{h}</h2>
            {ps.map((p) => <p key={p}>{p}</p>)}
            {i === 0 && biz.length > 0 && (
              <dl className="terms__biz">{biz.map(([k, v]) => <div key={k}><dt>{k}</dt><dd data-no-tr>{v}</dd></div>)}</dl>
            )}
          </section>
        ))}
        <section>
          <h2><span className="terms__n">{String(TERMS.length + 1).padStart(2, '0')}</span>Contact</h2>
          <p>Questions about these terms or an order:</p>
          <p className="terms__contact">
            <a href={wa('Hi ENDEMIK!')} target="_blank" rel="noopener">WhatsApp {CONTACT.whatsappDisplay}</a>
            <a href={'mailto:' + CONTACT.email}>{CONTACT.email}</a>
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
