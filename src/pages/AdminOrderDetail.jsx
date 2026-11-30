import { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import CONF from "../config";
import { getAdminToken, adminLogout } from "./AdminLogin";
import "./AdminOrderDetail.css";

const ALL_STATUSES = ["PENDING","CONFIRMED","PROCESSING","PACKED","SHIPPED","OUT_FOR_DELIVERY","DELIVERED","CANCELLED","RETURNED","RTO","FAILED_DELIVERY"];

export default function AdminOrderDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const token = getAdminToken();

  const [order,   setOrder]   = useState(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState("");

  const [newStatus,  setNewStatus]  = useState("");
  const [statusMsg,  setStatusMsg]  = useState("");
  const [statusSaving, setStatusSaving] = useState(false);

  const [courierName,     setCourierName]     = useState("");
  const [courierTracking, setCourierTracking] = useState("");
  const [courierSaving,   setCourierSaving]   = useState(false);

  useEffect(() => {
    if (!token) { navigate("/admin"); return; }
    fetchOrder();
    // eslint-disable-next-line
  }, [id]);

  const authHeaders = { "Content-Type": "application/json", "x-admin-token": token };

  const fetchOrder = async () => {
    setLoading(true); setError("");
    try {
      const res  = await fetch(`${CONF.apiUrl}/api/order/${id}/detail`, { headers: authHeaders });
      if (res.status === 401) { adminLogout(); navigate("/admin"); return; }
      if (!res.ok) throw new Error("Order not found");
      const data = await res.json();
      setOrder(data);
      setNewStatus(data.status);
      setCourierName(data.courierName || "");
      setCourierTracking(data.courierTracking || "");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const saveStatus = async (e) => {
    e.preventDefault();
    setStatusSaving(true);
    try {
      await fetch(`${CONF.apiUrl}/api/order/${id}/status`, {
        method: "PATCH", headers: authHeaders,
        body: JSON.stringify({ status: newStatus, message: statusMsg })
      });
      setStatusMsg("");
      await fetchOrder();
    } finally {
      setStatusSaving(false);
    }
  };

  const saveCourier = async (e) => {
    e.preventDefault();
    setCourierSaving(true);
    try {
      await fetch(`${CONF.apiUrl}/api/order/${id}/courier`, {
        method: "PATCH", headers: authHeaders,
        body: JSON.stringify({ courierName, courierTracking })
      });
      await fetchOrder();
    } finally {
      setCourierSaving(false);
    }
  };

  const togglePayment = async () => {
    const next = order.paymentStatus === "PAID" ? "PENDING" : order.paymentStatus === "PENDING" ? "PAID" : "PENDING";
    await fetch(`${CONF.apiUrl}/api/order/${id}/payment`, {
      method: "PATCH", headers: authHeaders,
      body: JSON.stringify({ paymentStatus: next })
    });
    await fetchOrder();
  };

  if (loading) return <div className="adm-page"><div className="adm-loading-full">Loading…</div></div>;
  if (error)   return <div className="adm-page"><div className="adm-loading-full" style={{ color:"#f87171" }}>{error}</div></div>;

  const waMsg = encodeURIComponent(
    `Hi ${order.customer?.name}, your order ${order.orderId} status: ${order.status}. ${statusMsg}`
  );

  return (
    <div className="adm-page">
      <div className="adm-header">
        <span className="adm-logo">🔧 Wagha Tools — Admin</span>
        <div style={{ display:"flex", gap:8 }}>
          <Link to="/admin/orders" className="adm-logout">← Orders</Link>
          <button className="adm-logout" onClick={() => { adminLogout(); navigate("/admin"); }}>Logout</button>
        </div>
      </div>

      <div className="adm-body">
        <div className="adod-top">
          <div>
            <p className="adod-id">{order.orderId}</p>
            <p className="adod-date">{new Date(order.createdAt).toLocaleString("en-PK")}</p>
          </div>
          <div style={{ display:"flex", gap:10, flexWrap:"wrap", alignItems:"center" }}>
            <span className={`adm-status-badge adm-status-badge--${statusColor(order.status)}`}>{order.status}</span>
            <a
              href={`https://wa.me/${CONF.waNum}?text=${waMsg}`}
              target="_blank" rel="noreferrer"
              className="adod-wa-btn"
            >
              💬 WhatsApp Customer
            </a>
          </div>
        </div>

        <div className="adod-grid">
          {/* Customer Info */}
          <div className="adod-card">
            <h2 className="adod-card-title">Customer</h2>
            <div className="adod-info-grid">
              <span className="adod-info-label">Name</span><span>{order.customer?.name}</span>
              <span className="adod-info-label">Phone</span>
              <a href={`tel:${order.customer?.phone}`} className="adod-link">{order.customer?.phone}</a>
              <span className="adod-info-label">Email</span>
              <a href={`mailto:${order.customer?.email}`} className="adod-link">{order.customer?.email || "—"}</a>
              <span className="adod-info-label">Address</span><span>{order.customer?.address}</span>
              <span className="adod-info-label">City</span><span>{order.customer?.city}, {order.customer?.province}</span>
            </div>
          </div>

          {/* Payment */}
          <div className="adod-card">
            <h2 className="adod-card-title">Payment</h2>
            <div className="adod-info-grid">
              <span className="adod-info-label">Method</span><span>{order.paymentMethod}</span>
              <span className="adod-info-label">Status</span>
              <span>
                <span className={`adm-pay-badge adm-pay-badge--${order.paymentStatus?.toLowerCase()}`}>{order.paymentStatus}</span>
              </span>
              <span className="adod-info-label">Total</span>
              <strong style={{ color:"#fff" }}>PKR {order.total?.toLocaleString()}</strong>
            </div>
            <div style={{ display:"flex", gap:8, marginTop:16 }}>
              {["PENDING","PAID","FAILED"].map(ps => (
                <button
                  key={ps}
                  className={`adod-pay-toggle ${order.paymentStatus === ps ? "adod-pay-toggle--active" : ""}`}
                  onClick={togglePayment}
                >
                  {ps}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Items */}
        <div className="adod-card">
          <h2 className="adod-card-title">Items</h2>
          <div className="adod-items-table-wrap">
            <table className="adod-items-table">
              <thead><tr><th>Product</th><th>Brand</th><th>Price</th><th>Qty</th><th>Subtotal</th></tr></thead>
              <tbody>
                {order.items?.map((item, i) => (
                  <tr key={i}>
                    <td style={{ display:"flex", alignItems:"center", gap:10 }}>
                      <img src={item.image} alt={item.name} style={{ width:40, height:40, objectFit:"cover", borderRadius:4, background:"#222" }} />
                      {item.name}
                    </td>
                    <td>{item.brand}</td>
                    <td>PKR {item.price?.toLocaleString()}</td>
                    <td>{item.quantity}</td>
                    <td>PKR {(item.price * item.quantity)?.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="adod-grid">
          {/* Update Status */}
          <div className="adod-card">
            <h2 className="adod-card-title">Update Status</h2>
            <form onSubmit={saveStatus} className="adod-form">
              <select value={newStatus} onChange={e => setNewStatus(e.target.value)} className="adod-select">
                {ALL_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
              <textarea
                className="adod-textarea" rows={3}
                placeholder="Optional message to customer (sent via email)"
                value={statusMsg} onChange={e => setStatusMsg(e.target.value)}
              />
              <button type="submit" className="adod-btn" disabled={statusSaving}>
                {statusSaving ? "Saving…" : "Update Status"}
              </button>
            </form>
          </div>

          {/* Courier */}
          <div className="adod-card">
            <h2 className="adod-card-title">Courier Info</h2>
            <form onSubmit={saveCourier} className="adod-form">
              <input
                className="adod-input" placeholder="Courier name (e.g. Leopard, TCS)"
                value={courierName} onChange={e => setCourierName(e.target.value)}
              />
              <input
                className="adod-input" placeholder="Tracking number"
                value={courierTracking} onChange={e => setCourierTracking(e.target.value)}
              />
              <p style={{ fontSize:12, color:"#666", marginTop:4 }}>Saving courier auto-advances status to SHIPPED.</p>
              <button type="submit" className="adod-btn" disabled={courierSaving}>
                {courierSaving ? "Saving…" : "Save Courier"}
              </button>
            </form>
          </div>
        </div>

        {/* Tracking History */}
        {order.trackingHistory?.length > 0 && (
          <div className="adod-card">
            <h2 className="adod-card-title">Tracking History</h2>
            <div className="adod-timeline">
              {[...order.trackingHistory].reverse().map((ev, i) => (
                <div key={i} className="adod-event">
                  <div className="adod-event-dot" />
                  <div>
                    <strong>{ev.status}</strong>
                    {ev.message && <p>{ev.message}</p>}
                    <time>{new Date(ev.timestamp).toLocaleString("en-PK")}</time>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function statusColor(s) {
  if (s === "DELIVERED")  return "green";
  if (["CANCELLED","RETURNED","RTO","FAILED_DELIVERY"].includes(s)) return "red";
  if (["SHIPPED","OUT_FOR_DELIVERY"].includes(s)) return "gold";
  return "blue";
}
