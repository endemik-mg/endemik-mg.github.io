import Link from 'next/link';
import { asset, CHANNELS, Icon } from '@/lib/contact';

export default function Footer({ children }) {
  const live = CHANNELS.filter((c) => c.href);
  return (
    <footer className="footer">
      <div className="wrap footer__grid">
        <div>
          <img src={asset('/assets/img/logo-light.png')} alt="ENDEMIK mg" className="footer__logo" />
          <p className="mono small">A Malagasy conservation association. Field School, forest islands and lemur tees.</p>
          <div className="footer__social">
            {live.map((c) => (
              <a key={c.k} href={c.href} target="_blank" rel="noopener" aria-label={c.label}><Icon k={c.k} /></a>
            ))}
          </div>
        </div>
        <div>
          <p className="footer__h">Explore</p>
          <Link href="/#work">What we do</Link><Link href="/#tees">The tees</Link><Link href="/#lookbook">Lookbook</Link><Link href="/#lemurs">Lemurs</Link>
          <Link href="/#story">About us</Link><Link href="/#support">Support us</Link><Link href="/#faq">FAQ</Link><Link href="/contact/">Contact</Link>
          <Link href="/terms/">Terms and conditions</Link>
        </div>
        <div className="footer__credits">{children}</div>
      </div>
      <div className="wrap footer__base mono small">© {new Date().getFullYear()} ENDEMIK mg{process.env.NEXT_PUBLIC_VERSION ? ` · ${process.env.NEXT_PUBLIC_VERSION}` : ''}</div>
    </footer>
  );
}
