// src/pages/Products.jsx
import { useState } from "react";
import { PRODUCTS, CATEGORIES } from "../data/products";
import ProductCard from "../components/ProductCard";

function Products({ onAddToCart }) {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === active);

  return (
    <section className="shop page-top">
      {/* Page Header */}
      <div className="page-hero-small">
        <p className="section-label">— Browse The Range</p>
        <h1 className="section-title">All Products</h1>
        <p className="page-subtitle">
          Every piece is built to endure. Premium materials, uncompromising craft.
        </p>
      </div>

      {/* Filters */}
      <div className="shop-header" style={{ marginTop: "2rem" }}>
        <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--grey-light)", letterSpacing: "0.1em" }}>
          {filtered.length} ITEMS
        </p>
        <div className="filter-tabs">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              className={`filter-tab${active === c ? " active" : ""}`}
              onClick={() => setActive(c)}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="product-grid">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} />
        ))}
      </div>
    </section>
  );
}

export default Products;
