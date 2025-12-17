export default function ProductCard({ product, onAddToCart }) {
  return (
    <div className="product-card">
      <img
        src={product.image}
        alt={product.title}
        className="product-image"
      />
      <div className="product-info">
        <span className="product-category">
          {product.category}
        </span>
        <h3 className="product-title">
          {product.title}
        </h3>
        <p className="product-description">
          {product.description.substring(0, 80)}...
        </p>
        <div className="product-footer">
          <div className="product-rating">
            <span className="stars">★★★★★</span>
            <span>({product.rating.count})</span>
          </div>
        </div>
        <div className="product-price">
          ${product.price.toFixed(2)}
        </div>
        <button
          className="add-to-cart-btn"
          onClick={() => onAddToCart(product)}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
