import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Tees from '@/components/Tees';
import Faq from '@/components/Faq';
import Footer from '@/components/Footer';
import LemurFilm from '@/components/LemurFilm';
import Reviews from '@/components/Reviews';
import { Reveal, Stagger, Item, Counter, Parallax, Magnetic } from '@/components/motion';
import { asset, RESERVE } from '@/lib/contact';

const U = (id, q) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&${q}&q=70`;

const LOOKS = [
  ['a', '1627561526813-22c96d5f8401', 'w=900&h=1300', 'Woman in an oversized black tee and sunglasses under city lights', 'Black, night out'],
  ['b', '1790316855870-23655daacd2a', 'w=900&h=700', 'Young man in an oversized white tee and sunglasses', 'White, street'],
  ['c', '1780566758468-ce92e22af6c9', 'w=700&h=900', 'Woman in a long oversized white tee with wide trousers', 'Long and loose'],
  ['d', '1622445275463-afa2ab738c34', 'w=700&h=900', 'Man in a plain oversized white tee and cap', 'Cap and tee'],
  ['e', '1663573688915-c45fb3b45bba', 'w=900&h=700', 'Woman in a white tee and black trousers on a city street', 'City white'],
];

const LEMURS = [
  ['1562550700-2df2d4e06b24', 'Ring-tailed lemur walking along a log', 'EN', 'Ring-tailed lemur', 'Lemur catta · Maky', 'The famous striped tail. It lives in the dry forests and spiny bush of the south, and spends more time on the ground than any other lemur.'],
  ['1765557536291-a5135e845e42', "Verreaux's sifaka clinging to a tree with its baby", 'CR', "Verreaux's sifaka", 'Propithecus verreauxi', 'A white leaper of the southern forests. When it has to cross open ground, it bounds sideways on its back legs.'],
  ['1779574230076-5c2a797ac6b6', "Coquerel's sifaka holding green leaves", 'CR', "Coquerel's sifaka", 'Propithecus coquereli', 'White coat, chestnut arms. It lives in the dry forests of the northwest and eats leaves, flowers and fruit.'],
  ['1792986938320-625a690b7fa8', 'Black-and-white ruffed lemur with amber eyes', 'CR', 'Black-and-white ruffed lemur', 'Varecia variegata', 'A loud fruit-eater of the eastern rainforests, and an important seed disperser for the trees it lives in.'],
  ['1781642349363-2fdacb95fe54', 'Indri clinging to a tree trunk high in the forest', 'CR', 'Indri', 'Indri indri', 'The largest living lemur, famous for its haunting song that carries across the eastern rainforest.'],
];

const cr = (href, name) => <a href={`${href}?utm_source=endemik&utm_medium=referral`}>{name}</a>;

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />

      <section className="section" id="tees">
        <div className="wrap">
          <Reveal className="section__head section__head--split">
            <div>
              <p className="eyebrow">The collection</p>
              <h2>Four lemurs. <span className="serif">four oversized tees.</span></h2>
            </div>
            <p className="lead">Artwork on the front. A field label on the back, with the scientific name, the range and the Red List status. Hover a tee and tap <strong>Back</strong> to turn it around.</p>
          </Reveal>
          <Tees />
          <Reveal className="tees__cta">
            <p>Pre-orders open soon. Message us on WhatsApp to reserve your size.</p>
            <Magnetic><a href={RESERVE} target="_blank" rel="noopener" className="btn">Reserve on WhatsApp</a></Magnetic>
          </Reveal>
        </div>
      </section>

      <section className="section" id="lookbook">
        <div className="wrap">
          <Reveal className="section__head section__head--split">
            <div>
              <p className="eyebrow">Lookbook · The fit</p>
              <h2>Cut big. <span className="serif">worn easy.</span></h2>
            </div>
            <p className="lead">Every Drop 01 tee is oversized. Here is how that cut sits on different people and different styles.</p>
          </Reveal>
          <Stagger className="look-grid" gap={0.1}>
            {LOOKS.map(([k, id, q, alt, cap], i) => (
              <Item as="figure" key={k} className={`look look--${k}`}>
                <img src={U(id, q)} alt={alt} loading="lazy" />
                <figcaption><span>0{i + 1}</span><b>{cap}</b></figcaption>
              </Item>
            ))}
          </Stagger>
          <Stagger className="fit" gap={0.1}>
            {[['Shoulder', 'Dropped, sits below the shoulder bone.'], ['Sleeve', 'Wide, falls to the elbow.'], ['Body', 'Boxy, and longer than a regular tee.'], ['Sizing', 'Your usual size for the oversized look. One down for a closer fit.']].map(([h, p], i) => (
              <Item key={h}><span>0{i + 1}</span><h4>{h}</h4><p>{p}</p></Item>
            ))}
          </Stagger>
          <p className="footnote">Fit references are shown on plain tees. Drop 01 prints are shown in the mockups above.</p>
        </div>
      </section>

      <section className="section" id="how">
        <div className="wrap how__grid">
          <Reveal><div className="fieldlabel" aria-label="Example field label">
            <div className="fieldlabel__top">
              <span className="chip chip--en chip--lg">EN</span>
              <span className="mono small">SPECIMEN 001 / ALA</span>
            </div>
            <p className="fieldlabel__latin">Lemur catta</p>
            <p className="mono">Ring-tailed lemur · Maky</p>
            <hr />
            <p className="mono small">Madagascar · South and southwest<br />Dry forest, spiny bush, gallery forest</p>
            <div className="fieldlabel__scale"><span></span><span></span><span></span><span></span><em className="mono small">Only here.</em></div>
          </div></Reveal>
          <Reveal delay={0.15}>
            <p className="eyebrow">Anatomy of a tee</p>
            <h2>A species card <span className="serif">you can wear.</span></h2>
            <Stagger as="ol" className="steps" gap={0.15}>
              {[['Front', 'The artwork. The lemur itself, or one detail like a ringed tail or a pair of eyes. Bold, simple, screen-printed.'], ['Back', "A status line set like a museum field label, with the lemur's real names and where it lives."], ['Neck label', 'The EN badge, your size, and one fact about the lemur to start a conversation.']].map(([h, p], i) => (
                <Item as="li" key={h}><b>0{i + 1}</b><div><h4>{h}</h4><p>{p}</p></div></Item>
              ))}
            </Stagger>
          </Reveal>
        </div>
      </section>

      <section className="section" id="lemurs">
        <div className="wrap">
          <Reveal className="section__head section__head--split">
            <div>
              <p className="eyebrow">Meet the lemurs</p>
              <h2>Only in Madagascar. <span className="serif">almost all at risk.</span></h2>
            </div>
            <p className="lead">In 2020 the IUCN found that 103 of the 107 lemur species still living were threatened, and about a third were Critically Endangered.</p>
          </Reveal>
          <Stagger className="cards" gap={0.1}>
            {LEMURS.map(([id, alt, st, h, latin, p]) => (
              <Item as="article" key={h} className="card" whileHover={{ y: -10 }}>
                <div className="card__img"><img src={U(id, 'w=700&h=880')} alt={alt} loading="lazy" /><span className={`chip chip--${st.toLowerCase()}`}>{st}</span></div>
                <div className="card__body"><h3>{h}</h3><p className="mono">{latin}</p><p>{p}</p></div>
              </Item>
            ))}
          </Stagger>
          <p className="footnote">Status chips show each species' IUCN Red List category. We check them again before every print run, because categories change.</p>
        </div>
      </section>

      <LemurFilm />

      <section className="band story" id="story">
        <Parallax className="band__img" src={U('1570742544137-3a469196c32b', 'w=2400')} alt="The Avenue of the Baobabs near Morondava at sunrise" loading="lazy" />
        <div className="band__shade"></div>
        <div className="wrap">
          <Reveal className="story__text">
            <p className="eyebrow">EN · DEMIK · mg</p>
            <h2>Almost everything here <span className="serif">lives nowhere else.</span></h2>
            <p>Roughly 9 in 10 of Madagascar's species are found only on this island. Yet many of us, even here at home, don't know their names.</p>
            <p>ENDEMIK makes clothes that each tell one species' story. We start with the lemurs, because no animal says Madagascar more clearly, and few are in more trouble. Not a souvenir. Streetwear with a field biologist's soul.</p>
            <div className="stats">
              <div><strong><Counter to={1} duration={0.8} /></strong><span>island where wild lemurs live</span></div>
              <div><strong><Counter to={103} />/107</strong><span>lemur species threatened (IUCN, 2020)</span></div>
              <div><strong>EN</strong><span>Red List code for Endangered, and the start of our name</span></div>
            </div>
          </Reveal>
        </div>
      </section>

      <Reviews />

      <section className="section faq" id="faq">
        <div className="wrap faq__grid">
          <Reveal>
            <p className="eyebrow">Questions</p>
            <h2>Everything <span className="serif">you need to know.</span></h2>
            <p className="lead">Anything else? Ask us on WhatsApp and a real person will answer.</p>
          </Reveal>
          <Reveal delay={0.15}><Faq /></Reveal>
        </div>
      </section>

      <section className="join" id="join">
        <Reveal className="wrap join__inner">
          <img src={asset('/assets/img/logo-light.png')} alt="ENDEMIK mg" className="join__logo" />
          <p className="eyebrow eyebrow--center">Get on the list</p>
          <h2>Be first when <span className="serif">the drop lands.</span></h2>
          <p className="lead">Message us on WhatsApp to reserve your size, or follow EndemiK mg on Facebook for news and new species.</p>
          <div className="ctas">
            <Magnetic><a href={RESERVE} target="_blank" rel="noopener" className="btn">Message on WhatsApp</a></Magnetic>
            <Magnetic><a href={asset('/contact/')} className="btn btn--line">All contacts</a></Magnetic>
          </div>
        </Reveal>
      </section>

      <Footer>
        <p className="footer__h">Photos</p>
        <p className="small">From Unsplash by{' '}
          {cr('https://unsplash.com/@davidclode', 'David Clode')}, {cr('https://unsplash.com/@jcguarinpenaranda', 'Juan Camilo Guarin P')}, {cr('https://unsplash.com/@brewbottle', 'Bob Brewer')}, {cr('https://unsplash.com/@samtakespictures', 'Sam')}, {cr('https://unsplash.com/@rafaelpeier', 'Rafael Peier')} and {cr('https://unsplash.com/@yasmine_photo', 'Yasmine Arfaoui')}.
          {' '}Lookbook photos by {cr('https://unsplash.com/photos/9Dl3xyR1CDk', 'Alimarel')}, {cr('https://unsplash.com/photos/EOtK1E6L5Ok', 'Albert Luphahla')}, {cr('https://unsplash.com/photos/eDu-mxcMpXY', 'Anton K Wibowo')} and {cr('https://unsplash.com/photos/ogmenj2NGho', 'Mediamodifier')} ({cr('https://unsplash.com/photos/3ZVlU7xF0PM', 'and here')}).
          {' '}Blank tees for the mockups by {cr('https://unsplash.com/photos/4rUYuwJ2vGw', 'mockupbee')}, {cr('https://unsplash.com/photos/Cs4GVbMqKGY', 'Ryan Hoffman')}, {cr('https://unsplash.com/photos/Z_8Fx39Bl0o', 'Joshua Díaz')} and {cr('https://unsplash.com/photos/8ACmRoleM24', 'Avtar Singh')}.
          {' '}Models wearing the tees by {cr('https://unsplash.com/photos/-jEnBG6BMVw', 'Alexander Mass')}, {cr('https://unsplash.com/photos/JWBeQfrOqhw', 'Ernest Flowers')}, {cr('https://unsplash.com/photos/e2gyCkNhPaU', 'Abdullah Arain')} and {cr('https://unsplash.com/photos/Dddi23xkZGc', 'Joseph Okon')}.
          {' '}Lemur video by {cr('https://www.pexels.com/@enginakyurt', 'Engin Akyurt')} on Pexels.
          {' '}Tee artwork by ENDEMIK.
        </p>
        <p className="small muted">The EN badge refers to the Red List category code only. ENDEMIK is not affiliated with or endorsed by IUCN.</p>
      </Footer>
    </>
  );
}
