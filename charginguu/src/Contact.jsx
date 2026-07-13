import { useState } from "react";
import './Contact.css'

const contactPoints = [
  {
    icon: "ti-mail",
    label: "Email us",
    value: "support@charginguu.com",
    href: "mailto:support@charginguu.com",
  },
  {
    icon: "ti-phone",
    label: "Call us",
    value: "+91 98765 43210",
    href: "tel:+919876543210",
  },
  {
    icon: "ti-map-pin",
    label: "Visit us",
    value: "HITEC City, Hyderabad",
    href: "https://maps.google.com/?q=HITEC+City+Hyderabad",
  },
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    // Replace this with your real submit call (API / email service)
    console.log("Contact form submitted:", form);
    setSubmitted(true);
  }

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <p className="contact-eyebrow">CONTACT</p>
        <h1>We're here whenever you run low</h1>
        <p className="contact-subtext">
          Questions about a booking, a station, or your account? Send us a
          message and the team will get back to you within one business day.
        </p>
        <div className="charge-divider">
          <span className="charge-fill" />
        </div>
      </section>

      <section className="contact-points">
        {contactPoints.map((point) => (
          <a key={point.label} href={point.href} className="contact-card">
            <span className="contact-icon-badge">
              <i className={`ti ${point.icon}`} aria-hidden="true"></i>
            </span>
            <p className="contact-card-label">{point.label}</p>
            <p className="contact-card-value">{point.value}</p>
          </a>
        ))}
      </section>

      <section className="contact-form-section">
        <div className="contact-form-card">
          {submitted ? (
            <div className="contact-success">
              <span className="contact-icon-badge">
                <i className="ti ti-check" aria-hidden="true"></i>
              </span>
              <h2>Message sent</h2>
              <p>Thanks for reaching out — we'll reply by email shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <h2>Send a message</h2>

              <label htmlFor="name">Full name</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Your name"
                value={form.name}
                onChange={handleChange}
                required
              />

              <label htmlFor="email">Email address</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@gmail.com"
                value={form.email}
                onChange={handleChange}
                required
              />

              <label htmlFor="subject">Subject</label>
              <input
                id="subject"
                name="subject"
                type="text"
                placeholder="What's this about?"
                value={form.subject}
                onChange={handleChange}
                required
              />

              <label htmlFor="message">Issues!!</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Tell us what issues you are facing..."
                value={form.message}
                onChange={handleChange}
                required
              />

              <button type="submit" className="contact-submit">
                Send message
              </button>
            </form>
          )}
        </div>

        <aside className="contact-hours-card">
          <h2>Support hours</h2>
          <ul>
            <li>
              <span>Mon – Fri</span>
              <span>9:00 AM – 9:00 PM</span>
            </li>
            <li>
              <span>Saturday</span>
              <span>10:00 AM – 6:00 PM</span>
            </li>
            <li>
              <span>Sunday</span>
              <span>Closed</span>
            </li>
          </ul>
          <p className="contact-hours-note">
            Booked a station and something's wrong right now? Email us — urgent
            issues get bumped to the front of the queue.
          </p>
        </aside>
      </section>
    </main>
  );
}
