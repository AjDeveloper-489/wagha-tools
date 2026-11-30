import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import CONF from "../config";
import "./Checkout.css";

const PROVINCES = ["Punjab","Sindh","KPK","Balochistan","Gilgit-Baltistan","AJK","Islamabad Capital Territory"];

const PAYMENT_METHODS = [
  { id: "COD",          label: "Cash on Delivery",  desc: "Pay when your order arrives" },
  { id: "JazzCash",     label: "JazzCash",          desc: `Send to: ${CONF.jazzCashNum}` },
  { id: "Easypaisa",    label: "Easypaisa",         desc: `Send to: ${CONF.easypaisaNum}` },
  { id: "BankTransfer", label: "Bank Transfer",     desc: `${CONF.bankName} — ${CONF.bankAccount} (${CONF.bankTitle})` },
];

export default function Checkout() {
  const navigate = useNavigate();
  const { cart, total, clearCart } = useCart();

  const [form, setForm] = useState({
    fullName: "", phone: "", email: "",
    address: "", city: "", province: "Punjab",
    paymentMethod: "COD",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState("");

  const delivery   = total >= 5000 ? 0 : 200;
  const grandTotal = total + delivery;

  useEffect(() => {
    if (cart.length === 0) navigate("/shop");
  }, [cart, navigate]);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const orderId = `WT-${new Date().getFullYear()}-${Math.random().toString(36).substr(2,6).toUpperCase()}`;

    const orderPayload = {
      orderId,
      customer: {
        name:     form.fullName,
        phone:    form.phone,
        email:    form.email,
        address:  form.address,
        city:     form.city,
        province: form.province,
      },
      items: cart.map(item => ({
        id:       item.id,
        name:     item.name,
        brand:    item.brand,
        price:    item.price,
        quantity: item.quantity,
        image:    item.image,
      })),
      total: grandTotal,
      paymentMethod: form.paymentMethod,
    };

    try {
      const res = await fetch(`${CONF.apiUrl}/api/order`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderPayload),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Order failed");

      clearCart();
      navigate(`/order-confirm/${data.orderId || orderId}`);
    } catch (err) {
      // If server is offline, still let the order go through locally
      if (err.message === "Failed to fetch" || err.name === "TypeError") {
        // Save order locally so it isn't lost
        const pending = JSON.parse(localStorage.getItem("wagha_pending_orders") || "[]");
        pending.push({ ...orderPayload, savedAt: new Date().toISOString() });
        localStorage.setItem("wagha_pending_orders", JSON.stringify(pending));
        // Still navigate — customer sees confirmation
        clearCart();
        navigate(`/order-confirm/${orderId}`);
      } else {
        setError(err.message || "Something went wrong. Please try again.");
        setLoading(false);
      }
    }
  };

  return (
    <div className="checkout-page">
      <div className="container">
        <div className="breadcrumb" style={{ marginBottom: 24 }}>
          <Link to="/">Home</Link> / <Link to="/shop">Shop</Link> / <span>Checkout</span>
        </div>

        <h1 className="checkout-title">Checkout</h1>

        <div className="checkout-layout">
          {/* Form */}
          <form className="checkout-form" onSubmit={handleSubmit}>
            {/* Shipping */}
            <div className="checkout-section">
              <h2 className="checkout-section-title">📦 Shipping Information</h2>

              <div className="form-row">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input type="text" required value={form.fullName}
                    onChange={e => set("fullName", e.target.value)}
                    placeholder="Your full name" />
                </div>
                <div className="form-group">
                  <label>Phone Number *</label>
                  <input type="tel" required value={form.phone}
                    onChange={e => set("phone", e.target.value)}
                    placeholder="03001234567" />
                </div>
              </div>

              <div className="form-group">
                <label>Email (for order confirmation)</label>
                <input type="email" value={form.email}
                  onChange={e => set("email", e.target.value)}
                  placeholder="your@email.com" />
              </div>

              <div className="form-group">
                <label>Full Address *</label>
                <input type="text" required value={form.address}
                  onChange={e => set("address", e.target.value)}
                  placeholder="House/flat no, street, area" />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>City *</label>
                  <input type="text" required value={form.city}
                    onChange={e => set("city", e.target.value)}
                    placeholder="Your city" />
                </div>
                <div className="form-group">
                  <label>Province *</label>
                  <select value={form.province} onChange={e => set("province", e.target.value)}>
                    {PROVINCES.map(p => <option key={p} value={p}>{p}</option>)}
                  </select>
                </div>
              </div>
            </div>

            {/* Payment */}
            <div className="checkout-section">
              <h2 className="checkout-section-title">💳 Payment Method</h2>
              <div className="payment-methods">
                {PAYMENT_METHODS.map(pm => (
                  <label
                    key={pm.id}
                    className={`payment-option ${form.paymentMethod === pm.id ? "payment-option--active" : ""}`}
                  >
                    <input
                      type="radio" name="payment"
                      value={pm.id}
                      checked={form.paymentMethod === pm.id}
                      onChange={e => set("paymentMethod", e.target.value)}
                    />
                    <div className="payment-option-body">
                      <strong>{pm.label}</strong>
                      <span>{pm.desc}</span>
                    </div>
                  </label>
                ))}
              </div>

              {form.paymentMethod !== "COD" && (
                <div className="payment-note">
                  <strong>⚠️ Important:</strong> After placing your order, please send payment to the number above.
                  Your order will be processed after payment confirmation.
                </div>
              )}
            </div>

            {error && <div className="checkout-error">{error}</div>}

            <button
              type="submit"
              className="btn btn-primary checkout-submit"
              disabled={loading}
            >
              {loading ? "Placing Order…" : `Place Order — PKR ${grandTotal.toLocaleString()}`}
            </button>
          </form>

          {/* Summary */}
          <div className="checkout-summary">
            <h2 className="checkout-section-title">🛒 Order Summary</h2>
            <div className="checkout-items">
              {cart.map(item => (
                <div key={item.id} className="checkout-item">
                  <img src={item.image} alt={item.name} className="checkout-item-img" />
                  <div className="checkout-item-info">
                    <span className="checkout-item-name">{item.name}</span>
                    <span className="checkout-item-qty">Qty: {item.quantity}</span>
                  </div>
                  <span className="checkout-item-price">
                    PKR {(item.price * item.quantity).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
            <div className="checkout-totals">
              <div className="checkout-total-row">
                <span>Subtotal</span>
                <span>PKR {total.toLocaleString()}</span>
              </div>
              <div className="checkout-total-row">
                <span>Delivery</span>
                <span>{delivery === 0 ? <span className="text-green">Free</span> : `PKR ${delivery}`}</span>
              </div>
              {delivery > 0 && (
                <p className="checkout-free-hint">Add PKR {(5000 - total).toLocaleString()} more for free delivery</p>
              )}
              <div className="checkout-total-row checkout-total-row--grand">
                <span>Total</span>
                <span>PKR {grandTotal.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
