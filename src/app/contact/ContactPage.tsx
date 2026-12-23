"use client";

import { useState, type FormEvent } from "react";
import "./ContactPage.css";

const paths = {
  phone:
    "M5 3h4l2 5-2.500 1.500a11 11 0 0 0 6 6L16 13l5 2v4c0 1-1 2-2 2C10 21 3 14 3 5c0-1 1-2 2-2Z",
  chat:
    "M3 21l1.500-5A9 9 0 1 1 8 19.500ZM9 8c-1 3 4 8 7 7l.500-2-2.500-1-1 1c-1.500-.500-2.500-1.500-3-3l1-1-1-2Z",
  mail: "M3 6h18v12H3ZM3 7l9 7 9-7",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7v5l3 2",
};

type IconName = keyof typeof paths;

function Icon({ name }: { name: IconName }) {
  return (
    <span className="cp-icon">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d={paths[name]} />
      </svg>
    </span>
  );
}

function Glyph({ d }: { d: string }) {
  return (
    <svg className="cp-glyph" viewBox="0 0 24 24" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

const contacts = [
  {
    icon: "phone",
    label: "Call Us",
    value: "+260 958 187 073",
    note: "Call us to discuss how we can help.",
    href: "tel:+260958187073",
  },
  {
    icon: "chat",
    label: "WhatsApp",
    value: "+260 967 387 192",
    note: "Message us directly on WhatsApp.",
    href: "https://wa.me/260967387192",
  },
  {
    icon: "mail",
    label: "Email Us",
    value: "thedailyassist01@gmail.com",
    note: "Send us your questions by email.",
    href: "mailto:thedailyassist01@gmail.com",
  },
] as const;

const cards = [
  [
    "clock",
    "Fast Reply",
    "We aim to respond within one business day, often much sooner.",
  ],
  [
    "chat",
    "WhatsApp First",
    "Prefer to chat? Message us on WhatsApp for quick, easy support.",
  ],
] as const;

export default function ContactPage() {
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "");
    const email = String(formData.get("email") ?? "");
    const phone = String(formData.get("phone") ?? "");
    const message = String(formData.get("message") ?? "");
    const subject = `Contact enquiry from ${name}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : "",
      "",
      message,
    ].join("\n");

    window.location.href = `mailto:thedailyassist01@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus(
      "Your email app should open with your message. If it doesn’t, email thedailyassist01@gmail.com.",
    );
  }

  return (
    <div className="contact-page">
      <main className="cp-main">
        <div className="cp-grid">
          <section>
            <p className="cp-kicker">— WE’RE HERE TO HELP</p>
            <h2>Get in Touch</h2>
            <p>
              Reach out in the way that works best for you. Our friendly team
              is ready to listen and support you and your family.
            </p>

            <ul className="cp-list">
              {contacts.map(({ icon, label, value, note, href }) => (
                <li key={label}>
                  <Icon name={icon} />
                  <div>
                    <span className="cp-label">{label}</span>
                    <a href={href}>{value}</a>
                    <small>{note}</small>
                  </div>
                </li>
              ))}
            </ul>

            <blockquote className="cp-quote">
              Care you can count on,
              <br />
              support you can trust. ♡
            </blockquote>
          </section>

          <form
            id="contact-form"
            className="cp-form"
            onSubmit={handleSubmit}
          >
            <h2>Send Us a Message</h2>
            <svg
              className="cp-curve"
              viewBox="0 0 144 12"
              aria-hidden="true"
            >
              <path d="M2 10C40 3 95 1 142 7" />
            </svg>
            <p>Fill out the form and we’ll get back to you shortly.</p>
            <div className="cp-row">
              <label>
                Your Name
                <span className="cp-field">
                  <input
                    name="name"
                    placeholder="Your name"
                    autoComplete="name"
                    required
                  />
                  <Glyph d="M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21c0-10 16-10 16 0" />
                </span>
              </label>
              <label>
                Your Email
                <span className="cp-field">
                  <input
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                  />
                  <Glyph d={paths.mail} />
                </span>
              </label>
            </div>
            <label>
              Phone Number (optional)
              <span className="cp-field">
                <input
                  name="phone"
                  type="tel"
                  placeholder="Your phone number"
                  autoComplete="tel"
                />
                <Glyph d={paths.phone} />
              </span>
            </label>
            <label className="cp-message">
              Your Message
              <textarea
                name="message"
                rows={5}
                placeholder="How can we help you and your family?"
                required
              />
            </label>
            <div className="cp-send">
              <small className="cp-privacy">
                <Glyph d="M6 11h12v10H6ZM8 11V8a4 4 0 0 1 8 0v3" />
                <span>
                  Your privacy matters.
                  <br />
                  We never share your information.
                </span>
              </small>
              <button type="submit">
                Send Message
                <Glyph d="M21 3 3 10l8 3 3 8ZM11 13 21 3" />
              </button>
            </div>
            <p role="status">{status}</p>
          </form>
        </div>

        <div className="cp-cards">
          {cards.map(([icon, title, text]) => (
            <article key={title}>
              <Icon name={icon} />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
