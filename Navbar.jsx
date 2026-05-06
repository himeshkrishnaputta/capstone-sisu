// src/components/Navbar.jsx
import { Link, NavLink } from "react-router-dom";

function Navbar({ cartCount }) {
  return (
    <nav className="nav">
      <Link className="nav-logo" to="/">SISU</Link>

      <div className="nav-links">
        <NavLink className="nav-link" to="/">Home</NavLink>
        <NavLink className="nav-link" to="/products">Shop</NavLink>
        <NavLink className="nav-link" to="/about">About</NavLink>
      </div>

      <div className="nav-right">
        <Link className="cart-btn" to="/cart">
          🛍 Cart
          {cartCount > 0 && (
            <span className="cart-count">{cartCount}</span>
          )}
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
