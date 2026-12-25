"use client";

import type { MouseEvent } from "react";
import "./ContactHero.css";

type ContactHeroProps = {
  imageSrc?: string;
};

export default function ContactHero({
  imageSrc = "/images/contact-hero.jpg",
}: ContactHeroProps) {
  function scrollToForm(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    document
      .getElementById("enquiry")
      ?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
  }

  return (
    <section className="contact-hero">
      <img
        className="contact-hero__photo"
        src={imageSrc}
        alt="Cup of coffee on a sunny table beside flowers and a notebook"
      />
      <div className="contact-hero__shade" />

      <div className="contact-hero__content">
        <p className="contact-hero__eyebrow">Contact Us</p>
        <h1>
          Let’s talk about
          <br />
          <span className="contact-hero__emphasis">what you need.</span>
          <svg
            className="contact-hero__underline"
            viewBox="0 0 300 12"
            aria-hidden="true"
            preserveAspectRatio="none"
          >
            <path d="M2 8.5C65 4.8 185 2.8 298 5.2C299 5.25 299 6 298 6C180 3.9 65 6.7 2 11C.8 11.2.8 9.1 2 8.5Z" />
          </svg>
        </h1>
        <p className="contact-hero__text">
          Need an extra pair of hands? Whether you&apos;re looking for help with
          household tasks, family transport, appointments or everyday errands,
          we&apos;d love to hear from you. Tell us what you need, and let&apos;s
          discuss how The Daily Assist can make your day a little easier.
        </p>
        <a
          className="contact-hero__btn"
          href="#enquiry"
          onClick={scrollToForm}
        >
          Send an Enquiry
        </a>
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
