import { useState } from "react";
import { useNavigate } from "react-router-dom";
import CONF from "../config";
import "./AdminLogin.css";

export function getAdminToken() {
  return sessionStorage.getItem("wagha_admin_token") || "";
}

export function adminLogout() {
  sessionStorage.removeItem("wagha_admin_token");
}

export default function AdminLogin() {
  const navigate = useNavigate();
  const [token,   setToken]   = useState("");
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(""); setLoading(true);
    try {
      const res = await fetch(`${CONF.apiUrl}/api/orders?limit=1`, {
        headers: { "x-admin-token": token }
      });
      if (!res.ok) throw new Error("Invalid token");
      sessionStorage.setItem("wagha_admin_token", token);
      navigate("/admin/orders");
    } catch {
      setError("Invalid admin token. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <div className="admin-login-logo">🔧</div>
        <h1 className="admin-login-title">Wagha Tools</h1>
        <p className="admin-login-sub">Admin Panel</p>

        <form className="admin-login-form" onSubmit={handleLogin}>
          <div className="admin-form-group">
            <label>Admin Token</label>
            <input
              type="password" required
              value={token} onChange={e => setToken(e.target.value)}
              placeholder="Enter your admin token"
              autoComplete="current-password"
            />
          </div>

          {error && <p className="admin-login-error">{error}</p>}

          <button type="submit" className="admin-login-btn" disabled={loading}>
            {loading ? "Verifying…" : "Sign In →"}
          </button>
        </form>

        <p className="admin-login-hint">
          Token is set in your server <code>.env</code> as <code>ADMIN_TOKEN</code>
        </p>
      </div>
    </div>
  );
}
