import Link from 'next/link';
import Nav from './Nav';
import Footer from './Footer';
import { asset, CONTACT, wa } from '@/lib/contact';
import { WORK, enquiry } from '@/lib/projects';
import styles from './Project.module.css';

export default function Project({ index }) {
  const [plate, title, when, intro, details] = WORK[index];
  return (
    <>
      <Nav current={title} />
      <main className={'wrap section ' + styles.project}>
        <div>
          <Link className="drop-link" href="/#work">What we do</Link>
          <p className="eyebrow">{when}</p>
          <h1>{title}</h1>
          <p className="lead">{intro}</p>
          <h2>How it would work</h2>
          <p>{details}</p>
          <h2>Proposed measures of progress</h2>
          <p>{index === 0 ? 'How many students complete the field course? How many finish a research project after three months of mentoring?' : 'For each forest island, how many native trees were planted and what percentage are still alive after one year?'}</p>
        </div>
        <aside>
          <img src={asset('/assets/img/' + plate + '.jpg')} alt="" />
          <h2>Where support could help</h2>
          <p>{index === 0 ? 'Help cover student travel, meals and field equipment, or offer time as a mentor.' : 'Support native seedling production, family payments linked to tree survival and follow-up visits.'}</p>
          <a className="btn" href={enquiry(CONTACT.email, title)}>Request a budget and work plan</a>
          <a className="drop-link" href={wa('Hello ENDEMIK! I would like to discuss supporting ' + title + '.')} target="_blank" rel="noopener">Message on WhatsApp</a>
          <p className="small">We’re registering our association. We welcome funding enquiries, but we don’t accept donations on this site.</p>
        </aside>
      </main>
      <Footer />
    </>
  );
}
