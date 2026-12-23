import "./ContactHero.css";

type ContactHeroProps = {
  imageSrc?: string;
};

export default function ContactHero({
  imageSrc = "/images/contact-hero.jpg",
}: ContactHeroProps) {
  return (
    <section className="contact-hero">
      <img
        className="contact-hero__photo"
        src={imageSrc}
        alt="Cup of coffee on a sunny table beside flowers and a notebook"
      />
      <div className="contact-hero__shade" />

      <div className="contact-hero__content">
        <svg
          className="contact-hero__sprig"
          viewBox="0 0 60 44"
          aria-hidden="true"
        >
          <path d="M4 40C20 36 34 26 42 8" />
          <path d="M42 8C34 8 32 16 36 20C43 18 45 12 42 8Z" />
          <path d="M31 27C30 18 24 14 20 15C19 22 24 27 31 27Z" />
          <path d="M32 26C38 20 48 20 54 24C48 30 38 31 32 26Z" />
        </svg>

        <h1>Contact Us</h1>
        <p className="contact-hero__tagline">
          Let’s stay{" "}
          <span className="contact-hero__word">
            connected.
            <svg
              viewBox="0 0 260 14"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path d="M3 11C70 3 180 1 257 8" />
            </svg>
          </span>
        </p>
        <p className="contact-hero__text">
          Need an extra pair of hands? Whether you&apos;re looking for help with
          household tasks, family transport, appointments or everyday errands,
          we&apos;d love to hear from you. Get in touch and let&apos;s discuss how
          The Daily Assist can make your day a little easier.
        </p>

      </div>

      <svg
        className="contact-hero__wave"
        viewBox="0 0 1408 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 45C90 25 180 10 300 12C500 16 700 90 930 90C1120 90 1260 68 1408 40V100H0Z" />
      </svg>
    </section>
  );
}
