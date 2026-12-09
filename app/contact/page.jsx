import { SHARE_IMAGE } from '@/lib/share';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ContactBody from '@/components/ContactBody';

export const metadata = {
  title: 'Contact · ENDEMIK mg',
  description: 'Reach ENDEMIK mg on WhatsApp, Facebook, Instagram or email. Reserve a tee from the Lemur Drop.',
  alternates: { canonical: '/contact/' },
  openGraph: {
    type: 'website',
    url: 'https://endemik-mg.github.io/contact/',
    siteName: 'ENDEMIK mg',
    title: 'Contact ENDEMIK mg',
    description: 'Order a Lemur Drop tee or ask about sizes. WhatsApp is the fastest way to reach us.',
    images: [SHARE_IMAGE],
  },
  twitter: { card: 'summary_large_image', title: 'Contact ENDEMIK mg', images: [SHARE_IMAGE.url] },
};

export default function Contact() {
  return (
    <div className="page-contact">
      <Nav solid current="Contact" />
      <ContactBody />
      <Footer>
        <p className="footer__h">Photo</p>
        <p className="small">Ruffed lemur by <a href="https://unsplash.com/@davidclode?utm_source=endemik&utm_medium=referral">David Clode</a> on Unsplash.</p>
      </Footer>
    </div>
  );
}
