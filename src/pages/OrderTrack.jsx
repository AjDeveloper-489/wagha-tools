import { useState } from "react";
import CONF from "../config";
import { IconWhatsApp } from "../utils/icons";
import "./OrderTrack.css";

const STATUS_STEPS = [
  { key: "PENDING",           label: "Order Placed",      icon: "📋" },
  { key: "CONFIRMED",         label: "Confirmed",         icon: "✅" },
  { key: "PROCESSING",        label: "Processing",        icon: "⚙️" },
  { key: "PACKED",            label: "Packed",            icon: "📦" },
  { key: "SHIPPED",           label: "Shipped",           icon: "🚚" },
  { key: "OUT_FOR_DELIVERY",  label: "Out for Delivery",  icon: "🛵" },
  { key: "DELIVERED",         label: "Delivered",         icon: "🎉" },
];

const TERMINAL = ["CANCELLED","RETURNED","RTO","FAILED_DELIVERY"];

const STATUS_COLORS = {
  PENDING:          { bg: "#fef3c7", color: "#92400e", label: "Pending" },
  CONFIRMED:        { bg: "#dbeafe", color: "#1e40af", label: "Confirmed" },
  PROCESSING:       { bg: "#ede9fe", color: "#5b21b6", label: "Processing" },
  PACKED:           { bg: "#fce7f3", color: "#9d174d", label: "Packed" },
  SHIPPED:          { bg: "#d1fae5", color: "#065f46", label: "Shipped" },
  OUT_FOR_DELIVERY: { bg: "#fef9c3", color: "#713f12", label: "Out for Delivery" },
  DELIVERED:        { bg: "#bbf7d0", color: "#14532d", label: "Delivered ✓" },
  CANCELLED:        { bg: "#fee2e2", color: "#7f1d1d", label: "Cancelled" },
  RETURNED:         { bg: "#ffedd5", color: "#7c2d12", label: "Returned" },
  RTO:              { bg: "#f3f4f6", color: "#374151", label: "RTO" },
  FAILED_DELIVERY:  { bg: "#fee2e2", color: "#7f1d1d", label: "Failed Delivery" },
};

function formatDate(ts) {
  if (!ts) return "";
  return new Date(ts).toLocaleString("en-PK", {
    day: "numeric", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit",
  });
}

export default function OrderTrack() {
  const [orderId, setOrderId]   = useState("");
  const [phone, setPhone]       = useState("");
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState("");
  const [order, setOrder]       = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); setOrder(null);
    const cleanId    = orderId.trim().toUpperCase();
    const cleanPhone = phone.trim();
    if (!cleanId || !cleanPhone) {
      setError("Please enter both your Order ID and phone number."); return;
    }
    setLoading(true);
    try {
      const res = await fetch(
        `${CONF.apiUrl}/api/order/${encodeURIComponent(cleanId)}?phone=${encodeURIComponent(cleanPhone)}`
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Order not found.");
      setOrder(data);
    } catch (err) {
      if (err.message === "Failed to fetch") {
        setError("Cannot connect to server. Make sure the server is running on port 5000.");
      } else {
        setError(err.message || "Order not found. Please check your details.");
      }
    } finally {
      setLoading(false);
    }
  };

  const stepIndex     = order ? STATUS_STEPS.findIndex(s => s.key === order.status) : -1;
  const isTerminal    = order ? TERMINAL.includes(order.status) : false;
  const statusInfo    = order ? (STATUS_COLORS[order.status] || STATUS_COLORS.PENDING) : null;

  return (
    <div className="track-page">
      <div className="track-hero">
        <div className="container">
          <h1 className="track-hero-title">Track Your Order</h1>
          <p className="track-hero-sub">Enter your Order ID and phone number to see real-time updates</p>
        </div>
      </div>

      <div className="container track-container">
        {/* Search Form */}
        <div className="track-form-card">
          <form onSubmit={handleSubmit} className="track-form">
            <div className="track-form-row">
              <div className="track-field">
                <label className="track-label">Order ID</label>
                <input
                  className="track-input"
                  type="text"
                  value={orderId}
                  onChange={e => setOrderId(e.target.value)}
                  placeholder="e.g. WT-2026-ABC123"
                  autoCapitalize="characters"
                  spellCheck={false}
                />
              </div>
              <div className="track-field">
                <label className="track-label">Phone Number</label>
                <input
                  className="track-input"
                  type="tel"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  placeholder="e.g. 03001234567"
                />
              </div>
              <button type="submit" className="btn btn-primary track-btn" disabled={loading}>
                {loading ? "Searching…" : "Track Order →"}
              </button>
            </div>
          </form>

          {error && (
            <div className="track-error">
              <span>⚠️</span> {error}
            </div>
          )}
        </div>

        {/* Result */}
        {order && (
          <div className="track-result">
            {/* Header */}
            <div className="track-result-header">
              <div>
                <p className="track-order-id">Order #{order.orderId}</p>
                <p className="track-order-date">Placed on {formatDate(order.createdAt)}</p>
              </div>
              <div
                className="track-status-badge"
                style={{ background: statusInfo.bg, color: statusInfo.color }}
              >
                {statusInfo.label}
              </div>
            </div>

            {/* Progress Bar (only for non-terminal statuses) */}
            {!isTerminal && (
              <div className="track-progress-wrap">
                <div className="track-progress-steps">
                  {STATUS_STEPS.map((step, i) => {
                    const done    = i < stepIndex;
                    const current = i === stepIndex;
                    return (
                      <div key={step.key} className={`track-step ${done ? "track-step--done" : ""} ${current ? "track-step--current" : ""}`}>
                        <div className="track-step-circle">
                          {done ? "✓" : step.icon}
                        </div>
                        <span className="track-step-label">{step.label}</span>
                        {i < STATUS_STEPS.length - 1 && (
                          <div className={`track-step-line ${done ? "track-step-line--done" : ""}`} />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Cancelled / RTO notice */}
            {isTerminal && (
              <div className="track-terminal-banner">
                <strong>Order Status: {statusInfo.label}</strong>
                <p>Please contact us via WhatsApp for assistance.</p>
              </div>
            )}

            {/* Courier Info */}
            {order.courierName && (
              <div className="track-courier-card">
                <div className="track-courier-icon">🚚</div>
                <div>
                  <p className="track-courier-name">{order.courierName}</p>
                  {order.courierTracking && (
                    <p className="track-courier-num">Tracking #: <strong>{order.courierTracking}</strong></p>
                  )}
                </div>
              </div>
            )}

            {/* Items */}
            <div className="track-section">
              <h3 className="track-section-title">Items Ordered</h3>
              <div className="track-items">
                {order.items.map((item, i) => (
                  <div key={i} className="track-item">
                    <img src={item.image} alt={item.name} className="track-item-img" />
                    <div className="track-item-info">
                      <p className="track-item-name">{item.name}</p>
                      <p className="track-item-meta">{item.brand} · Qty: {item.quantity}</p>
                    </div>
                    <p className="track-item-price">PKR {(item.price * item.quantity).toLocaleString()}</p>
                  </div>
                ))}
                <div className="track-total-row">
                  <span>Total Paid</span>
                  <strong>PKR {order.total?.toLocaleString()}</strong>
                </div>
              </div>
            </div>

            {/* Timeline */}
            {order.trackingHistory && order.trackingHistory.length > 0 && (
              <div className="track-section">
                <h3 className="track-section-title">Tracking History</h3>
                <div className="track-timeline">
                  {[...order.trackingHistory].reverse().map((ev, i) => (
                    <div key={i} className={`track-timeline-item ${i === 0 ? "track-timeline-item--latest" : ""}`}>
                      <div className="track-timeline-dot" />
                      <div className="track-timeline-body">
                        <p className="track-timeline-status">
                          {STATUS_COLORS[ev.status]?.label || ev.status}
                        </p>
                        {ev.message && <p className="track-timeline-msg">{ev.message}</p>}
                        <p className="track-timeline-time">{formatDate(ev.timestamp)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Help */}
            <div className="track-help">
              <p>Need help with your order?</p>
              <a
                href={`https://wa.me/${CONF.waNum}?text=Hi,%20I%20need%20help%20with%20order%20${encodeURIComponent(order.orderId)}`}
                target="_blank" rel="noreferrer"
                className="btn btn-dark"
              >
                <IconWhatsApp /> Chat on WhatsApp
              </a>
            </div>
          </div>
        )}

        {/* Help box when no order yet */}
        {!order && !loading && (
          <div className="track-help-box">
            <div className="track-help-icon">📧</div>
            <h3>Where is my Order ID?</h3>
            <p>Your Order ID was shown on the confirmation page and sent to your email after placing the order. It looks like <strong>WT-2026-ABC123</strong>.</p>
            <p>Can't find it? <a href={`https://wa.me/${CONF.waNum}?text=Hi,%20I%20need%20help%20finding%20my%20order`} target="_blank" rel="noreferrer" className="track-wa-link"><IconWhatsApp /> Contact us on WhatsApp</a></p>
          </div>
        )}
      </div>
    </div>
  );
}
