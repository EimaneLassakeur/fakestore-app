import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

export default function ProductDetailsPage({ onAddToCart }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await fetch(`https://fakestoreapi.com/products/${id}`);

        if (!response.ok) {
          throw new Error('Could not load product details.');
        }

        const data = await response.json();
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <section className="page-shell">
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading product details...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="page-shell">
        <div className="empty-state">
          <h2>Something went wrong</h2>
          <p>{error}</p>
        </div>
      </section>
    );
  }

  if (!product) {
    return (
      <section className="page-shell">
        <div className="empty-state">
          <h2>Product not found</h2>
        </div>
      </section>
    );
  }

  return (
    <section className="page-shell">
      <article className="product-details-card">
        <div className="product-details-image-wrap">
          <img
            src={product.image}
            alt={product.title}
            className="product-details-image"
          />
        </div>

        <div className="product-details-content">
          <span className="product-category" style={{ textTransform: 'capitalize' }}>
            {product.category}
          </span>
          <h2 className="product-details-title">{product.title}</h2>
          <p className="product-details-description">{product.description}</p>

          <div className="product-details-meta">
            <span className="product-details-price">${product.price.toFixed(2)}</span>
            <span className="product-details-rating">
              Rating: {product.rating?.rate ?? 'N/A'} / 5 ({product.rating?.count ?? 0} reviews)
            </span>
          </div>

          <button
            className="add-to-cart-btn product-details-cta"
            onClick={() => onAddToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      </article>
    </section>
  );
}
