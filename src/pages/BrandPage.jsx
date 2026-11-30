import { useParams, Link } from "react-router-dom";
import { getProductsByBrand } from "../data/products";
import ProductCard from "../components/ProductCard";
import NotFound from "./NotFound";
import "./BrandPage.css";

const BRANDS = {
  wadfow: {
    name: "WADFOW",
    tagline: "Professional Power Tools",
    desc: "WADFOW delivers industrial-grade power tools trusted by professionals across Pakistan. Precision-engineered for performance and durability.",
    icon: "⚡",
    color: "#e63946",
  },
  inco: {
    name: "INCO",
    tagline: "Industrial Hand Tools",
    desc: "INCO hand tools are built for reliability and accuracy. From wrenches to pliers, crafted for professionals who demand the best.",
    icon: "🔧",
    color: "#2b6cb0",
  },
};

export default function BrandPage() {
  const { slug } = useParams();
  const brand = BRANDS[slug?.toLowerCase()];
  if (!brand) return <NotFound />;

  const products = getProductsByBrand(brand.name);

  return (
    <div className="brand-page">
      <div className="brand-hero" style={{ "--brand-color": brand.color }}>
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <Link to="/shop">Shop</Link> / <span>{brand.name}</span>
          </div>
          <span className="brand-hero-icon">{brand.icon}</span>
          <h1 className="brand-hero-name">{brand.name}</h1>
          <p className="brand-hero-tagline">{brand.tagline}</p>
          <p className="brand-hero-desc">{brand.desc}</p>
        </div>
      </div>

      <div className="container" style={{ padding: "40px 24px 60px" }}>
        {products.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 0", color: "var(--muted)" }}>
            <p style={{ fontSize: 18, marginBottom: 16 }}>No products available for this brand yet.</p>
            <Link to="/shop" className="btn btn-primary btn-sm">Browse All Products</Link>
          </div>
        ) : (
          <>
            <p style={{ color: "var(--muted)", marginBottom: 20 }}>{products.length} products</p>
            <div className="brand-grid">
              {products.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
