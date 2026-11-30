import { Link } from "react-router-dom";
import CONF from "../config";
import { IconPhone, IconMail, IconMapPin, IconWhatsApp } from "../utils/icons";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <span className="footer-logo">🔧 {CONF.storeName}</span>
          <p className="footer-tagline">{CONF.tagline}</p>
          <div className="footer-social">
            <a href={`https://wa.me/${CONF.waNum}`} target="_blank" rel="noreferrer" className="footer-social-btn footer-wa">
              <IconWhatsApp /> WhatsApp
            </a>
            {CONF.facebook  && <a href={CONF.facebook}  target="_blank" rel="noreferrer" className="footer-social-btn">Facebook</a>}
            {CONF.instagram && <a href={CONF.instagram} target="_blank" rel="noreferrer" className="footer-social-btn">Instagram</a>}
          </div>
        </div>

        <div className="footer-col">
          <h3>Quick Links</h3>
          <Link to="/shop">Shop All</Link>
          <Link to="/brand/wadfow">WADFOW Tools</Link>
          <Link to="/brand/inco">INCO Tools</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-col">
          <h3>Categories</h3>
          <Link to="/category/power-tools">Power Tools</Link>
          <Link to="/category/hand-tools">Hand Tools</Link>
          <Link to="/category/measuring">Measuring</Link>
          <Link to="/category/safety">Safety Gear</Link>
        </div>

        <div className="footer-col">
          <h3>Customer Service</h3>
          <Link to="/track-order">Track My Order</Link>
          <Link to="/contact">Get Help</Link>
          <Link to="/checkout">Checkout</Link>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <a href={`tel:${CONF.phone}`} className="footer-contact-item">
            <IconPhone /> {CONF.phone}
          </a>
          <a href={`mailto:${CONF.email}`} className="footer-contact-item">
            <IconMail /> {CONF.email}
          </a>
          <span className="footer-contact-item">
            <IconMapPin /> {CONF.address}
          </span>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} {CONF.storeName}. All rights reserved.</p>
        <p>WADFOW & INCO authorized dealer in Pakistan.</p>
      </div>
    </footer>
  );
}
