import { useParams, Link } from "react-router-dom";
import { getProductsByCategory, categories } from "../data/products";
import ProductCard from "../components/ProductCard";
import NotFound from "./NotFound";
import "./CategoryPage.css";

export default function CategoryPage() {
  const { slug } = useParams();
  const cat = categories.find(c => c.slug === slug);
  if (!cat) return <NotFound />;
  const products = getProductsByCategory(slug);

  return (
    <div className="cat-page">
      <div className="cat-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <Link to="/shop">Shop</Link> / <span>{cat.name}</span>
          </div>
          <span className="cat-hero-icon">{cat.icon}</span>
          <h1 className="cat-hero-title">{cat.name}</h1>
          <p className="cat-hero-desc">{cat.desc}</p>
        </div>
      </div>

      <div className="container" style={{ padding: "40px 24px 60px" }}>
        {products.length === 0 ? (
          <div style={{ textAlign:"center", padding:"60px 0", color:"var(--muted)" }}>
            <p style={{ fontSize:18, marginBottom:16 }}>No products in this category yet.</p>
            <Link to="/shop" className="btn btn-primary btn-sm">Browse All Products</Link>
          </div>
        ) : (
          <>
            <p style={{ color:"var(--muted)", marginBottom:20 }}>{products.length} products</p>
            <div className="cat-grid">
              {products.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
