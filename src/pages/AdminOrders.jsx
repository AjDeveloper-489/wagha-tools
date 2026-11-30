import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import CONF from "../config";
import { getAdminToken, adminLogout } from "./AdminLogin";
import "./AdminOrders.css";

const STATUSES = ["","PENDING","CONFIRMED","PROCESSING","PACKED","SHIPPED","OUT_FOR_DELIVERY","DELIVERED","CANCELLED","RETURNED","RTO","FAILED_DELIVERY"];
const STATUS_COLORS = {
  PENDING:"gray", CONFIRMED:"blue", PROCESSING:"blue", PACKED:"blue",
  SHIPPED:"gold", OUT_FOR_DELIVERY:"gold",
  DELIVERED:"green", CANCELLED:"red", RETURNED:"red", RTO:"red", FAILED_DELIVERY:"red"
};

export default function AdminOrders() {
  const navigate = useNavigate();
  const token = getAdminToken();

  const [orders,   setOrders]   = useState([]);
  const [stats,    setStats]    = useState({});
  const [total,    setTotal]    = useState(0);
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState("");
  const [search,   setSearch]   = useState("");
  const [status,   setStatus]   = useState("");
  const [page,     setPage]     = useState(1);
  const debounceRef = useRef(null);
  const LIMIT = 20;

  useEffect(() => {
    if (!token) { navigate("/admin"); return; }
    fetchOrders();
    // eslint-disable-next-line
  }, [status, page]);

  const fetchOrders = async (q = search) => {
    setLoading(true); setError("");
    try {
      const params = new URLSearchParams({ page, limit: LIMIT });
      if (q)      params.set("search", q);
      if (status) params.set("status", status);
      const res  = await fetch(`${CONF.apiUrl}/api/orders?${params}`, {
        headers: { "x-admin-token": token }
      });
      if (res.status === 401) { adminLogout(); navigate("/admin"); return; }
      const data = await res.json();
      setOrders(data.orders || []);
      setTotal(data.total || 0);
      setStats(data.stats || {});
    } catch {
      setError("Failed to load orders.");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (val) => {
    setSearch(val); setPage(1);
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => fetchOrders(val), 400);
  };

  const totalPages = Math.ceil(total / LIMIT);

  return (
    <div className="adm-page">
      {/* Header */}
      <div className="adm-header">
        <span className="adm-logo">🔧 Wagha Tools — Admin</span>
        <button className="adm-logout" onClick={() => { adminLogout(); navigate("/admin"); }}>Logout</button>
      </div>

      <div className="adm-body">
        <h1 className="adm-title">Orders</h1>

        {/* Stats */}
        <div className="adm-stats">
          {[
            { label:"Total", value: stats.total || 0, key:"" },
            { label:"Pending", value: stats.pending || 0, key:"PENDING" },
            { label:"Confirmed", value: stats.confirmed || 0, key:"CONFIRMED" },
            { label:"Delivered", value: stats.delivered || 0, key:"DELIVERED" },
          ].map(s => (
            <button
              key={s.label}
              className={`adm-stat-card ${status === s.key ? "adm-stat-card--active" : ""}`}
              onClick={() => { setStatus(s.key); setPage(1); }}
            >
              <span className="adm-stat-num">{s.value}</span>
              <span className="adm-stat-label">{s.label}</span>
            </button>
          ))}
        </div>

        {/* Filters */}
        <div className="adm-filters">
          <input
            className="adm-search" type="search"
            placeholder="Search by order ID, name, phone…"
            value={search} onChange={e => handleSearch(e.target.value)}
          />
          <select className="adm-status-sel" value={status} onChange={e => { setStatus(e.target.value); setPage(1); }}>
            {STATUSES.map(s => <option key={s} value={s}>{s || "All Statuses"}</option>)}
          </select>
        </div>

        {/* Table */}
        {error && <p className="adm-error">{error}</p>}
        {loading ? (
          <div className="adm-loading">Loading…</div>
        ) : orders.length === 0 ? (
          <div className="adm-empty">No orders found.</div>
        ) : (
          <div className="adm-table-wrap">
            <table className="adm-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Phone</th>
                  <th>Total</th>
                  <th>Payment</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {orders.map(o => (
                  <tr key={o._id}>
                    <td><code className="adm-order-id">{o.orderId}</code></td>
                    <td>{o.customer?.name}</td>
                    <td>{o.customer?.phone}</td>
                    <td>PKR {o.total?.toLocaleString()}</td>
                    <td>
                      <span className={`adm-pay-badge adm-pay-badge--${o.paymentStatus?.toLowerCase()}`}>
                        {o.paymentStatus}
                      </span>
                    </td>
                    <td>
                      <span className={`adm-status-badge adm-status-badge--${STATUS_COLORS[o.status] || "gray"}`}>
                        {o.status}
                      </span>
                    </td>
                    <td className="adm-date">
                      {new Date(o.createdAt).toLocaleDateString("en-PK")}
                    </td>
                    <td>
                      <Link to={`/admin/orders/${o.orderId}`} className="adm-manage-btn">Manage →</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="adm-pagination">
            <button className="adm-page-btn" disabled={page === 1} onClick={() => setPage(p => p - 1)}>← Prev</button>
            <span>Page {page} of {totalPages}</span>
            <button className="adm-page-btn" disabled={page >= totalPages} onClick={() => setPage(p => p + 1)}>Next →</button>
          </div>
        )}
      </div>
    </div>
  );
}
