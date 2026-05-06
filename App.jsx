// src/App.jsx
import { Routes, Route } from "react-router-dom";
import "./App.css";

import Navbar   from "./components/Navbar";
import Footer   from "./components/Footer";

import Home     from "./pages/Home";
import Products from "./pages/Products";
import About    from "./pages/About";
import CartPage from "./pages/CartPage";

import { useCart }  from "./hooks/useCart";
import { useToast } from "./hooks/useToast";

function App() {
  const { cart, cartCount, addToCart, changeQty, removeItem } = useCart();
  const { toast, showToast } = useToast();

  const handleAddToCart = (product) => {
    addToCart(product);
    showToast(`${product.name} added to bag`);
  };

  return (
    <>
      <Navbar cartCount={cartCount} />

      <Routes>
        <Route path="/"         element={<Home onAddToCart={handleAddToCart} />} />
        <Route path="/products" element={<Products onAddToCart={handleAddToCart} />} />
        <Route path="/about"    element={<About />} />
        <Route path="/cart"     element={<CartPage cart={cart} onQty={changeQty} onRemove={removeItem} />} />
      </Routes>

      <Footer />
      {toast && (
  <div className="fixed bottom-5 right-5 bg-black text-white p-4 rounded-lg shadow-lg z-50">
    ✓ {toast}
  </div>
)}
    </>
  );
}

export default App;
