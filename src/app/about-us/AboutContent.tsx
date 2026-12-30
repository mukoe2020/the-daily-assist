import "./AboutContent.css";

const values = [
  ["M12 3l8 3v5c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6ZM8.5 12l2.5 2.500 4.500-5", "Dependable, always", "You can count on us to show up, follow through and do things properly."],
  ["M12 20C2 14 3 4 9 5c1.500.3 2.500 1.500 3 2.500.500-1 1.500-2.200 3-2.500 6-1 7 9-3 15Z", "Thoughtful, not transactional", "We take time to understand what matters to you, and we care about the details."],
  ["M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7ZM2 20c0-9 14-9 14 0M16 5a3 3 0 0 1 0 6M17 14c3 0 5 2 5 6", "Responsible & respectful", "We treat your home, your time and your privacy with the utmost respect."],
] as const;

export default function AboutContent({
  founderImage = "/images/pamela-introduction.png",
  storyImage = "/images/story-image.jpg",
  servicesHref = "/#services",
}: {
  founderImage?: string;
  storyImage?: string;
  servicesHref?: string;
}) {
  return (
    <div className="ac">
      <section id="about-daily-assist" className="ac-wrap ac-two">
        <img src={founderImage} alt="Pamela Mukonda in a white coat with a stethoscope" />
        <div>
          <p className="ac-kicker">A Little Introduction</p>
          <h2>Hello, I’m Pamela.</h2>
          <p><strong>Pamela Mukonda</strong> (MBChB), Founder of The Daily Assist.</p>
          <p>I started The Daily Assist with a desire to make everyday life a little easier for individuals and families.</p>
          <p>I understand that between work, family responsibilities, school runs, shopping and everyday commitments, life can become overwhelming. Sometimes, what makes the biggest difference is simply having someone dependable to help.</p>
          <p>I believe good assistance goes beyond completing tasks. It is about understanding people&apos;s needs, being reliable and treating every responsibility with care.</p>
          <p className="ac-quote">Through The Daily Assist, I hope to build a service that people feel comfortable relying on, giving them more time and space to focus on what matters most.</p>
        </div>
      </section>

      <section className="ac-background">
        <div className="ac-wrap ac-centre">
          <p className="ac-kicker">My Background</p>
          <h2>A medical and professional foundation.</h2>
          <p>My professional journey has given me experience in different areas, but one thing has remained consistent: working with people, understanding their needs and taking responsibility.</p>
          <div className="ac-background-list">
            <article>
              <span className="ac-background-tag">01 · Medical</span>
              <h3>Medical Education – MBChB</h3>
              <p>As a medical graduate with a background in Human Biology and healthcare, I have developed an appreciation for compassion, patience, confidentiality and attention to detail.</p>
            </article>
            <article>
              <span className="ac-background-tag">02 · Business</span>
              <h3>Procurement &amp; Business Management – Ubuntu</h3>
              <p>As Co-founder and Procurement &amp; Sales Manager at Ubuntu, a hospital supplies and equipment business, I have gained experience in sourcing, supplier coordination, sales and client relationships.</p>
            </article>
            <article>
              <span className="ac-background-tag">03 · Shopping</span>
              <h3>Personal Shopping</h3>
              <p>My experience as a personal shopper has involved helping clients find clothing and everyday essentials according to their preferences, needs and budgets.</p>
            </article>
            <article>
              <span className="ac-background-tag">04 · Service</span>
              <h3>Customer Service &amp; Sales – Simbisa Brands (Chicken Inn)</h3>
              <p>During my time at Simbisa Brands, I was recognised as Best Sales Representative and Top Cashier for my performance in sales, upselling and customer service.</p>
            </article>
          </div>
          <p className="ac-background-summary">These experiences have shaped the approach behind The Daily Assist: organised, professional, considerate and dependable support.</p>
        </div>
      </section>

      <section id="our-story" className="ac-wrap ac-two ac-story">
        <div>
          <p className="ac-kicker">Our Story</p>
          <h2>How The Daily Assist began</h2>
          <p>The Daily Assist was born from a simple understanding: people are often doing too much on their own.</p>
          <p>Parents juggle work, traffic, school runs, groceries and home responsibilities. Busy professionals struggle to balance their careers with everyday commitments. Families sometimes need an extra pair of hands but don&apos;t know who they can confidently rely on.</p>
          <p>I recognised that the problem wasn&apos;t that people couldn&apos;t cope. It was that they were carrying too much without dependable support.</p>
          <p>I wanted to create a service that could make a practical difference in people&apos;s everyday lives — one that offers assistance with care, consistency and understanding.</p>
          <p>The Daily Assist is built around that idea: making everyday responsibilities more manageable, one task at a time.</p>
        </div>
        <img src={storyImage} alt="A bright living room with a vase of greenery on a wooden table" />
      </section>

      <section className="ac-wrap ac-centre ac-values">
        <p className="ac-kicker">Our Mission &amp; Values</p>
        <h2>What We Stand For</h2>
        <p>Our mission is to make everyday life easier, safer and more organised for the people we serve. Our values guide everything we do.</p>
        <div className="ac-cards">
          {values.map(([d, title, text]) => (
            <article key={title}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="ac-cta">
        <svg viewBox="0 0 1280 60" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 8C150 10 230 42 420 40C700 36 850 4 1080 14C1180 18 1240 30 1280 34V60H0Z" />
        </svg>
        <div>
          <h2>Need a helping hand?</h2>
          <p>Explore our services and find the support that fits your routine.</p>
          <a href={servicesHref}>Explore Our Services</a>
        </div>
      </section>
    </div>
  );
}
