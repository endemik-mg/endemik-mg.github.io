import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import { profileUrl, ProfileArrow } from '@/components/SpeciesProfile';
import Tees from '@/components/Tees';
import Faq from '@/components/Faq';
import Footer from '@/components/Footer';
import LemurFilm from '@/components/LemurFilm';
import Reviews from '@/components/Reviews';
import { Parallax, Reveal, Stagger, Item } from '@/components/motion';
import { asset, RESERVE, CONTACT, wa } from '@/lib/contact';

const U = (id, q) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&${q}&q=70`;

const LOOKS = [
  ['a', '1627561526813-22c96d5f8401', 'w=900&h=1300', 'Woman in an oversized black tee and sunglasses under city lights', 'Black, night out'],
  ['b', '1790316855870-23655daacd2a', 'w=900&h=700', 'Young man in an oversized white tee and sunglasses', 'White, street'],
  ['c', '1780566758468-ce92e22af6c9', 'w=700&h=900', 'Woman in a long oversized white tee with wide trousers', 'Long and loose'],
  ['d', '1622445275463-afa2ab738c34', 'w=700&h=900', 'Man in a plain oversized white tee and cap', 'Cap and tee'],
  ['e', '1663573688915-c45fb3b45bba', 'w=900&h=700', 'Woman in a white tee and black trousers on a city street', 'City white'],
];

const LEMURS = [
  ['1562550700-2df2d4e06b24', 'Ring-tailed lemur walking along a log', 'EN', 'Ring-tailed lemur', 'Lemur catta · Maky', 'The famous striped tail. It lives in the dry forests and spiny bush of the south, and spends more time on the ground than any other lemur.', 'ring-tailed-lemur'],
  ['1765557536291-a5135e845e42', "Verreaux's sifaka clinging to a tree with its baby", 'CR', "Verreaux's sifaka", 'Propithecus verreauxi', 'A white leaper of the southern forests. When it has to cross open ground, it bounds sideways on its back legs.', 'verreauxs-sifaka'],
  ['1779574230076-5c2a797ac6b6', "Coquerel's sifaka holding green leaves", 'CR', "Coquerel's sifaka", 'Propithecus coquereli', 'White coat, chestnut arms. It lives in the dry forests of the northwest and eats leaves, flowers and fruit.', 'coquerels-sifaka'],
  ['1792986938320-625a690b7fa8', 'Black-and-white ruffed lemur with amber eyes', 'CR', 'Black-and-white ruffed lemur', 'Varecia variegata', 'A loud fruit-eater of the eastern rainforests, and an important seed disperser for the trees it lives in.', 'black-and-white-ruffed-lemur'],
  ['1781642349363-2fdacb95fe54', 'Indri clinging to a tree trunk high in the forest', 'CR', 'Indri', 'Indri indri', 'The largest living lemur, famous for its haunting song that carries across the eastern rainforest.', 'indri'],
];

const WORK = [
  ['field-frog', 'Endemik Field School', 'From 2027', 'Malagasy university students will spend ten days in the rainforest, learning field methods in Malagasy. Each student will then have three months of mentoring for a research project.', 'Selected students will attend free of charge. They’ll study lemurs, frogs, birds and plants and spend time with people who live beside the forest.'],
  ['ravenala', 'Nosy Ala', 'From 2027', 'We plan to work with local families to grow small islands of native trees beside existing forest. Birds, bats and lemurs can carry seeds from one island to the next.', 'Families will raise seedlings and receive payment for each tree still alive after a year. We plan to label each island and show it on a public map.'],
  ['maki', 'Endemik wear', 'Now', 'Our first collection features four lemurs. Each tee pairs an illustration with a field label showing the species’ scientific name, habitat and conservation status.'],
];

const cr = (href, name) => <a href={`${href}?utm_source=endemik&utm_medium=referral`}>{name}</a>;

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <section className="section work" id="work">
          <div className="wrap">
            <h2>What we do</h2>
            <div className="work__grid">
              {WORK.map(([plate, title, when, description, more]) => (
                <article key={title}>
                  <div className="work__top">
                    <img src={asset(`/assets/img/${plate}.jpg`)} alt="" loading="lazy" />
                    <span>{when}</span>
                  </div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  {more && <details><summary>Program details</summary><p>{more}</p></details>}
                  {plate === 'maki' && <a className="drop-link" href="#tees">See the tees</a>}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section about" id="about">
          <Parallax className="about__landscape">
            <img className="about__photo" src={U('1570742544137-3a469196c32b', 'w=1200')} alt="Avenue of the Baobabs near Morondava at sunrise" loading="lazy" />
          </Parallax>
          <div className="wrap about__grid" id="story">
            <div className="about__text">
              <h2>About us</h2>
              <p>We’re a Malagasy conservation team based between Farafangana and Ranomafana, in the southeast of the island.</p>
              <p>The striped tail in our logo belongs to the maky. You’ll find it on one of our first four tees, along with the name scientists use for it, Lemur catta.</p>
              <p>We’re preparing two projects for 2027. At the Field School, students will learn to study wildlife in Malagasy. Through Nosy Ala, families will grow patches of native forest beside the trees that remain.</p>
              <details className="about__name">
                <summary>About the name</summary>
                <img src={asset('/assets/img/logo.png')} alt="ENDEMIK mg" className="about__logo" />
              <dl>
                <div><dt className="about__en">EN</dt><dd>The red EN stands for Endangered on the IUCN Red List.</dd></div>
                <div><dt>I</dt><dd>The striped I is the tail of a ring-tailed lemur.</dd></div>
                <div><dt>K</dt><dd>The Malagasy alphabet has no c or q. We took the English word “endemic” and the French “endémique” and gave them a Malagasy ending.</dd></div>
              </dl>
              </details>
            </div>
          </div>
        </section>

        <section className="section" id="lemurs">
          <div className="wrap">
            <Reveal className="section__head section__head--split">
              <div>
                <h2>Meet the lemurs</h2>
                <p className="profile-note">Species profiles by New England Primate Conservancy</p>
              </div>
              <p className="lead">In 2020 the IUCN found that 103 of the 107 lemur species still living were threatened, and about a third were Critically Endangered.</p>
            </Reveal>
            <div className="cards">
              {LEMURS.map(([id, alt, st, h, latin, p, slug]) => (
                <a className="card" key={id} href={profileUrl(slug)} target="_blank" rel="noopener noreferrer"
                  aria-labelledby={`name-${slug} action-${slug}`}>
                  <div className="card__img">
                    <img src={U(id, 'w=700&h=880')} alt={alt} loading="lazy" />
                    <span className={`chip chip--${st.toLowerCase()}`}>{st}</span>
                  </div>
                  <div className="card__body">
                    <h3 id={`name-${slug}`}>{h}</h3>
                    <p className="mono">{latin}</p>
                    <p className="card__fact">{p}</p>
                  </div>
                  <span className="card__link" id={`action-${slug}`}>
                    Species profile <ProfileArrow />
                  </span>
                </a>
              ))}
            </div>
            <p className="footnote">On the IUCN Red List, EN means Endangered and CR means Critically Endangered. We check each species’ status before printing.</p>
          </div>
        </section>

        <LemurFilm />

        <section className="section" id="tees">
          <div className="wrap">
            <Reveal className="section__head section__head--split">
              <div>
                <h2>Four lemurs, four tees</h2>
                <a className="drop-link" href="https://www.facebook.com/permalink.php?story_fbid=pfbid02gdtVGRpJSZZVf89qxLkJbWTdRFQxK2yCp926qfY6G6RPUtGX45gB4LKGkzmY4Zs8l&id=61597005871701" target="_blank" rel="noopener">
                  See Drop 01 on Facebook
                  <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M3 13 13 3M3 3h10v10" /></svg>
                </a>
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
                {[['Front', 'We screen-print the lemur or a detail you can recognise, like the rings on a maky’s tail.'], ['Back', "A field label gives the lemur’s names, habitat and conservation status."], ['Neck label', 'The EN badge, your size, and one fact about the lemur to start a conversation.']].map(([h, p], i) => (
                  <Item as="li" key={h}><b>0{i + 1}</b><div><h4>{h}</h4><p>{p}</p></div></Item>
                ))}
              </Stagger>
            </Reveal>
          </div>
        </section>

        <Reviews />

        <section className="section support" id="support">
          <div className="wrap">
            <Reveal className="section__head section__head--split">
              <div>
                <h2>Support us</h2>
              </div>
              <p className="lead">We are setting ENDEMIK mg up as a registered association. Until it has its own bank account, we are not taking donations through this site. Here is how you can help now.</p>
            </Reveal>
            <Stagger className="fit support__grid" gap={0.1}>
              {[['Partner with us', 'We’d like to plan both projects with local villages, universities, parks and research stations.'], ['Fund a program', 'Ask us for the project outline, budget and work plan for 2027 to 2029.'], ['Lend equipment or time', 'Binoculars, GPS units, field guides, sound recorders, or a few days of teaching in the field.'], ['Reserve a tee', 'Choose a lemur from our first collection and send us your size on WhatsApp.']].map(([h, p], i) => (
                <Item key={h}><span>0{i + 1}</span><h4>{h}</h4><p>{p}</p></Item>
              ))}
            </Stagger>
            <Reveal className="support__cta">
              <a href={`mailto:${CONTACT.email}`} className="btn">Email us</a>
              <a href={wa("Hi ENDEMIK! I’d like to support your conservation work.")} target="_blank" rel="noopener" className="btn btn--line">Message on WhatsApp</a>
            </Reveal>
          </div>
        </section>

        <section className="section faq" id="faq">
          <div className="wrap faq__grid">
            <Reveal>
              <h2>Questions</h2>
              <a className="lead" href={wa('')} target="_blank" rel="noopener">Something else? Ask us on WhatsApp.</a>
            </Reveal>
            <Reveal delay={0.15}><Faq /></Reveal>
          </div>
        </section>
      </main>

      <Footer>
        <details><summary>Photos &amp; illustrations</summary>
        <p className="small">Illustrations ·{' '}
          <a href="https://www.pinterest.com/pin/429108670738850393/">Bilder-Atlas zur wissenschaftlich-populären Naturgeschichte der Wirbelthiere</a>,{' '}
          <a href="https://www.pinterest.com/pin/327285097898922450/">Ravenala madagascariensis</a>,{' '}
          <a href="https://www.pinterest.com/pin/519954719476304083/">Dictionnaire universel d’histoire naturelle</a>.
        </p>
        <p className="small">From Unsplash by{' '}
          {cr('https://unsplash.com/@davidclode', 'David Clode')}, {cr('https://unsplash.com/@jcguarinpenaranda', 'Juan Camilo Guarin P')}, {cr('https://unsplash.com/@brewbottle', 'Bob Brewer')}, {cr('https://unsplash.com/@samtakespictures', 'Sam')}, {cr('https://unsplash.com/@rafaelpeier', 'Rafael Peier')} and {cr('https://unsplash.com/@yasmine_photo', 'Yasmine Arfaoui')}.
          {' '}Lookbook photos by {cr('https://unsplash.com/photos/9Dl3xyR1CDk', 'Alimarel')}, {cr('https://unsplash.com/photos/EOtK1E6L5Ok', 'Albert Luphahla')}, {cr('https://unsplash.com/photos/eDu-mxcMpXY', 'Anton K Wibowo')} and {cr('https://unsplash.com/photos/ogmenj2NGho', 'Mediamodifier')} ({cr('https://unsplash.com/photos/3ZVlU7xF0PM', 'and here')}).
          {' '}Blank tees for the mockups by {cr('https://unsplash.com/photos/4rUYuwJ2vGw', 'mockupbee')}, {cr('https://unsplash.com/photos/Cs4GVbMqKGY', 'Ryan Hoffman')}, {cr('https://unsplash.com/photos/Z_8Fx39Bl0o', 'Joshua Díaz')} and {cr('https://unsplash.com/photos/8ACmRoleM24', 'Avtar Singh')}.
          {' '}Models wearing the tees by {cr('https://unsplash.com/photos/-jEnBG6BMVw', 'Alexander Mass')}, {cr('https://unsplash.com/photos/JWBeQfrOqhw', 'Ernest Flowers')}, {cr('https://unsplash.com/photos/e2gyCkNhPaU', 'Abdullah Arain')} and {cr('https://unsplash.com/photos/Dddi23xkZGc', 'Joseph Okon')}.
          {' '}Lemur video by {cr('https://www.pexels.com/@enginakyurt', 'Engin Akyurt')} on Pexels.
          {' '}Tee artwork by ENDEMIK.
        </p>
        </details>
        <p className="small muted">The EN badge refers to the Red List category code only. ENDEMIK is not affiliated with or endorsed by IUCN.</p>
      </Footer>
    </>
  );
}
