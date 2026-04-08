import { useNavigate } from 'react-router-dom';

export default function ProductCard({ product, onAddToCart }) {
  const navigate = useNavigate();

  return (
    <div
      className="product-card"
      onClick={() => navigate(`/product/${product.id}`)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          navigate(`/product/${product.id}`);
        }
      }}
    >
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
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart(product);
          }}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
