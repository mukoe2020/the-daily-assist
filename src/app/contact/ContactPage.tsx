"use client";

import { useState, type FormEvent } from "react";
import "./ContactPage.css";

const paths = {
  phone:
    "M5 3h4l2 5-2.500 1.500a11 11 0 0 0 6 6L16 13l5 2v4c0 1-1 2-2 2C10 21 3 14 3 5c0-1 1-2 2-2Z",
  chat:
    "M3 21l1.500-5A9 9 0 1 1 8 19.500ZM9 8c-1 3 4 8 7 7l.500-2-2.500-1-1 1c-1.500-.500-2.500-1.500-3-3l1-1-1-2Z",
  mail: "M3 6h18v12H3ZM3 7l9 7 9-7",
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

const nextSteps = [
  ["1", "Tell us what you need", "Share a few details using the form or contact us directly."],
  ["2", "We’ll get back to you", "We’ll follow up to learn more and answer your questions."],
  ["3", "Talk through your options", "Together, we’ll discuss the practical help that fits."],
  ["4", "Agree the next steps", "If it feels right, we’ll decide how to get started."],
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
        <div id="enquiry" className="cp-grid">
          <form className="cp-form" onSubmit={handleSubmit}>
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
              <div className="cp-field">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  name="name"
                  placeholder="Your name"
                  autoComplete="name"
                  required
                />
              </div>
              <div className="cp-field">
                <label htmlFor="contact-email">Your Email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                />
              </div>
            </div>
            <div className="cp-field">
              <label htmlFor="contact-phone">Phone Number (optional)</label>
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                placeholder="Your phone number"
                autoComplete="tel"
              />
            </div>
            <div className="cp-field">
              <label htmlFor="contact-message">Your Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                placeholder="How can we help you and your family?"
                required
              />
            </div>
            <button type="submit">Send Message</button>
            <p className="cp-status" role="status">{status}</p>
          </form>

          <aside className="cp-panel">
            <h2>Get in Touch</h2>
            <p>
              Reach out in the way that works best for you. Our friendly team
              is ready to listen and support you and your family.
            </p>
            <ul>
              {contacts.map(({ icon, label, value, note, href }) => (
                <li key={label}>
                  <Icon name={icon} />
                  <div>
                    <strong>{label}</strong>
                    <a href={href}>{value}</a>
                    <small>{note}</small>
                  </div>
                </li>
              ))}
            </ul>
          </aside>
        </div>

        <section className="cp-next" aria-labelledby="cp-next-title">
          <h2 id="cp-next-title">What happens next?</h2>
          <ol>
            {nextSteps.map(([number, title, text]) => (
              <li key={number}>
                <span aria-hidden="true">{number}</span>
                <strong>{title}</strong>
                {text}
              </li>
            ))}
          </ol>
        </section>
      </main>
    </div>
  );
}
