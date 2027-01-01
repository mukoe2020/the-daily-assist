import "./TrustSafety.css";

const promises = [
  ["M12 3l8 3v5c0 5-3.500 8.500-8 10-4.500-1.500-8-5-8-10V6ZM8.500 12l2.500 2.500 4.500-5", "Vetted & Verified", "ID checks and references for every driver and helper."],
  ["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM3.500 10H10M14 10h6.500M12 14v7", "Safe Driving", "Seatbelts always, careful driving, child seats on request."],
  ["M4 4h16v13h-5l-3 4-3-4H4ZM12 13s-3-2.500-3-4.500a3 3 0 0 1 6 0c0 2-3 4.500-3 4.500Z", "Live Updates", "WhatsApp updates at pick-up and drop-off, so you always know."],
  ["M8 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM16 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM2 21c0-7 12-7 12 0M10 21c0-7 12-7 12 0", "Trusted Helpers", "The same familiar faces your family knows and trusts."],
  ["M12 3l8 3v5c0 5-3.500 8.500-8 10-4.500-1.500-8-5-8-10V6ZM12 16c-7-5-2-10 0-6 2-4 7 1 0 6Z", "Privacy & Care", "Your home, children and personal details treated with respect."],
  ["M3 4h13v10H9l-4 3v-3H3ZM19 9h2v9h-2v3l-4-3h-5", "Clear Communication", "No surprises. We confirm every booking before we arrive."],
] as const;

export default function TrustSafety({
  formUrl = "/The-Daily-Assist-Indemnity-Form.pdf",
}: {
  formUrl?: string;
}) {
  return (
    <div className="ts">
      <section className="ts-hero">
        <div className="ts-photo-wrap">
          <img src="/images/safety-hero.jpg" alt="A smiling driver in a yellow jersey behind the wheel" />
        </div>
        <div>
          <h1>Trust &amp; <em>Safety</em></h1>
          <svg className="ts-slash" viewBox="0 0 420 22" aria-hidden="true">
            <path d="M4 18C120 6 280 2 416 12" />
          </svg>
          <p className="ts-tag">Your trust matters in everything we do.</p>
          <p>
            We understand that inviting someone to assist with your family, home
            and everyday responsibilities requires confidence. From responsible
            driving and thoughtful transport arrangements to respectful assistance
            at home, we are committed to safety, clear communication and
            accountability at every step.
          </p>
          <p className="ts-actions">
            <a className="ts-btn" href="/contact#enquiry">Get in Touch</a>
            <a href="/how-it-works">How It Works</a>
          </p>
        </div>
        <svg className="ts-wave" viewBox="0 0 1184 90" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 25C110 55 220 80 360 80C560 80 720 45 900 30C1020 20 1100 25 1184 45V90H0Z" />
        </svg>
      </section>

      <section className="ts-wrap">
        <p className="ts-kicker">— Our Promise —</p>
        <h2>Safety first, <em>always</em></h2>
        <ul>
          {promises.map(([d, title, text]) => (
            <li key={title}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="ts-form">
        <div>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 3h9l5 5v13H5ZM14 3v5h5M8 11h8M8 14h5M13 18l2 2 4-4" />
          </svg>
          <div>
            <h2>
              <a href={formUrl} download>Indemnity Form</a>
            </h2>
            <p>
              Please download, complete and sign before your first booking. Send the signed copy back to us by email or on WhatsApp.
            </p>
            <p className="ts-actions">
              <a className="ts-btn" href={formUrl} download>Download Indemnity Form</a>
              <a
                className="ts-outline"
                href="https://mail.google.com/mail/?view=cm&fs=1&to=thedailyassist01@gmail.com&su=Completed%20Indemnity%20Form&body=Hi%2C%20I%20have%20attached%20my%20signed%20indemnity%20form."
                target="_blank"
                rel="noopener noreferrer"
              >
                Email us your completed form
              </a>
              <a
                className="ts-outline"
                href="https://wa.me/260967387192"
                target="_blank"
                rel="noopener noreferrer"
              >
                Send on WhatsApp
              </a>
            </p>
            <p className="ts-email-fallback">
              Or email your signed form to thedailyassist01@gmail.com
            </p>
          </div>
        </div>
      </section>

      <div className="ts-cta-wave" aria-hidden="true">
        <svg viewBox="0 0 1440 24" preserveAspectRatio="none">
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
      <section className="personalised-cta ts-cta">
        <div className="personalised-cta-content">
          <div className="personalised-cta-copy">
            <p className="personalised-cta-eyebrow">PEACE OF MIND, EVERY DAY</p>
            <h2>Questions about safety?</h2>
            <p>Chat to us, we are happy to explain.</p>
          </div>
          <a
            className="personalised-cta-link"
            href="https://wa.me/260967387192"
            target="_blank"
            rel="noopener noreferrer"
          >
            Chat on WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}
