// src/pages/Home.jsx
import { useNavigate } from "react-router-dom";
import Hero    from "../components/Hero";
import Marquee from "../components/Marquee";
import Values  from "../components/Values";
import ProductCard from "../components/ProductCard";
import { PRODUCTS } from "../data/products";

// Show only 3 featured products on home page
const FEATURED = PRODUCTS.filter((p) => p.badge).slice(0, 3);

function Home({ onAddToCart }) {
  const navigate = useNavigate();

  return (
    <>
      <Hero onShopClick={() => navigate("/products")} />
      <Marquee />

      {/* Featured Products Preview */}
      <section className="shop">
        <div className="shop-header">
          <div>
            <p className="section-label">— Hand Picked</p>
            <h2 className="section-title">Featured</h2>
          </div>
          <button className="btn-ghost" onClick={() => navigate("/products")}>
            View All →
          </button>
        </div>
        <div className="product-grid">
          {FEATURED.map((p) => (
            <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} />
          ))}
        </div>
      </section>

      <Values />
    </>
  );
}

export default Home;
