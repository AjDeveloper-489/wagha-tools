import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div style={{
      minHeight: "60vh", display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      textAlign: "center", padding: "60px 24px"
    }}>
      <div style={{ fontSize: "5rem", marginBottom: 16 }}>🔧</div>
      <h1 style={{ fontFamily: "var(--font-head)", fontSize: "5rem", fontWeight: 900, color: "var(--black)", lineHeight: 1, marginBottom: 8 }}>404</h1>
      <h2 style={{ fontFamily: "var(--font-head)", fontSize: "1.4rem", fontWeight: 800, marginBottom: 12 }}>Page Not Found</h2>
      <p style={{ color: "var(--muted)", marginBottom: 28, maxWidth: 400 }}>
        The page you're looking for doesn't exist or has been moved.
      </p>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
        <Link to="/" className="btn btn-primary btn-sm">Go Home</Link>
        <Link to="/shop" className="btn btn-outline btn-sm">Browse Products</Link>
      </div>
    </div>
  );
}
