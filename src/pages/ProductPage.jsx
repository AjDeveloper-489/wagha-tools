import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { getProductById, getRelatedProducts } from "../data/products";
import { useCart } from "../context/CartContext";
import ProductCard from "../components/ProductCard";
import { IconStar, IconWhatsApp, IconTruck, IconShield } from "../utils/icons";
import CONF from "../config";
import NotFound from "./NotFound";
import "./ProductPage.css";

export default function ProductPage() {
  const { id } = useParams();
  const product = getProductById(id);
  const { addToCart, setIsOpen } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) return <NotFound />;

  const related = getRelatedProducts(product, 4);
  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleBuyNow = () => {
    for (let i = 0; i < qty; i++) addToCart(product);
    setIsOpen(true);
  };

  return (
    <div className="pp-page">
      <div className="container">
        {/* Breadcrumb */}
        <div className="breadcrumb" style={{ marginBottom: 24 }}>
          <Link to="/">Home</Link> / <Link to="/shop">Shop</Link> /{" "}
          <Link to={`/brand/${product.brand.toLowerCase()}`}>{product.brand}</Link> /{" "}
          <span>{product.name}</span>
        </div>

        <div className="pp-main">
          {/* Image */}
          <div className="pp-img-wrap">
            <img src={product.image} alt={product.name} className="pp-img" />
            {!product.inStock && (
              <div className="pp-oos-banner">Out of Stock</div>
            )}
            <div className="pp-badges">
              {product.isNew && <span className="badge badge-green">New</span>}
              {discount && <span className="badge badge-red">-{discount}%</span>}
            </div>
          </div>

          {/* Info */}
          <div className="pp-info">
            <span className="pp-brand">{product.brand}</span>
            <h1 className="pp-title">{product.name}</h1>
            {product.sku && <p className="pp-sku">SKU: {product.sku}</p>}

            {product.rating && (
              <div className="pp-rating">
                {[1,2,3,4,5].map(n => (
                  <IconStar key={n} filled={n <= Math.round(product.rating)} />
                ))}
                <span className="pp-rating-count">({product.reviews} reviews)</span>
              </div>
            )}

            <div className="pp-price">
              <span className="pp-price-current">PKR {product.price.toLocaleString()}</span>
              {product.originalPrice && (
                <span className="pp-price-original">PKR {product.originalPrice.toLocaleString()}</span>
              )}
              {discount && <span className="badge badge-red">{discount}% off</span>}
            </div>

            {product.desc && <p className="pp-desc">{product.desc}</p>}

            {/* Features */}
            {product.features && product.features.length > 0 && (
              <ul className="pp-features">
                {product.features.map((f, i) => (
                  <li key={i}>✓ {f}</li>
                ))}
              </ul>
            )}

            {/* Qty */}
            {product.inStock && (
              <div className="pp-qty-row">
                <span className="pp-qty-label">Quantity:</span>
                <div className="pp-qty">
                  <button onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
                  <span>{qty}</span>
                  <button onClick={() => setQty(q => q + 1)}>+</button>
                </div>
              </div>
            )}

            <div className="pp-actions">
              <button
                className="btn btn-primary pp-btn"
                onClick={handleAdd}
                disabled={!product.inStock}
              >
                {added ? "✓ Added!" : product.inStock ? "Add to Cart" : "Out of Stock"}
              </button>
              {product.inStock && (
                <button className="btn btn-dark pp-btn" onClick={handleBuyNow}>
                  Buy Now →
                </button>
              )}
            </div>

            {/* WhatsApp */}
            <a
              href={`https://wa.me/${CONF.waNum}?text=Hi,%20I%20want%20to%20order:%20${encodeURIComponent(product.name)}%20(PKR%20${product.price.toLocaleString()})`}
              target="_blank" rel="noreferrer"
              className="pp-wa-btn"
            >
              <IconWhatsApp /> Order via WhatsApp
            </a>

            {/* Badges */}
            <div className="pp-trust">
              <div className="pp-trust-item"><IconTruck /><span>Fast delivery across Pakistan</span></div>
              <div className="pp-trust-item"><IconShield /><span>Genuine product guaranteed</span></div>
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="pp-related">
            <h2 className="pp-related-title">Related Products</h2>
            <div className="pp-related-grid">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
