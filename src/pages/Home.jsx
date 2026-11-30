import { Link } from "react-router-dom";
import { getFeaturedProducts, categories } from "../data/products";
import ProductCard from "../components/ProductCard";
import CONF from "../config";
import { IconWhatsApp, IconTruck, IconShield, IconAward } from "../utils/icons";
import "./Home.css";

export default function Home() {
  const featured = getFeaturedProducts(8);

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-label">Pakistan's Trusted Tool Store</span>
          <h1 className="hero-title">
            Professional Tools<br />
            <span className="hero-highlight">Built to Last</span>
          </h1>
          <p className="hero-sub">
            Authorized dealer of WADFOW power tools and INCO hand tools.
            Fast delivery across Pakistan.
          </p>
          <div className="hero-actions">
            <Link to="/shop" className="btn btn-primary btn-xl">Shop Now →</Link>
            <a
              href={`https://wa.me/${CONF.waNum}?text=Hi,%20I%20need%20help%20choosing%20tools`}
              target="_blank" rel="noreferrer"
              className="btn btn-dark btn-xl"
            >
              <IconWhatsApp /> WhatsApp Us
            </a>
          </div>
        </div>
        <div className="hero-badges">
          <div className="hero-badge"><IconTruck /><span>Free delivery over PKR 5,000</span></div>
          <div className="hero-badge"><IconShield /><span>Genuine products guaranteed</span></div>
          <div className="hero-badge"><IconAward /><span>Authorized WADFOW & INCO dealer</span></div>
        </div>
      </section>

      {/* Categories */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="section-label">Browse by Type</p>
            <h2 className="section-title">Shop by Category</h2>
          </div>
          <div className="home-categories">
            {categories.map(cat => (
              <Link key={cat.slug} to={`/category/${cat.slug}`} className="home-cat-card">
                <span className="home-cat-icon">{cat.icon}</span>
                <strong>{cat.name}</strong>
                <span>{cat.desc}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Brands */}
      <section className="home-brands-section">
        <div className="container">
          <div className="home-brands">
            <Link to="/brand/wadfow" className="home-brand-card">
              <span className="home-brand-icon">⚡</span>
              <div>
                <strong>WADFOW</strong>
                <span>Professional Power Tools</span>
              </div>
              <span className="home-brand-arrow">→</span>
            </Link>
            <Link to="/brand/inco" className="home-brand-card">
              <span className="home-brand-icon">🔧</span>
              <div>
                <strong>INCO</strong>
                <span>Industrial Hand Tools</span>
              </div>
              <span className="home-brand-arrow">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section">
        <div className="container">
          <div className="section-head" style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", flexWrap:"wrap", gap:12 }}>
            <div>
              <p className="section-label">Top Picks</p>
              <h2 className="section-title">Featured Products</h2>
            </div>
            <Link to="/shop" className="btn btn-outline btn-sm">View All →</Link>
          </div>
          <div className="home-products-grid">
            {featured.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section className="home-cta">
        <div className="container">
          <div className="home-cta-inner">
            <div>
              <h2 className="home-cta-title">Need help choosing the right tool?</h2>
              <p className="home-cta-sub">Our team is ready to assist you. Chat with us on WhatsApp for instant help.</p>
            </div>
            <a
              href={`https://wa.me/${CONF.waNum}?text=Hi,%20I%20need%20help%20with%20tools`}
              target="_blank" rel="noreferrer"
              className="btn btn-primary btn-xl"
            >
              <IconWhatsApp /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
