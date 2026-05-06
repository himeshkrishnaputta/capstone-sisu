// src/pages/CartPage.jsx
import { Link } from "react-router-dom";

function CartPage({ cart, onQty, onRemove }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty * 84, 0);
  const shipping = total > 2999 ? 0 : 199;
  const grandTotal = total + shipping;

  return (
    <div className="cart-page page-top">

      {/* Header */}
      <div className="cart-page-header">
        <p className="section-label">— Review Your Order</p>
        <h1 className="section-title">Your Bag</h1>
      </div>

      {cart.length === 0 ? (
        /* Empty State */
        <div className="cart-page-empty">
          <div className="cart-page-empty-icon">🛍</div>
          <h2 className="about-heading">Your bag is empty</h2>
          <p className="about-body" style={{ marginBottom: "2rem" }}>
            Looks like you haven't added anything yet. Explore the collection.
          </p>
          <Link className="btn-primary" to="/products">Shop Now →</Link>
        </div>
      ) : (
        <div className="cart-page-layout">

          {/* Items List */}
          <div className="cart-page-items">
            {cart.map((item) => (
              <div key={item.id} className="cart-page-item">
                <img className="cart-page-img" src={item.img} alt={item.name} />
                <div className="cart-page-item-info">
                  <div className="cart-page-item-name">{item.name}</div>
                  <div className="cart-page-item-cat">{item.category}</div>
                  <div className="cart-page-item-price">
                    ₹{(item.price * 84).toLocaleString()} each
                  </div>
                  <div className="cart-item-qty" style={{ marginTop: "1rem" }}>
                    <button className="qty-btn" onClick={() => onQty(item.id, -1)}>−</button>
                    <span className="qty-val">{item.qty}</span>
                    <button className="qty-btn" onClick={() => onQty(item.id, 1)}>+</button>
                    <button
                      className="remove-btn"
                      style={{ marginLeft: "1rem" }}
                      onClick={() => onRemove(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <div className="cart-page-item-subtotal">
                  ₹{(item.price * item.qty * 84).toLocaleString()}
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="cart-summary">
            <h3 className="cart-summary-title">Order Summary</h3>

            <div className="cart-summary-row">
              <span>Subtotal</span>
              <span>₹{total.toLocaleString()}</span>
            </div>
            <div className="cart-summary-row">
              <span>Shipping</span>
              <span>{shipping === 0 ? <span style={{ color: "var(--accent)" }}>FREE</span> : `₹${shipping}`}</span>
            </div>
            {shipping > 0 && (
              <p className="cart-shipping-note">
                Add ₹{(2999 - total).toLocaleString()} more for free shipping
              </p>
            )}

            <div className="cart-summary-divider" />

            <div className="cart-summary-total">
              <span>Total</span>
              <span>₹{grandTotal.toLocaleString()}</span>
            </div>

            <button className="checkout-btn" style={{ marginTop: "1.5rem" }}>
              Proceed to Checkout →
            </button>

            <Link to="/products" className="cart-continue-link">
              ← Continue Shopping
            </Link>
          </div>

        </div>
      )}
    </div>
  );
}

export default CartPage;
