// src/components/CartDrawer.jsx

function CartDrawer({ cart, onClose, onQty, onRemove }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty * 84, 0);

  return (
    <>
      <div className="cart-overlay" onClick={onClose} />
      <div className="cart-drawer">

        {/* Header */}
        <div className="cart-head">
          <div className="cart-title">YOUR BAG</div>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        {/* Items */}
        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="cart-empty">
              <div className="cart-empty-icon">🛍</div>
              <p>Your cart is empty</p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="cart-item">
                <img
                  className="cart-item-img"
                  src={item.img}
                  alt={item.name}
                />
                <div className="cart-item-info">
                  <div className="cart-item-name">{item.name}</div>
                  <div className="cart-item-price">
                    ₹{(item.price * 84).toLocaleString()}
                  </div>
                  <div className="cart-item-qty">
                    <button className="qty-btn" onClick={() => onQty(item.id, -1)}>−</button>
                    <span className="qty-val">{item.qty}</span>
                    <button className="qty-btn" onClick={() => onQty(item.id, 1)}>+</button>
                  </div>
                </div>
                <button className="remove-btn" onClick={() => onRemove(item.id)}>✕</button>
              </div>
            ))
          )}
        </div>

        {/* Footer / Checkout */}
        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total-row">
              <span className="cart-total-label">Total</span>
              <span className="cart-total-val">₹{total.toLocaleString()}</span>
            </div>
            <button className="checkout-btn">Proceed to Checkout →</button>
          </div>
        )}

      </div>
    </>
  );
}

export default CartDrawer;
