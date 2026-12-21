'use client';
import { Parallax } from './motion';
import { useState } from 'react';
import { profileUrl, ProfileArrow } from './SpeciesProfile';

const slides = [
  ['1792986938320-625a690b7fa8', 'Black-and-white ruffed lemur', 'Varecia variegata', '56% 46%', 'black-and-white-ruffed-lemur'],
  ['1562550700-2df2d4e06b24', 'Ring-tailed lemur', 'Lemur catta', '43% 80%', 'ring-tailed-lemur'],
  ['1779574230076-5c2a797ac6b6', "Coquerel's sifaka", 'Propithecus coquereli', '50% 40%', 'coquerels-sifaka'],
];

function Arrow({direction}) {
  return <svg className={direction} viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <path d="M3 12h17m-7-7 7 7-7 7" />
  </svg>;
}

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [id, name, latin, position, slug] = slides[index];
  const photo = 'https://images.unsplash.com/photo-' + id + '?auto=format&fit=crop&q=75&w=';
  const move = step => setIndex(i => (i + step + slides.length) % slides.length);
  return (
    <section className="hero" aria-labelledby="headline">
      <Parallax className="hero__frame" hero>
        <img className="hero__img" key={id} src={photo + 1600}
          srcSet={[800, 1200, 1600, 2200].map(w => photo + w + ' ' + w + 'w').join(', ')}
          sizes="(max-width: 700px) 100vw, 76vw" fetchPriority="high"
          style={{ objectPosition: position }} alt={name} />
      </Parallax>
      <div className="wrap hero__inner">
        <div className="hero__copy">
          <p className="eyebrow">Conservation in Madagascar</p>
          <h1 id="headline">Protect what’s found <em>nowhere else.</em></h1>
          <p className="lead">We’re a Malagasy team working to protect Madagascar’s forests and wildlife. In 2027, we plan to train students in the field and grow native trees with families.</p>
          <div className="ctas">
            <a href="#work" className="btn">Explore our work <Arrow direction="down" /></a>
            <a href="#support" className="text-link">Support our projects <Arrow /></a>
          </div>
        </div>
        <div className="species-control">
          <div aria-live="polite" aria-atomic="true">
            <a key={slug} href={profileUrl(slug)} target="_blank" rel="noopener noreferrer">
              <span>{name} <ProfileArrow /></span>
              <i lang="la">{latin}</i>
            </a>
          </div>
          <button type="button" onClick={() => move(-1)} aria-label="Previous lemur"><Arrow direction="left" /></button>
          <button type="button" onClick={() => move(1)} aria-label="Next lemur"><Arrow /></button>
        </div>
      </div>
    </section>
  );
}
