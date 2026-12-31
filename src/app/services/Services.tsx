"use client";

import { useState } from "react";
import "./Services.css";

const services = [
  {
    tag: "Hosting",
    title: "Hosting Assistance",
    image: "/images/service-hosting.png",
    description: "Practical support to help you prepare, manage and tidy up your home when hosting guests. Choose the level of assistance that suits your gathering.",
    options: [
      { title: "Set & Go", items: ["Preparation and arrangement of the hosting space.", "Table setting and seating arrangements.", "Organising and presenting client-provided food and refreshments.", "General preparation to ensure the space is ready for guests."] },
      { title: "Set, Serve & Support", items: ["Everything included in Set & Go.", "Assistance with serving food and refreshments.", "Helping maintain the hosting area during the gathering.", "Clearing and tidying after guests.", "Post-event clean-up."] },
    ],
    note: "The client supplies the food and drinks. Purchasing and collection are not automatically included and must be arranged separately.",
  },
  {
    tag: "Home",
    title: "The Bachelors Package",
    image: "/images/service-household.png",
    description: "Practical household assistance for individuals and households who want to enjoy a clean, organised and well-managed home without having to handle every chore themselves.",
    inclusions: ["General household cleaning.", "Grocery shopping and collection.", "Fridge and pantry restocking.", "Laundry and washing.", "Ironing and clothing organisation.", "Dry-cleaning drop-offs and collections.", "Shopping for household essentials.", "Agreed household errands."],
  },
  {
    tag: "Family",
    title: "School Run Assistance",
    image: "/images/service-school-run.png",
    description: "Dependable transport assistance to help families manage their children's daily school journeys and busy schedules.",
    inclusions: ["Morning school drop-offs.", "Afternoon school pick-ups.", "Pre-arranged school transportation.", "Agreed transport to and from children’s school-related activities."],
  },
  {
    tag: "Transport",
    title: "Work & Airport Transportation",
    image: "/images/service-airport.webp",
    description: "Convenient and dependable transportation for everyday work commitments and planned airport journeys.",
    inclusions: ["Daily work commutes.", "Morning workplace drop-offs.", "Afternoon and evening collections.", "Airport drop-offs.", "Airport pick-ups.", "Pre-arranged transportation for agreed journeys."],
  },
  {
    tag: "Family",
    title: "Children's Special Transport Assistance",
    image: "/images/service-childrens-special-transport.png",
    description: "Thoughtful, pre-arranged transportation assistance for children who may require additional consideration, support or special transport arrangements.",
    inclusions: ["Transport to hospital appointments.", "Transport to clinic appointments.", "Pre-arranged journeys for children with additional support needs.", "Transportation for children with medical conditions, subject to suitable arrangements.", "Agreed transport assistance based on the child's individual requirements."],
  },
  {
    tag: "Family",
    title: "Elderly & Family Support",
    image: "/images/service-family-support.png",
    description: "Practical and considerate assistance for families who need an extra pair of hands when supporting elderly parents and loved ones with everyday responsibilities.",
    inclusions: ["Transport to hospital appointments.", "Transport to clinic appointments.", "Accompaniment to agreed appointments.", "Prescription collections with appropriate authorisation.", "Assistance with appointment-related errands.", "Practical support for elderly parents whose children or family members live elsewhere.", "Agreed family outings and everyday transport assistance."],
  },
  {
    tag: "Personal",
    title: "Personal Assistance",
    image: "/images/service-personal-assistance.png",
    description: "Flexible everyday assistance for individuals who need help managing personal errands, shopping and small but important responsibilities.",
    inclusions: ["Grocery shopping.", "Personal shopping.", "Dry-cleaning collections and drop-offs.", "Shopping for household and personal essentials.", "Collection and delivery of agreed items.", "Prescription collections with appropriate authorisation.", "Other agreed everyday errands."],
  },
] as const;

export default function Services({
  bookHref = "/contact#enquiry",
}: {
  bookHref?: string;
}) {
  const [flippedCards, setFlippedCards] = useState<number[]>([]);

  return (
    <div className="sv">
      <section className="sv-hero">
        <img
          className="sv-photo"
          src="/images/services-hero.jpg"
          alt="A woman helping two children into a car for the school run"
        />
        <div className="sv-copy">
          <h1>Our <em>Services</em></h1>
          <svg className="sv-slash" viewBox="0 0 420 22" aria-hidden="true">
            <path d="M4 18C120 6 280 2 416 12" />
          </svg>
          <p className="sv-tag">Everyday Help, Where You Need It.</p>
          <p>
            Practical assistance for school runs, work and airport transport,
            household tasks, personal errands, family support and hosting.
            Explore our services and find the support that makes your daily
            responsibilities easier.
          </p>
          <div className="sv-actions">
            <a className="sv-btn" href={bookHref}>Book Your Package</a>
            <a
              href="https://wa.me/260967387192"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
        <svg className="sv-wave" viewBox="0 0 2048 250" preserveAspectRatio="none" aria-hidden="true">
          <path fill="#e8e1d0" d="M0 195C150 140 380 112 650 112C950 112 1150 145 1450 135C1700 125 1900 70 2048 10V250H0Z" />
          <path fill="#f3f0e8" d="M0 250C150 170 400 135 700 135C1000 135 1200 165 1500 158C1750 150 1920 100 2048 60V250H0Z" />
        </svg>
      </section>

      <section className="tda-services" aria-label="Our services">
        <div className="tda-grid">
          {services.map((service, i) => (
            <article className={`tda-card flip${flippedCards.includes(i) ? " is-flipped" : ""}`} key={service.title}>
              <div className="tda-inner">
                <div className="tda-face" aria-hidden={flippedCards.includes(i)} inert={flippedCards.includes(i)}>
                  <img src={service.image} alt="" loading="lazy" />
                  <span>0{i + 1} · {service.tag}</span>
                  <h3>{service.title}</h3>
                  <p className="tda-front-description">{service.description}</p>
                  <button
                    type="button"
                    className="tda-learn-more"
                    onClick={() => {
                      setFlippedCards((cards) => [...cards, i]);
                    }}
                  >
                    Learn more
                  </button>
                </div>
                <div className="tda-face tda-back" aria-hidden={!flippedCards.includes(i)} inert={!flippedCards.includes(i)}>
                  <h3>{service.title}</h3>
                  {"options" in service ? (
                    <div className="tda-service-options">
                      {service.options.map((option) => (
                        <div key={option.title}>
                          <h4>{option.title}</h4>
                          <ul>{option.items.map((item) => <li key={item}>{item}</li>)}</ul>
                        </div>
                      ))}
                      {service.note && <p className="tda-visitor-note">{service.note}</p>}
                    </div>
                  ) : (
                    <ul className="tda-inclusions">
                      {service.inclusions.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  )}
                  <a href={bookHref}>Book this service</a>
                  <button type="button" onClick={() => setFlippedCards((cards) => cards.filter((card) => card !== i))}>
                    Back
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="sv-additional">
        <h2>Need Something Beyond Our Listed Services?</h2>
        <p>
          Not every request fits neatly into one of our listed services. If you
          need assistance with something different, we’d be happy to hear from you.
        </p>
        <p>
          Additional assistance may be arranged depending on your requirements,
          availability and prior agreement.
        </p>
        <a href={bookHref}>Make an Enquiry</a>
      </section>

      <section className="tda-cta">
        <svg className="tda-cta__wave" viewBox="0 0 1200 80" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 0H1200V20C950 110 700 20 450 45C250 65 100 45 0 25Z" />
        </svg>

        <svg className="tda-cta__leaf tda-cta__leaf--left" viewBox="0 0 160 200" aria-hidden="true">
          <path d="M140 200C100 150 70 100 50 20M50 20C25 45 30 70 60 75C75 50 70 35 50 20M78 105C40 85 15 95 8 115C35 135 60 130 78 105M108 155C75 145 50 160 45 180C75 192 95 182 108 155M75 95C105 90 125 70 125 45C95 50 80 68 75 95" />
        </svg>
        <svg className="tda-cta__leaf tda-cta__leaf--right" viewBox="0 0 160 200" aria-hidden="true">
          <path d="M140 200C100 150 70 100 50 20M50 20C25 45 30 70 60 75C75 50 70 35 50 20M78 105C40 85 15 95 8 115C35 135 60 130 78 105M108 155C75 145 50 160 45 180C75 192 95 182 108 155M75 95C105 90 125 70 125 45C95 50 80 68 75 95" />
        </svg>

        <div className="tda-cta__content">
          <p className="tda-cta__label">Can’t see what you need?</p>
          <h2>Every family is <em>different.</em></h2>
          <p className="tda-cta__text">
            Tell us what you need, we’ll tailor support around your routine.
          </p>
          <a
            className="tda-cta__button"
            href="https://wa.me/260967387192"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M3 21l1.7-5A9 9 0 1 1 8 19.3L3 21Z" />
              <path d="M9 8c-1 3 4 8 7 7l.5-1.5-2.5-1-1 1c-1.5-.5-2.5-1.5-3-3l1-1-1-2Z" />
            </svg>
            Chat on WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}
