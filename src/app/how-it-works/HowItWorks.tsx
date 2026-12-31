import "./HowItWorks.css";

const steps = [
  ["Make an Enquiry", "Reach out via WhatsApp or our contact form. Let us know what you need.", "A phone showing WhatsApp"],
  ["Discuss Your Needs", "We’ll confirm details, discuss any special requirements and recommend the right package.", "Two women talking at a desk"],
  ["Book Your Service", "Once you’re happy, we’ll schedule your service at a time that works for you.", "A calendar with a date circled"],
  ["Relax", "Sit back and enjoy peace of mind knowing we’ve got it covered.", "A woman relaxing with a warm drink"],
] as const;

export default function HowItWorks() {
  return (
    <div className="hw">
      <section className="hw-hero">
        <img src="/images/how-hero.jpg" alt="A notebook checklist beside a pen and a cup of coffee" />
        <div>
          <h1>How It <em>Works</em></h1>
          <svg className="hw-slash" viewBox="0 0 420 22" aria-hidden="true">
            <path d="M4 18C120 6 280 2 416 12" />
          </svg>
          <p className="hw-tag">A simple process for convenience.</p>
          <p>
            Getting the support you need should be simple. Tell us what you need,
            and we&apos;ll take care of the arrangements so you can focus on what
            matters.
          </p>
          <p className="hw-actions">
            <a className="hw-btn" href="/contact#enquiry">Get in Touch</a>
            <a href="/services">Our Services</a>
          </p>
        </div>
        <svg className="hw-wave" viewBox="0 0 1152 110" preserveAspectRatio="none" aria-hidden="true">
          <path fill="#b9bfa6" d="M0 40C80 80 220 85 330 55C440 20 540 0 660 12C800 28 900 80 1010 70C1080 62 1120 40 1152 20V110H0Z" />
          <path fill="#f3f0e8" d="M0 52C80 92 220 98 340 72C460 42 560 25 670 35C800 48 880 100 1000 92C1070 86 1120 60 1152 42V110H0Z" />
        </svg>
      </section>

      <ol className="hw-steps">
        {steps.map(([title, text, alt], i) => (
          <li key={title}>
            <img
              src={
                i === 0
                  ? "/images/how-step-1.png"
                  : i === 1
                    ? "/images/how-step-2.png"
                    : i === 2
                      ? "/images/how-step-3.png"
                      : "/images/step-3.jpg"
              }
              alt={alt}
            />
            <span aria-hidden="true">{i + 1}</span>
            <div><h2>{title}</h2><p>{text}</p></div>
          </li>
        ))}
      </ol>

      <section className="hw-cta">
        <svg viewBox="0 0 1152 90" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 10C90 75 230 80 380 70C560 55 700 80 860 45C980 18 1070 25 1152 40V90H0Z" />
        </svg>
        <div>
          <h2>It’s that <em>simple.</em></h2>
          <p>Let The Daily Assist take care of the details.</p>
          <a className="hw-btn" href="/contact#enquiry">Get in Touch</a>
        </div>
      </section>
    </div>
  );
}
