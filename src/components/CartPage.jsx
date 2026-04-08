import { useNavigate } from 'react-router-dom';

export default function CartPage({ cart, onUpdateQuantity, onRemoveFromCart }) {
  const navigate = useNavigate();
  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <section className="page-shell">
      <div className="page-header-row">
        <h2>Shopping Cart</h2>
      </div>

      {cart.length === 0 ? (
        <div className="empty-state">
          <h2>Your cart is empty</h2>
          <p>Add products from the all-products page to continue.</p>
        </div>
      ) : (
        <>
          <div className="cart-page-list">
            {cart.map((item) => (
              <div key={item.id} className="cart-item">
                <img
                  src={item.image}
                  alt={item.title}
                  className="cart-item-image"
                />
                <div className="cart-item-details">
                  <div className="cart-item-title">
                    {item.title}
                  </div>
                  <div className="cart-item-price">
                    ${item.price.toFixed(2)} each
                  </div>
                  <div className="cart-item-quantity">
                    <button
                      className="qty-btn"
                      onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      className="qty-btn"
                      onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                    <span style={{ marginLeft: 'auto' }}>
                      Subtotal: ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
                <button
                  className="remove-btn"
                  onClick={() => onRemoveFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="cart-checkout-bar">
            <div>
              <p className="summary-row"><span>Subtotal:</span><span>${cartTotal.toFixed(2)}</span></p>
              <p className="summary-row"><span>Tax (10%):</span><span>${(cartTotal * 0.1).toFixed(2)}</span></p>
              <p className="summary-row summary-total"><span>Total:</span><span>${(cartTotal * 1.1).toFixed(2)}</span></p>
            </div>
            <button
              className="checkout-btn"
              onClick={() => navigate('/checkout')}
            >
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </section>
  );
}
