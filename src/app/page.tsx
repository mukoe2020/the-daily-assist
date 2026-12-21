
import Link from "next/link";

const services = [
  {
    number: "01",
    title: "Transport & School Runs",
    description:
      "School pick-ups, drop-offs, work commutes and airport transfers.",
    icon: "car",
  },
  {
    number: "02",
    title: "Household Assistance",
    description:
      "Cleaning supervision and household coordination.",
    icon: "house",
  },
  {
    number: "03",
    title: "Shopping & Errands",
    description:
      "Groceries, kitchen restocking and everyday shopping.",
    icon: "basket",
  },
  {
    number: "04",
    title: "Appointments & Collections",
    description:
      "Transport to appointments, dry-cleaning and prescription collections.",
    icon: "calendar",
  },
] as const;

function BrandLockup({ placement }: { placement: "header" | "footer" }) {
  return (
    <Link
      href="/"
      className={`brand-lockup ${placement === "footer" ? "footer-logo" : "nav-logo"}`}
      aria-label="The Daily Assist home"
    >
      <img
        src="/images/navbar-icon.png"
        alt=""
        className="brand-lockup-icon"
      />
      <span className="brand-lockup-text">
        <span className="logo-the-row">
          <span className="logo-the">THE</span>
        </span>
        <span className="logo-main">DAILY ASSIST</span>
        <span className="logo-tag">
          LIFESTYLE • ORGANIZING • CONCIERGE
        </span>
      </span>
    </Link>
  );
}

export default function Home() {
  return (
    <main>
     
      <header className="header">
        <BrandLockup placement="header" />

        <nav className="hidden flex-1 items-center justify-center gap-4 md:flex lg:gap-6">
          <a href="#home" className="nav-link nav-link-active">Home</a>
          <a href="#services" className="nav-link">Services</a>
          <a href="#services" className="nav-link">How It Works</a>
          <a href="#about" className="nav-link">About</a>
          <a href="#contact" className="nav-link">Contact</a>
        </nav>

        <a href="#contact" className="btn-enquiry desktop-enquiry">
          Make an Enquiry
        </a>

        <a href="#contact" className="btn-enquiry mobile-enquiry md:hidden">
          Make an Enquiry
        </a>
      </header>

      <section id="home" className="hero">
        <div className="hero-copy">
          <div className="max-w-xl">
            <div className="hero-eyebrow">
              <svg aria-hidden="true" width="32" height="10" viewBox="0 0 32 10" fill="none">
                <path d="M1 8 C8 3 18 2 31 4" stroke="#657B65" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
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
            src="/images/hero-image.png"
            alt="A mother walking with her daughter"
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
              <span className="support-bar-description">Home tasks &amp; coordination</span>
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
        className="py-24"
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
              <article className="service-card" key={service.number}>
                <div className="service-card-icon-box">
                  <svg
                    aria-hidden="true"
                    className="service-card-icon"
                    viewBox="0 0 32 32"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {service.icon === "car" && (
                      <>
                        <path d="M5 20 7 11l2-4h14l2 4 2 9v4h-4v-3H9v3H5v-4Z" />
                        <path d="M7 15h18M10 7l2-3h8l2 3" />
                        <circle cx="10" cy="19" r="1.5" />
                        <circle cx="22" cy="19" r="1.5" />
                      </>
                    )}
                    {service.icon === "house" && (
                      <>
                        <path d="m3 14 13-11 13 11" />
                        <path d="M7 12v17h18V12M13 29V18h6v11" />
                      </>
                    )}
                    {service.icon === "basket" && (
                      <>
                        <path d="M4 13h24l-2 16H6L4 13Z" />
                        <path d="m10 13 6-9 6 9M12 17v7M20 17v7" />
                      </>
                    )}
                    {service.icon === "calendar" && (
                      <>
                        <rect x="5" y="7" width="22" height="22" rx="2" />
                        <path d="M10 4v6M22 4v6M5 13h22m-15 7 3 3 6-7" />
                      </>
                    )}
                  </svg>
                </div>
                <div className="service-card-copy">
                  <h3 className="service-card-title">
                    <span className="service-card-number">
                      {service.number}
                    </span>
                    <span>{service.title}</span>
                  </h3>
                  <p className="service-card-description">
                    {service.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div style={{ lineHeight: 0, background: "#F3F0E8" }}>
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 60"
          preserveAspectRatio="none"
          style={{ width: "100%", height: "60px", display: "block" }}
        >
          <path
            d="M0,30 C240,60 480,0 720,30 C960,60 1200,0 1440,30 L1440,60 L0,60 Z"
            fill="#7A8B7A"
          />
          <path
            d="M0,30 C240,60 480,0 720,30 C960,60 1200,0 1440,30"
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

<footer id="contact" className="footer">

  <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-12 md:grid-cols-4">

    {/* Brand */}
    <div className="text-left">
      <BrandLockup placement="footer" />

      <p className="mt-4 max-w-[220px] text-xs leading-5 text-ivory/85">
        Practical help and thoughtful
        <br />
        support for everyday life.
      </p>

      <div className="mt-4 flex gap-3">
        <span
          role="img"
          aria-label="Instagram"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-charcoal text-ivory transition-colors hover:bg-terracotta"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
          </svg>
        </span>
        <span
          role="img"
          aria-label="Facebook"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-charcoal text-ivory transition-colors hover:bg-terracotta"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor">
            <path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V13h2.8v8h3.4Z" />
          </svg>
        </span>
        <span
          role="img"
          aria-label="WhatsApp"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-charcoal text-ivory transition-colors hover:bg-terracotta"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 11.6a8 8 0 0 1-11.8 7L4 20l1.4-4A8 8 0 1 1 20 11.6Z" />
            <path d="M9 8.5c.3-.6.7-.5 1-.5l.8 1.8c.1.3-.3.7-.6 1 .5 1.2 1.5 2.1 2.7 2.6.3-.3.7-.8 1-.8l1.8.9c.3.2.2.8-.1 1.1-.6.7-1.4 1-2.4.7-2.7-.8-4.7-2.8-5.3-4.6-.4-1.1.2-1.9 1.1-2.2Z" />
          </svg>
        </span>
        <span
          role="img"
          aria-label="TikTok"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-charcoal text-ivory transition-colors hover:bg-terracotta"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor">
            <path d="M15.5 3h3c.2 1.7 1.2 3.2 3 3.8v3c-1.8-.1-3.5-.8-4.8-2v6.8a6 6 0 1 1-6-6h.8v3.2h-.8a2.8 2.8 0 1 0 2.8 2.8V3Z" />
          </svg>
        </span>
      </div>
    </div>

    {/* Explore */}
    <div>
      <h3 className="mb-5 text-lg font-semibold">Explore</h3>
      <ul className="space-y-3 text-sm text-ivory/70">
        <li><a href="#home" className="hover:text-ivory">Home</a></li>
        <li><a href="#services" className="hover:text-ivory">Services</a></li>
        <li><a href="#about" className="hover:text-ivory">About Us</a></li>
        <li><a href="#contact" className="hover:text-ivory">Contact</a></li>
      </ul>
    </div>

    {/* Support */}
    <div>
      <h3 className="mb-5 text-lg font-semibold">Support</h3>
      <ul className="space-y-3 text-sm text-ivory/70">
        <li><a href="#services" className="hover:text-ivory">Our Services</a></li>
        <li><a href="#about" className="hover:text-ivory">How It Works</a></li>
        <li><a href="#contact" className="hover:text-ivory">Trust & Safety</a></li>
        <li><a href="#contact" className="hover:text-ivory">Get in Touch</a></li>
      </ul>
    </div>

    {/* Booking */}
    <div>
      <h3 className="mb-4 text-[32px] leading-[1.1] font-bold">
        <span className="block text-ivory">Ready for a</span>
        <span className="block italic" style={{ color: "var(--terracotta)" }}>
          little extra help?
        </span>
      </h3>

      <p className="mb-6 text-sm leading-6 text-ivory opacity-[0.85]">
        We&apos;d love to hear how we can make your everyday life easier.
      </p>

      <a
        href="https://wa.me/260967387192"
        target="_blank"
        rel="noopener noreferrer"
        className="btn-whatsapp"
      >
        Book on WhatsApp
      </a>

      <div className="mt-4 space-y-1 text-sm leading-[1.6] text-ivory opacity-[0.85]">
        <a href="mailto:thedailyassist01@gmail.com" className="flex items-center gap-2">
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m4 7 8 6 8-6" />
          </svg>
          <span>Email: thedailyassist01@gmail.com</span>
        </a>
        <a href="tel:+260958187073" className="flex items-center gap-2">
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 3h3l1.5 4-2 1.5a15 15 0 0 0 6 6l1.5-2 4 1.5v3c0 1.1-.9 2-2 2C10.7 19 5 13.3 5 6c0-1.7.9-3 2-3Z" />
          </svg>
          <span>Phone: +260 958 187 073</span>
        </a>
      </div>
    </div>

  </div>

  {/* Copyright */}
  <div className="mx-auto mt-14 max-w-6xl border-t border-ivory/20 pt-6 text-center text-xs text-ivory/60">
    © 2026 The Daily Assist. All rights reserved.
  </div>
</footer>

    </main>
  );
}
