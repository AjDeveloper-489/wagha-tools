import { useSearchParams, Link } from "react-router-dom";
import { getAllProducts } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function SearchResults() {
  const [params] = useSearchParams();
  const q = params.get("q") || "";
  const lower = q.toLowerCase();

  const results = q
    ? getAllProducts().filter(p =>
        p.name.toLowerCase().includes(lower) ||
        p.brand.toLowerCase().includes(lower) ||
        (p.category || "").toLowerCase().includes(lower)
      )
    : [];

  return (
    <div className="container" style={{ padding: "32px 24px 60px" }}>
      <div className="breadcrumb" style={{ marginBottom: 20 }}>
        <Link to="/">Home</Link> / <span>Search</span>
      </div>

      {q ? (
        <>
          <h1 style={{ fontFamily: "var(--font-head)", fontSize: "1.6rem", fontWeight: 900, marginBottom: 6 }}>
            Search results for "{q}"
          </h1>
          <p style={{ color: "var(--muted)", marginBottom: 28 }}>
            {results.length} product{results.length !== 1 ? "s" : ""} found
          </p>

          {results.length === 0 ? (
            <div style={{ textAlign: "center", padding: "60px 0" }}>
              <p style={{ fontSize: 18, color: "var(--muted)", marginBottom: 20 }}>
                No products found for "<strong>{q}</strong>"
              </p>
              <p style={{ color: "var(--muted)", marginBottom: 24 }}>
                Try a different keyword, or browse all products.
              </p>
              <Link to="/shop" className="btn btn-primary btn-sm">Browse All Products</Link>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 20 }}>
              {results.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </>
      ) : (
        <div style={{ textAlign: "center", padding: "60px 0" }}>
          <p style={{ fontSize: 18, color: "var(--muted)", marginBottom: 20 }}>Enter a search term to find products.</p>
          <Link to="/shop" className="btn btn-primary btn-sm">Browse All Products</Link>
        </div>
      )}
    </div>
  );
}
