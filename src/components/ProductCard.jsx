import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { IconStar } from "../utils/icons";
import "./ProductCard.css";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`} className="product-card-img-wrap">
        <img src={product.image} alt={product.name} className="product-card-img" loading="lazy" />
        <div className="product-card-badges">
          {product.isNew      && <span className="badge badge-green">New</span>}
          {discount           && <span className="badge badge-red">-{discount}%</span>}
          {!product.inStock   && <span className="badge badge-gray">Out of stock</span>}
        </div>
      </Link>

      <div className="product-card-body">
        <span className="product-card-brand">{product.brand}</span>
        <Link to={`/product/${product.id}`} className="product-card-name">{product.name}</Link>

        {product.rating && (
          <div className="product-card-rating">
            {[1,2,3,4,5].map(n => (
              <IconStar key={n} filled={n <= Math.round(product.rating)} />
            ))}
            <span>({product.reviews})</span>
          </div>
        )}

        <div className="product-card-price">
          <span className="product-card-current">PKR {product.price.toLocaleString()}</span>
          {product.originalPrice && (
            <span className="product-card-original">PKR {product.originalPrice.toLocaleString()}</span>
          )}
        </div>

        <button
          className="btn btn-primary btn-sm product-card-btn"
          onClick={() => addToCart(product)}
          disabled={!product.inStock}
        >
          {product.inStock ? "Add to Cart" : "Out of Stock"}
        </button>
      </div>
    </div>
  );
}
