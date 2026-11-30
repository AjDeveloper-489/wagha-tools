import { Link } from "react-router-dom";
import CONF from "../config";
import { IconWhatsApp, IconShield, IconTruck, IconAward } from "../utils/icons";
import "./About.css";

export default function About() {
  return (
    <div className="about-page">
      {/* Hero */}
      <section className="about-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <span>About Us</span>
          </div>
          <h1 className="about-hero-title">About {CONF.storeName}</h1>
          <p className="about-hero-sub">
            Pakistan's trusted source for professional tools — WADFOW and INCO authorized dealer.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="section">
        <div className="container">
          <div className="about-story">
            <div>
              <p className="section-label">Our Story</p>
              <h2 className="section-title">Built for Pakistan's Professionals</h2>
              <p className="about-text">
                Wagha Tools was founded with a single mission: bring professional-grade tools
                to craftsmen, contractors, and DIY enthusiasts across Pakistan at fair prices.
              </p>
              <p className="about-text">
                As an authorized dealer of <strong>WADFOW</strong> power tools and <strong>INCO</strong> hand
                tools, we guarantee every product is 100% genuine, backed by manufacturer warranty,
                and delivered fast to your doorstep.
              </p>
              <p className="about-text">
                From power drills to wrenches, we stock the tools that professionals rely on every day.
                Our team is always available on WhatsApp to help you pick the right tool for the job.
              </p>
            </div>
            <div className="about-stats">
              <div className="about-stat"><span className="about-stat-num">500+</span><span>Products</span></div>
              <div className="about-stat"><span className="about-stat-num">2</span><span>Premium Brands</span></div>
              <div className="about-stat"><span className="about-stat-num">PK</span><span>Nationwide Delivery</span></div>
              <div className="about-stat"><span className="about-stat-num">24/7</span><span>WhatsApp Support</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section about-why-section">
        <div className="container">
          <div className="section-head">
            <p className="section-label">Why Us</p>
            <h2 className="section-title">Why Choose Wagha Tools?</h2>
          </div>
          <div className="about-why-grid">
            <div className="about-why-card">
              <span className="about-why-icon"><IconShield /></span>
              <strong>100% Genuine Products</strong>
              <p>We are authorized dealers — every product is original and comes with manufacturer warranty.</p>
            </div>
            <div className="about-why-card">
              <span className="about-why-icon"><IconTruck /></span>
              <strong>Fast Nationwide Delivery</strong>
              <p>We ship to all cities across Pakistan through reliable couriers. Free delivery on orders over PKR 5,000.</p>
            </div>
            <div className="about-why-card">
              <span className="about-why-icon"><IconWhatsApp /></span>
              <strong>WhatsApp Support</strong>
              <p>Get instant help from our team on WhatsApp. We're here to help you choose the right tools.</p>
            </div>
            <div className="about-why-card">
              <span className="about-why-icon"><IconAward /></span>
              <strong>Expert Advice</strong>
              <p>Not sure which tool to buy? Our team has hands-on experience and will guide you to the best choice.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Brands */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="section-label">Our Brands</p>
            <h2 className="section-title">Authorized Dealer</h2>
          </div>
          <div className="about-brands">
            <Link to="/brand/wadfow" className="about-brand-card">
              <span style={{ fontSize: "2.5rem" }}>⚡</span>
              <strong>WADFOW</strong>
              <p>Professional power tools engineered for performance. Drills, grinders, saws and more.</p>
              <span className="btn btn-outline btn-sm">Shop WADFOW →</span>
            </Link>
            <Link to="/brand/inco" className="about-brand-card">
              <span style={{ fontSize: "2.5rem" }}>🔧</span>
              <strong>INCO</strong>
              <p>Industrial-grade hand tools built for precision and durability. Wrenches, pliers and more.</p>
              <span className="btn btn-outline btn-sm">Shop INCO →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <div className="container">
          <h2>Ready to find your tools?</h2>
          <p>Browse our full range or chat with us on WhatsApp for personalized help.</p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", marginTop: 24 }}>
            <Link to="/shop" className="btn btn-primary btn-xl">Shop Now</Link>
            <a
              href={`https://wa.me/${CONF.waNum}`}
              target="_blank" rel="noreferrer"
              className="btn btn-dark btn-xl"
            >
              <IconWhatsApp /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
