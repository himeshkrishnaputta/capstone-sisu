// src/components/Shop.jsx

import { useState } from "react";
import { PRODUCTS, CATEGORIES } from "../data/products";
import ProductCard from "./ProductCard";

function Shop({ onAddToCart }) {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === active);

  return (
    <section className="shop" id="shop">
      <div className="shop-header">
        <div>
          <p className="section-label">— Our Collection</p>
          <h2 className="section-title">Shop All</h2>
        </div>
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

      <div className="product-grid">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} />
        ))}
      </div>
    </section>
  );
}

export default Shop;
