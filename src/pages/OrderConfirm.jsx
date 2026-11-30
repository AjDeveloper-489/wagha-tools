import { useParams, Link } from "react-router-dom";
import CONF from "../config";
import { IconWhatsApp, IconChevron } from "../utils/icons";
import "./OrderConfirm.css";

export default function OrderConfirm() {
  const { orderId } = useParams();

  const waMsg = encodeURIComponent(
    `Hi, I just placed an order on Wagha Tools. My Order ID is: ${orderId}. Please confirm my order.`
  );

  return (
    <div className="confirm-page">
      <div className="container">
        <div className="confirm-card">
          <div className="confirm-icon">
            <IconChevron />
          </div>

          <h1 className="confirm-title">Order Placed!</h1>
          <p className="confirm-sub">Thank you for shopping with {CONF.storeName}.</p>

          <div className="confirm-id-box">
            <span className="confirm-id-label">Your Order ID</span>
            <span className="confirm-id">{orderId}</span>
            <span className="confirm-id-hint">Save this ID to track your order</span>
          </div>

          <div className="confirm-steps">
            <h2 className="confirm-steps-title">What happens next?</h2>
            <div className="confirm-step">
              <span className="confirm-step-num">1</span>
              <div>
                <strong>Order Confirmation</strong>
                <p>You'll receive a confirmation SMS/email shortly.</p>
              </div>
            </div>
            <div className="confirm-step">
              <span className="confirm-step-num">2</span>
              <div>
                <strong>Processing</strong>
                <p>We'll prepare your items and hand them to our courier.</p>
              </div>
            </div>
            <div className="confirm-step">
              <span className="confirm-step-num">3</span>
              <div>
                <strong>Delivery</strong>
                <p>Your order will be delivered within 2–5 business days.</p>
              </div>
            </div>
          </div>

          <div className="confirm-actions">
            <a
              href={`https://wa.me/${CONF.waNum}?text=${waMsg}`}
              target="_blank" rel="noreferrer"
              className="btn btn-primary"
            >
              <IconWhatsApp /> Confirm on WhatsApp
            </a>
            <Link to={`/track-order`} className="btn btn-outline">
              Track My Order
            </Link>
          </div>

          <Link to="/" className="confirm-back">← Continue Shopping</Link>
        </div>
      </div>
    </div>
  );
}
