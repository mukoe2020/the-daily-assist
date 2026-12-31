
import { Footer, Navbar } from "../components/SiteChrome";

const services = [
  {
    tag: "01 · HOSTING",
    title: "Hosting Assistance",
    forText:
      "Enjoy your guests while we help with the preparation, refreshments, serving and tidying up afterwards.",
    inclusions: ["Set & Go", "Set, Serve & Support", "Post-event clean-up"],
    image: "/images/package-hosting.webp",
  },
  {
    tag: "02 · HOUSEHOLD",
    title: "Everyday Home Assistance",
    forText:
      "Keep your home organised with help for cleaning, laundry, ironing and the everyday chores that pile up.",
    inclusions: ["Household support", "Laundry assistance", "Ironing"],
    image: "/images/package-home.webp",
  },
  {
    tag: "03 · TRANSPORT & FAMILY",
    title: "Family & Transport Assistance",
    forText:
      "Get your family where they need to be with pre-arranged transport for daily routines and appointments.",
    inclusions: [
      "School drop-offs & pick-ups",
      "Airport pick-ups & drop-offs",
      "Hospital visits for the elderly",
    ],
    image: "/images/package-family.png",
  },
  {
    tag: "04 · PERSONAL SUPPORT",
    title: "Personal Assistance & Errands",
    forText:
      "Save time with help for shopping, collections and other agreed errands, so you can focus on what matters.",
    inclusions: [
      "Grocery & personal shopping",
      "Prescription collections with authorisation",
      "Dry-cleaning collections",
    ],
    image: "/images/package-errands.png",
  },
] as const;

export default function Home() {
  return (
    <>
      <Navbar activePage="home" />
      <main>

      <section id="home" className="hero">
        <div className="hero-copy">
          <div className="max-w-xl">
            <div className="hero-eyebrow">
              <span>FAMILY SUPPORT • TRANSPORT • EVERYDAY ASSISTANCE</span>
            </div>

            <h1 className="text-5xl font-medium leading-[0.98] md:text-6xl">
              More time for
              <br />
              <span className="italic">what matters.</span>
              <svg
                aria-hidden="true"
                className="hero-underline"
                viewBox="0 0 300 12"
                fill="none"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 8.5C65 4.8 185 2.8 298 5.2C299 5.25 299 6 298 6C180 3.9 65 6.7 2 11C.8 11.2.8 9.1 2 8.5Z"
                  fill="var(--terracotta)"
                  stroke="var(--terracotta)"
                  strokeWidth="0.7"
                />
              </svg>
            </h1>

            <p className="mt-5 max-w-md text-sm leading-6">
              <strong className="block">
                One trusted helping hand for everyday life.
              </strong>
              <span className="mt-3 block">
                From school pick-ups and work commutes to airport transfers,
                household errands, grocery restocking, dry-cleaning collections
                and transport to appointments — we&apos;re here to make your day
                easier.
              </span>
              <span className="mt-3 block">
                One trusted person who understands your routine, values your
                time and is there when you need a helping hand.
              </span>
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a href="/contact#enquiry" className="btn-enquiry">
                Book Your Package
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold"
                style={{ borderColor: "var(--charcoal)" }}
              >
                See All Services
              </a>
            </div>
          </div>
        </div>

        <div className="hero-image-wrap">
          <img
            src="/images/hero-picture.png"
            alt="The Daily Assist founder in a dark studio portrait"
          />
        </div>

      </section>

      <section className="support-bar" aria-label="Everyday support">
        <div className="support-bar-grid">
          <div className="support-bar-item">
            <svg aria-hidden="true" className="support-bar-icon" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 19 7 11l2-4h14l2 4 2 8v4h-4v-3H9v3H5v-4Z" />
              <path d="M7 15h18M10 7l2-3h8l2 3" />
              <circle cx="10" cy="18" r="1.5" />
              <circle cx="22" cy="18" r="1.5" />
            </svg>
            <span className="support-bar-text">
              <strong className="support-bar-title">Transport</strong>
              <span className="support-bar-description">School runs &amp; daily journeys</span>
            </span>
          </div>
          <div className="support-bar-item">
            <svg aria-hidden="true" className="support-bar-icon" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d="m4 14 12-10 12 10" />
              <path d="M8 12v16h16V12M13 28v-9h6v9" />
            </svg>
            <span className="support-bar-text">
              <strong className="support-bar-title">Household Help</strong>
              <span className="support-bar-description">Everyday home tasks</span>
            </span>
          </div>
          <div className="support-bar-item">
            <svg aria-hidden="true" className="support-bar-icon" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 14h22l-2 14H7L5 14Z" />
              <path d="m10 14 6-9 6 9M12 18v6M20 18v6" />
            </svg>
            <span className="support-bar-text">
              <strong className="support-bar-title">Everyday Errands</strong>
              <span className="support-bar-description">Shopping &amp; collections</span>
            </span>
          </div>
        </div>
      </section>

      <section
        id="services"
        className="pt-24 pb-2"
        style={{ background: "#F3F0E8" }}
      >
        <div className="services-content text-center">
          <p className="services-eyebrow">
            <span className="services-eyebrow-line" aria-hidden="true" />
            HOW WE HELP
            <span className="services-eyebrow-line" aria-hidden="true" />
          </p>

          <h2 className="services-heading">
            Practical support for your <span>everyday life.</span>
            <svg viewBox="0 0 300 18" aria-hidden="true">
              <path d="M4 12C80 3 210 2 296 9" />
            </svg>
          </h2>

          <p className="services-subtext">
            From getting the family where they need to be to taking care of
            everyday tasks, we&apos;re here to make your routine easier.
          </p>

          <div className="service-cards-grid">
            {services.map((service) => (
              <article className="service-card" key={service.title}>
                <div className="service-card-copy">
                  <span className="service-card-tag">{service.tag}</span>
                  <h3 className="service-card-title">{service.title}</h3>
                  <p className="service-card-who">{service.forText}</p>
                  <ul className="service-card-list">
                    {service.inclusions.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <a href="/services" className="service-card-link">Learn more</a>
                </div>
                <img className="service-card-photo" src={service.image} alt="" loading="lazy" />
              </article>
            ))}
          </div>

          <section className="purpose" aria-labelledby="purpose-heading">
            <h2 id="purpose-heading" className="purpose-heading">
              Why{" "}
              <span>
                we do
                <svg aria-hidden="true" viewBox="0 0 320 18">
                  <path d="M5 13C90 2 220 2 315 10" />
                </svg>
              </span>{" "}
              what we do.
            </h2>
            <p className="purpose-intro">
              We believe everyday responsibilities shouldn&apos;t have to fall
              entirely on you. The Daily Assist exists to make everyday life more
              manageable through thoughtful, dependable and practical support.
            </p>

            <div className="purpose-grid">
              <article className="purpose-card">
                <div className="purpose-card-top">
                  <span className="purpose-card-number">01</span>
                  <svg aria-hidden="true" className="purpose-icon" viewBox="0 0 48 48">
                    <path d="M8 31c6-5 11-7 17-7 5 0 9 3 15 7" />
                    <path d="M24 24c-5-8-1-15 8-17 1 9-2 15-8 17Z" />
                    <path d="M24 24c2-7 8-10 15-8-2 8-7 11-15 8Z" />
                    <path d="M24 24v16" />
                  </svg>
                </div>
                <h3>Make life easier</h3>
                <p>Taking some of the pressure out of everyday responsibilities.</p>
              </article>

              <article className="purpose-card">
                <div className="purpose-card-top">
                  <span className="purpose-card-number">02</span>
                  <svg aria-hidden="true" className="purpose-icon" viewBox="0 0 48 48">
                    <circle cx="24" cy="24" r="17" />
                    <path d="M24 13v12l8 5" />
                  </svg>
                </div>
                <h3>Give time back</h3>
                <p>Making more room for family, work, rest and what matters.</p>
              </article>

              <article className="purpose-card">
                <div className="purpose-card-top">
                  <span className="purpose-card-number">03</span>
                  <svg aria-hidden="true" className="purpose-icon" viewBox="0 0 48 48">
                    <path d="M24 5c6 4 11 5 17 6v12c0 10-7 16-17 20C14 39 7 33 7 23V11c6-1 11-2 17-6Z" />
                    <path d="M24 31c-7-4-10-8-7-12 2-3 5-3 7-1 2-2 5-2 7 1 3 4 0 8-7 12Z" />
                  </svg>
                </div>
                <h3>Make support dependable</h3>
                <p>
                  Offering practical assistance built around care, trust and
                  responsibility.
                </p>
              </article>
            </div>
          </section>

        </div>
      </section>

      <div style={{ lineHeight: 0, background: "#F3F0E8" }}>
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 24"
          preserveAspectRatio="none"
          style={{ width: "100%", height: "24px", display: "block" }}
        >
          <path
            d="M0,12 C240,24 480,0 720,12 C960,24 1200,0 1440,12 L1440,24 L0,24 Z"
            fill="#7A8B7A"
          />
          <path
            d="M0,12 C240,24 480,0 720,12 C960,24 1200,0 1440,12"
            fill="none"
            stroke="#C67A4A"
            strokeWidth="2"
          />
        </svg>
      </div>
      <section className="personalised-cta">
        <div className="personalised-cta-content">
          <div className="personalised-cta-copy">
            <p className="personalised-cta-eyebrow">
              LET&apos;S MAKE LIFE EASIER
            </p>
            <h2>Need something more personalised?</h2>
            <p>
              Let&apos;s discuss a support package that fits your routine.
            </p>
          </div>
          <a className="personalised-cta-link" href="#services">
            <span>Explore our services</span>
          </a>
        </div>
      </section>

    </main>
      <Footer />
    </>
  );
}
