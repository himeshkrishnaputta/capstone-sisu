// src/components/ProductCard.jsx

function ProductCard({ product, onAddToCart }) {
  return (
    <div className="product-card">
      <div className="product-img-wrap">
        <img
          className="product-img"
          src={product.img}
          alt={product.name}
          loading="lazy"
        />
        {product.badge && (
          <span className="product-badge">{product.badge}</span>
        )}
        <button className="quick-add" onClick={() => onAddToCart(product)}>
          + Add to Cart
        </button>
      </div>
      <div className="product-info">
        <div>
          <div className="product-name">{product.name}</div>
          <div className="product-desc">{product.description}</div>
        </div>
        <div className="product-price">
          ₹{(product.price * 84).toLocaleString()}
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
