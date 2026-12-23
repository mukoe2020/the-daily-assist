
import { Footer, Navbar } from "../components/SiteChrome";

const services = [
  {
    title: "Hosting Assistance — Set & Go",
    description: "Set, Serve & Support",
    icon: "house",
  },
  {
    title: "The Everyday Home Package",
    description: "Thoughtful everyday help at home.",
    icon: "sparkles",
  },
  {
    title: "School Runs & Family Support",
    description: "Safe, reliable school runs for every family.",
    icon: "car",
    inclusiveSupport: {
      title: "Inclusive School Runs - Special Needs Support",
      description:
        "We also cater for children with special needs - including wheelchair users and children with Down syndrome. Safe pick-up, caring support, and drop-off at school.",
    },
  },
  {
    title: "Airport & Everyday Transport",
    description: "Airport transfers and everyday rides.",
    icon: "plane",
  },
  {
    title: "Medical Appointment & Companion Support",
    description: "No medical treatment, diagnosis or prescribing.",
    icon: "medical",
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
              <a href="#contact" className="btn-enquiry">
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
            Practical support for your everyday life.
          </h2>

          <p className="services-subtext">
            From getting the family where they need to be to taking care of
            everyday tasks, we&apos;re here to make your routine easier.
          </p>

          <div className="service-cards-grid">
            {services.map((service) => (
              <article className="service-card" key={service.title}>
                <div className="service-card-icon-box">
                  <svg
                    aria-hidden="true"
                    className="service-card-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {service.icon === "house" && (
                      <>
                        <path d="m3 10 9-7 9 7" />
                        <path d="M5 9v12h14V9" />
                        <path d="M9 21v-7h6v7" />
                      </>
                    )}
                    {service.icon === "sparkles" && (
                      <>
                        <path d="m12 3 1.8 5.6a2 2 0 0 0 1.3 1.3L21 12l-5.9 2.1a2 2 0 0 0-1.3 1.3L12 21l-1.8-5.6a2 2 0 0 0-1.3-1.3L3 12l5.9-2.1a2 2 0 0 0 1.3-1.3L12 3Z" />
                        <path d="M19 3v4M21 5h-4M5 19v2M6 20H4" />
                      </>
                    )}
                    {service.icon === "car" && (
                      <>
                        <path d="M5 18v-4l2-7h10l2 7v4" />
                        <path d="M5 14h14M8 10h8M5 18h14" />
                        <path d="M7 18v2M17 18v2M7 16h.01M17 16h.01" />
                      </>
                    )}
                    {service.icon === "plane" && (
                      <path d="M17.8 19.2 16 11l3.5-3.5c.8-.8 1.4-2.1 1.4-3 0-.8-.6-1.4-1.4-1.4-.9 0-2.2.6-3 1.4L13 8 4.8 6.2c-.5-.1-1 .1-1.2.5l-.5 1c-.2.5 0 1 .5 1.2l5.5 2.2-2.8 2.8-2.2-.5c-.4-.1-.8 0-1 .4l-.3.6c-.2.4-.1.9.3 1.1l3 1.1 1.1 3c.2.4.7.5 1.1.3l.6-.3c.4-.2.5-.6.4-1l-.5-2.2 2.8-2.8 2.2 5.5c.2.5.7.7 1.2.5l1-.5c.4-.2.6-.7.5-1.2Z" />
                    )}
                    {service.icon === "medical" && (
                      <>
                        <rect x="3" y="4" width="18" height="18" rx="2" />
                        <path d="M16 2v4M8 2v4M3 10h18M14 15h4M16 13v4" />
                      </>
                    )}
                  </svg>
                </div>
                <div className="service-card-copy">
                  <h3 className="service-card-title">{service.title}</h3>
                  <p className="service-card-description">
                    {service.description}
                  </p>
                  {"inclusiveSupport" in service && (
                    <div className="service-card-inclusive">
                      <div className="service-card-inclusive-title">
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
                        </svg>
                        <h4>{service.inclusiveSupport.title}</h4>
                      </div>
                      <p>{service.inclusiveSupport.description}</p>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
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
