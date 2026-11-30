import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./CartDrawer.css";

export default function CartDrawer() {
  const { cart, isOpen, setIsOpen, removeFromCart, updateQty, total, clearCart } = useCart();

  useEffect(() => {
    const h = e => { if (e.key === "Escape") setIsOpen(false); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [setIsOpen]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  return (
    <>
      {isOpen && <div className="drawer-overlay" onClick={() => setIsOpen(false)} />}
      <div className={`drawer${isOpen ? " drawer--open" : ""}`} role="dialog" aria-modal="true">
        <div className="drawer-header">
          <h2 className="drawer-title">Cart {cart.length > 0 && `(${cart.reduce((s,i)=>s+i.qty,0)})`}</h2>
          <button className="drawer-close" onClick={() => setIsOpen(false)}>✕</button>
        </div>

        {cart.length === 0 ? (
          <div className="drawer-empty">
            <span className="drawer-empty-icon">🛒</span>
            <p>Your cart is empty</p>
            <button className="btn btn-primary btn-sm" onClick={() => setIsOpen(false)}>Browse Products</button>
          </div>
        ) : (
          <>
            <ul className="drawer-items">
              {cart.map(item => (
                <li key={item.id} className="drawer-item">
                  <img src={item.image} alt={item.name} className="drawer-item-img" />
                  <div className="drawer-item-info">
                    <span className="drawer-item-brand">{item.brand}</span>
                    <span className="drawer-item-name">{item.name}</span>
                    <span className="drawer-item-price">PKR {item.price.toLocaleString()}</span>
                    <div className="drawer-qty">
                      <button onClick={() => updateQty(item.id, item.qty - 1)}>−</button>
                      <span>{item.qty}</span>
                      <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
                    </div>
                  </div>
                  <button className="drawer-remove" onClick={() => removeFromCart(item.id)}>✕</button>
                </li>
              ))}
            </ul>
            <div className="drawer-footer">
              <div className="drawer-total">
                <span>Total</span>
                <span className="drawer-total-val">PKR {total.toLocaleString()}</span>
              </div>
              <Link to="/checkout" className="btn btn-primary btn-xl" style={{width:"100%",justifyContent:"center"}} onClick={() => setIsOpen(false)}>
                Proceed to Checkout →
              </Link>
              <button className="drawer-clear" onClick={clearCart}>Clear cart</button>
            </div>
          </>
        )}
      </div>
    </>
  );
}
