import { useState } from "react";
import { Link } from "react-router-dom";
import CONF from "../config";
import { IconPhone, IconMail, IconMapPin, IconWhatsApp } from "../utils/icons";
import "./Contact.css";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | loading | success | error

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch(`${CONF.apiUrl}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("success");
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="contact-page">
      <section className="contact-hero">
        <div className="container">
          <div className="breadcrumb"><Link to="/">Home</Link> / <span>Contact</span></div>
          <h1 className="contact-hero-title">Contact Us</h1>
          <p className="contact-hero-sub">We're here to help. Reach out via WhatsApp, phone, or email.</p>
        </div>
      </section>

      <div className="container contact-body">
        {/* Info */}
        <div className="contact-info">
          <a href={`https://wa.me/${CONF.waNum}`} target="_blank" rel="noreferrer" className="contact-wa-block">
            <IconWhatsApp />
            <div>
              <strong>WhatsApp (Fastest)</strong>
              <span>Chat with us instantly</span>
            </div>
          </a>

          <div className="contact-info-items">
            <a href={`tel:${CONF.phone}`} className="contact-info-item">
              <IconPhone />
              <div><strong>Phone</strong><span>{CONF.phone}</span></div>
            </a>
            <a href={`mailto:${CONF.email}`} className="contact-info-item">
              <IconMail />
              <div><strong>Email</strong><span>{CONF.email}</span></div>
            </a>
            <div className="contact-info-item">
              <IconMapPin />
              <div><strong>Address</strong><span>{CONF.address}</span></div>
            </div>
          </div>

          <div className="contact-hours">
            <strong>Business Hours</strong>
            <p>Mon – Sat: 9:00 AM – 8:00 PM</p>
            <p>Sunday: 10:00 AM – 5:00 PM</p>
          </div>
        </div>

        {/* Form */}
        <div className="contact-form-wrap">
          <h2 className="contact-form-title">Send a Message</h2>

          {status === "success" ? (
            <div className="contact-success">
              <span className="contact-success-icon">✓</span>
              <strong>Message sent!</strong>
              <p>We'll get back to you as soon as possible.</p>
              <button className="btn btn-outline btn-sm" onClick={() => setStatus("idle")}>
                Send another message
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input
                    type="text" required value={form.name}
                    onChange={e => set("name", e.target.value)}
                    placeholder="Your name"
                  />
                </div>
                <div className="form-group">
                  <label>Phone *</label>
                  <input
                    type="tel" required value={form.phone}
                    onChange={e => set("phone", e.target.value)}
                    placeholder="03001234567"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Email</label>
                <input
                  type="email" value={form.email}
                  onChange={e => set("email", e.target.value)}
                  placeholder="your@email.com"
                />
              </div>

              <div className="form-group">
                <label>Message *</label>
                <textarea
                  required rows={5} value={form.message}
                  onChange={e => set("message", e.target.value)}
                  placeholder="How can we help you?"
                />
              </div>

              {status === "error" && (
                <p className="form-error">Something went wrong. Please try WhatsApp instead.</p>
              )}

              <button
                type="submit"
                className="btn btn-primary"
                disabled={status === "loading"}
                style={{ width: "100%", justifyContent: "center" }}
              >
                {status === "loading" ? "Sending…" : "Send Message"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
