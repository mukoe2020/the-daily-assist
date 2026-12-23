import "./AboutHero.css";

type AboutHeroProps = {
  imageSrc?: string;
};

export default function AboutHero({
  imageSrc = "/images/fadzai-hero.jpeg",
}: AboutHeroProps) {
  return (
    <section className="about-hero">
      <div className="about-hero__photo">
        <img src={imageSrc} alt="Fadzai Pamela, founder of The Daily Assist" />
      </div>

      <svg className="about-hero__lines" viewBox="0 0 260 220" aria-hidden="true">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path
            key={i}
            d={`M${20 + i * 14} 0 C${30 + i * 14} ${110 - i * 7} ${150 + i * 8} ${130 - i * 9} 260 ${190 - i * 15}`}
          />
        ))}
      </svg>

      <div className="about-hero__content">
        <h1 className="about-hero__title">
          About <span>Us</span>
        </h1>
        <svg
          className="about-hero__underline"
          viewBox="0 0 400 24"
          aria-hidden="true"
        >
          <path d="M3 19 C110 4 270 2 397 14" />
        </svg>

        <p className="about-hero__tagline">
          A trusted partner for your family.
        </p>
        <p className="about-hero__text">
          We understand that sometimes you just need an extra pair of hands.
          Whether it&apos;s getting the children to school, managing household
          tasks or helping a loved one get to an appointment,{" "}
          <strong>
            The Daily Assist is here to make everyday life easier
          </strong>
          , giving you more time and peace of mind for the things that matter
          most.
        </p>

        <div className="about-hero__actions">
          <a className="about-hero__btn" href="#about-daily-assist">
            Get to Know Us <span aria-hidden="true"></span>
          </a>
          <a className="about-hero__story" href="#our-story">
            Our Story
          </a>
        </div>
      </div>

      <svg
        className="about-hero__wave"
        viewBox="0 0 1408 140"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          className="wave-sage"
          d="M0 35C100 105 230 122 360 122C500 122 570 60 750 60C920 60 960 100 1090 100C1220 100 1320 50 1408 20V140H0Z"
        />
        <path
          className="wave-cream"
          d="M0 35C100 105 230 122 360 122C510 122 590 78 750 78C920 78 970 120 1100 120C1230 120 1320 75 1408 50V140H0Z"
        />
        <path
          className="wave-page"
          d="M0 35C100 105 230 122 360 122C520 122 610 92 750 92C920 92 980 136 1110 136C1240 136 1330 100 1408 82V140H0Z"
        />
      </svg>
    </section>
  );
}
