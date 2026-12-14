import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Tees from '@/components/Tees';
import Faq from '@/components/Faq';
import Footer from '@/components/Footer';
import LemurFilm from '@/components/LemurFilm';
import Reviews from '@/components/Reviews';
import { Reveal, Stagger, Item, Parallax } from '@/components/motion';
import { asset, RESERVE, CONTACT } from '@/lib/contact';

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

const WORK = [
  ['01', 'Endemik Field School', 'From 2027', 'Ten days in the rainforest for Malagasy university students, taught mostly in Malagasy, then three months of mentoring on a project of their own. Free for the students we select.', 'Lemurs, frogs, birds and plants, field methods, and time with the people who live next to the forest.'],
  ['02', 'Nosy Ala, forest islands', 'From 2027', 'Instead of covering whole hillsides, we plant small dense islands of native trees near standing forest. Birds, bats and lemurs visit them and drop seeds, and the forest fills in between.', 'Village households raise the seedlings and are paid for every tree still alive after a year. Every island gets a field label and a place on a public map.'],
  ['03', 'Endemik wear', 'Now', 'Tees for the species we work for, with their real names and Red List status on the back. Drop 01 is four lemurs.', 'The tees take the story to people who would never read a report.'],
];

const cr = (href, name) => <a href={`${href}?utm_source=endemik&utm_medium=referral`}>{name}</a>;

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />

      <section className="section work" id="work">
        <div className="wrap">
          <Reveal className="section__head section__head--split">
            <div>
              <p className="eyebrow">What we do</p>
              <h2>People, forest, <span className="serif">and the story told on a tee.</span></h2>
            </div>
            <p className="lead">ENDEMIK began as a clothing label. It is now growing into a conservation association with two field programs, and the tees are one part of the work.</p>
          </Reveal>
          <Stagger className="work__grid" gap={0.12}>
            {WORK.map(([n, h, when, p, more]) => (
              <Item as="article" key={h} className="work__item">
                <div className="work__top"><span className="work__n">{n}</span><span className="work__when">{when}</span></div>
                <h3>{h}</h3>
                <p>{p}</p>
                <p className="work__more">{more}</p>
              </Item>
            ))}
          </Stagger>
          <p className="footnote">Both field programs start in 2027. We will publish what we do and what we find here, including the numbers that go badly.</p>
        </div>
      </section>

      <section className="section" id="tees">
        <div className="wrap">
          <Reveal className="section__head section__head--split">
            <div>
              <h2>Four lemurs, four tees</h2>
            </div>
            <p className="lead">Artwork on the front. A field label on the back, with the scientific name, the range and the Red List status. Tap <strong>Back</strong> to see it.</p>
          </Reveal>
          <Tees />
          <Reveal className="tees__cta">
            <p>Pre-orders open soon. Message us on WhatsApp to reserve your size.</p>
            <a href={RESERVE} target="_blank" rel="noopener" className="btn">Reserve on WhatsApp</a>
          </Reveal>
        </div>
      </section>

      <section className="section" id="lookbook">
        <div className="wrap">
          <Reveal className="section__head section__head--split">
            <div>
              <h2>How it fits</h2>
            </div>
            <p className="lead">Every Drop 01 tee has the same oversized cut. These photos show that cut on plain tees, without our prints.</p>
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
            <h2>What's printed where</h2>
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
            <p>ENDEMIK started with clothes that each tell one species' story, beginning with the lemurs, because no animal says Madagascar more clearly, and few are in more trouble. Now we also want to put students in the forest and grow forest back.</p>
            <div className="stats">
              <div><strong>103/107</strong><span>lemur species threatened (IUCN, 2020)</span></div>
              <div><strong>EN</strong><span>Red List code for Endangered, and the start of our name</span></div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section about" id="about">
        <div className="wrap about__grid">
          <Reveal className="about__text">
            <h2>Who we are</h2>
            <p>ENDEMIK was started by a couple. We both studied conservation, we both still work in it, and for years we have watched Madagascar's biodiversity keep declining.</p>
            <p>We wanted to do more for conservation here, and we kept coming back to clothes. A shirt carries a message wherever it goes, to people who never asked to hear it. That is how ENDEMIK began.</p>
            <p>In many ways Madagascar is exceptionally blessed with its biodiversity. We want that known, by the rest of the world and by Malagasy people here at home.</p>
            <p>The tees were a start. Now we are building ENDEMIK into a conservation association, based in the southeast between Farafangana and Ranomafana, so that we can train the next Malagasy conservationists and restore forest with the people who live beside it.</p>
          </Reveal>
          <Reveal delay={0.15} className="about__name">
            <img src={asset('/assets/img/logo-light.png')} alt="ENDEMIK mg" className="about__logo" />
            <h3>About the name</h3>
            <dl>
              <div><dt className="about__en">EN</dt><dd>EN is the IUCN Red List code for Endangered. It is red because each tee points to the status of the species on it.</dd></div>
              <div><dt>I</dt><dd>The striped I is the tail of a ring-tailed lemur.</dd></div>
              <div><dt>K</dt><dd>Endemic in English, endémique in French. Malagasy is written without c or q, so we spelled it with a k. It looks familiar to Malagasy readers and is still easy to read for everyone else.</dd></div>
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="section support" id="support">
        <div className="wrap">
          <Reveal className="section__head section__head--split">
            <div>
              <p className="eyebrow">Support us</p>
              <h2>Help us start <span className="serif">well.</span></h2>
            </div>
            <p className="lead">We are setting ENDEMIK mg up as a registered association. Until it has its own bank account, we are not taking donations through this site. Here is how you can help now.</p>
          </Reveal>
          <Stagger className="fit support__grid" gap={0.1}>
            {[['Partner with us', 'Universities, parks, research stations and villages: we want to plan the Field School and the forest islands with you.'], ['Fund a program', 'Funders and donors: we can send our concept note, budget and plans for 2027 to 2029.'], ['Lend equipment or time', 'Binoculars, GPS units, field guides, sound recorders, or a few days of teaching in the field.'], ['Wear the story', 'Reserve a Drop 01 tee and wear a Malagasy species where people will ask about it.']].map(([h, p], i) => (
              <Item key={h}><span>0{i + 1}</span><h4>{h}</h4><p>{p}</p></Item>
            ))}
          </Stagger>
          <Reveal className="support__cta">
            <a href={`mailto:${CONTACT.email}`} className="btn">Email us</a>
            <a href={RESERVE} target="_blank" rel="noopener" className="btn btn--line">Message on WhatsApp</a>
          </Reveal>
        </div>
      </section>

      <Reviews />

      <section className="section faq" id="faq">
        <div className="wrap faq__grid">
          <Reveal>
            <h2>Questions</h2>
            <p className="lead">Something else? Ask us on WhatsApp.</p>
          </Reveal>
          <Reveal delay={0.15}><Faq /></Reveal>
        </div>
      </section>

      <section className="join" id="join">
        <Reveal className="wrap join__inner">
          <img src={asset('/assets/img/logo-light.png')} alt="ENDEMIK mg" className="join__logo" />
          <h2>Want to be part of it?</h2>
          <p className="lead">Message us on WhatsApp to reserve a tee or talk about working together, or follow EndemiK mg on Facebook for news from the field.</p>
          <div className="ctas">
            <a href={RESERVE} target="_blank" rel="noopener" className="btn">Message on WhatsApp</a>
            <a href={asset('/contact/')} className="btn btn--line">All contacts</a>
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
