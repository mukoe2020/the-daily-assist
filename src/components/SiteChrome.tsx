import Link from "next/link";
import { CurrentYear } from "./CurrentYear";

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
          EVERYDAY SUPPORT • THOUGHTFULLY DELIVERED
        </span>
      </span>
    </Link>
  );
}

type ActivePage = "home" | "services" | "how-it-works" | "trust-safety" | "about-us" | "contact";

const navigationLinks: {
  label: string;
  href: string;
  activePage?: ActivePage;
}[] = [
  { label: "Home", href: "/", activePage: "home" },
  { label: "Services", href: "/services", activePage: "services" },
  { label: "About Us", href: "/about-us", activePage: "about-us" },
  { label: "Trust & Safety", href: "/trust-safety", activePage: "trust-safety" },
  { label: "How It Works", href: "/how-it-works", activePage: "how-it-works" },
  { label: "Contact Us", href: "/contact#enquiry", activePage: "contact" },
];

export function Navbar({ activePage }: { activePage: ActivePage }) {
  return (
    <header className="header">
      <BrandLockup placement="header" />

      <nav className="hidden flex-1 items-center justify-center gap-4 md:flex lg:gap-6" aria-label="Main navigation">
        {navigationLinks.map((item) => {
          const isActive = item.activePage === activePage;

          return (
            <Link
              key={item.label}
              href={item.href}
              className={`nav-link${isActive ? " nav-link-active" : ""}`}
              aria-current={isActive ? "page" : undefined}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <Link href="/contact#enquiry" className="btn-enquiry desktop-enquiry">
        Book Now
      </Link>

      <Link href="/contact#enquiry" className="btn-enquiry mobile-enquiry md:hidden">
        Book Now
      </Link>
    </header>
  );
}

export function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="footer-grid mx-auto">
        <div className="footer-brand text-left">
          <BrandLockup placement="footer" />

          <p className="mt-4 max-w-[220px] text-xs leading-5 text-ivory/85">
            Practical help and thoughtful
            <br />
            support for everyday life.
          </p>

          <div className="mt-4 flex gap-3">
            <a
              href="https://instagram.com/thedailyassist.zm"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-charcoal text-ivory transition-colors hover:bg-terracotta"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a
              href="https://www.facebook.com/share/p/1ANdjhevHi/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-charcoal text-ivory transition-colors hover:bg-terracotta"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor">
                <path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V13h2.8v8h3.4Z" />
              </svg>
            </a>
            <a
              href="https://wa.me/260967387192"
              aria-label="WhatsApp"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-charcoal text-ivory transition-colors hover:bg-terracotta"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 11.6a8 8 0 0 1-11.8 7L4 20l1.4-4A8 8 0 1 1 20 11.6Z" />
                <path d="M9 8.5c.3-.6.7-.5 1-.5l.8 1.8c.1.3-.3.7-.6 1 .5 1.2 1.5 2.1 2.7 2.6.3-.3.7-.8 1-.8l1.8.9c.3.2.2.8-.1 1.1-.6.7-1.4 1-2.4.7-2.7-.8-4.7-2.8-5.3-4.6-.4-1.1.2-1.9 1.1-2.2Z" />
              </svg>
            </a>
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

        <div className="footer-explore">
          <h3 className="mb-5 text-lg font-semibold">Explore</h3>
          <ul className="space-y-3 text-sm text-ivory/70">
            <li><Link href="/" className="hover:text-ivory">Home</Link></li>
            <li><Link href="/services" className="hover:text-ivory">Our Services</Link></li>
            <li><Link href="/about-us" className="hover:text-ivory">About Us</Link></li>
          </ul>
        </div>

        <div className="footer-support">
          <h3 className="mb-5 text-lg font-semibold">Support</h3>
          <ul className="space-y-3 text-sm text-ivory/70">
            <li><Link href="/trust-safety" className="hover:text-ivory">Trust &amp; Safety</Link></li>
            <li><Link href="/how-it-works" className="hover:text-ivory">How It Works</Link></li>
            <li><Link href="/contact" className="hover:text-ivory">Contact &amp; Book</Link></li>
          </ul>
        </div>

        <div className="footer-ready">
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

      <div className="mx-auto mt-14 flex max-w-6xl flex-col items-center gap-1 border-t border-ivory/20 pt-6 text-center text-xs text-ivory/60 md:flex-row md:justify-center md:gap-4">
        <span>© <CurrentYear /> The Daily Assist. All rights reserved.</span>
        <span className="text-ivory/50">
          Designed &amp; developed by{" "}
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=yourname@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="developer-credit-link"
          >
            Memory
          </a>
          .
        </span>
      </div>
    </footer>
  );
}
