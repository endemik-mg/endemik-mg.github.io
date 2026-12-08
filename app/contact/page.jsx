import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ContactBody from '@/components/ContactBody';

export const metadata = {
  title: 'Contact · ENDEMIK mg',
  description: 'Reach ENDEMIK mg on WhatsApp, Facebook, Instagram or email. Reserve a tee from the Lemur Drop.',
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
