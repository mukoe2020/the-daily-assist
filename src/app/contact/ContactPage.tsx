"use client";

import { useState, type FormEvent } from "react";
import "./ContactPage.css";

const paths = {
  calendar:
    "M7 3v3M17 3v3M4 9h16M5 5h14a1 1 0 0 1 1 1v14H4V6a1 1 0 0 1 1-1Z",
  chat:
    "M4 4h16v13H9l-5 4ZM8 9h8M8 13h5",
  heart:
    "M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z",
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

const supportItems = [
  {
    icon: "calendar",
    title: "Booking Enquiries",
    text: "Discuss your requirements and preferred date.",
  },
  {
    icon: "chat",
    title: "Questions",
    text: "Ask us about our services.",
  },
  {
    icon: "heart",
    title: "Personal Assistance",
    text: "Let’s understand the support you need.",
  },
] as const;

const nextSteps = [
  ["1", "We receive your enquiry."],
  ["2", "We discuss your requirements."],
  ["3", "We confirm availability and costs."],
  ["4", "Your booking is confirmed once agreed."],
] as const;

export default function ContactPage() {
  const [status, setStatus] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.set("_subject", "Contact enquiry from The Daily Assist");
    setStatus("Sending your enquiry…");

    try {
      const response = await fetch(
        "https://formsubmit.co/ajax/thedailyassist01@gmail.com",
        {
          method: "POST",
          headers: { Accept: "application/json" },
          body: formData,
        },
      );

      const result = await response.json();
      const submissionConfirmed =
        result?.success === true || result?.success === "true";

      if (!response.ok || !submissionConfirmed) {
        throw new Error(
          result?.message || `Form submission failed (${response.status})`,
        );
      }

      form.reset();
      setStatus("Thank you. Your enquiry has been sent successfully.");
    } catch (error) {
      console.error("Contact form submission failed:", error);
      setStatus(
        "We couldn’t send your enquiry. Please try again or email thedailyassist01@gmail.com.",
      );
    }
  }

  return (
    <div className="contact-page">
      <main className="cp-main">
        <div id="enquiry" className="cp-grid">
          <form
            className="cp-form"
            action="https://formsubmit.co/thedailyassist01@gmail.com"
            method="POST"
            onSubmit={handleSubmit}
          >
            <input
              type="text"
              name="_honey"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              style={{ display: "none" }}
            />

            <h2>We’d love to hear from you.</h2>
            <p className="cp-intro">
              Tell us a little about the assistance you&apos;re looking for, and
              we&apos;ll be happy to discuss how we can help.
            </p>

            <div className="cp-row">
              <div className="cp-field">
                <label htmlFor="contact-name">Full Name *</label>
                <input
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  required
                />
              </div>
              <div className="cp-field">
                <label htmlFor="contact-email">Email Address *</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            <div className="cp-row">
              <div className="cp-field">
                <label htmlFor="contact-phone">Phone Number</label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                />
              </div>
              <div className="cp-field">
                <label htmlFor="contact-date">Preferred Date</label>
                <input id="contact-date" name="preferredDate" type="date" />
              </div>
            </div>

            <div className="cp-field">
              <label htmlFor="contact-service">Service Required *</label>
              <select id="contact-service" name="service" defaultValue="" required>
                <option value="" disabled>
                  Choose a service
                </option>
                <option>Household assistance</option>
                <option>Family transport</option>
                <option>Appointments</option>
                <option>Everyday errands</option>
                <option>Personal assistance</option>
                <option>Other</option>
              </select>
            </div>

            <div className="cp-field">
              <label htmlFor="contact-message">Message / Tell Us What You Need *</label>
              <textarea id="contact-message" name="message" rows={5} required />
            </div>

            <button type="submit">Send Enquiry</button>
            <p className="cp-status" role="status">{status}</p>
          </form>

          <aside className="cp-panel">
            <h2>Let&apos;s make life a little easier.</h2>
            <p>
              Not sure which service you need? That&apos;s okay! Tell us a little
              about what you&apos;re looking for, and we&apos;ll help you explore
              the right support.
            </p>
            <ul>
              {supportItems.map(({ icon, title, text }) => (
                <li key={title}>
                  <Icon name={icon} />
                  <div>
                    <strong>{title}</strong>
                    <small>{text}</small>
                  </div>
                </li>
              ))}
            </ul>
          </aside>
        </div>

        <section className="cp-next" aria-labelledby="cp-next-title">
          <h2 id="cp-next-title">What happens next?</h2>
          <ol>
            {nextSteps.map(([number, text]) => (
              <li key={number}>
                <span aria-hidden="true">{number}</span>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </section>
      </main>
    </div>
  );
}
