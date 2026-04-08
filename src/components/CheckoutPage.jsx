export default function CheckoutPage({ cart, onUpdateQuantity, onRemoveFromCart }) {
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  return (
    <section className="page-shell">
      <div className="page-header-row">
        <h2>Checkout</h2>
      </div>

      {cart.length === 0 ? (
        <div className="empty-state">
          <h2>No items to checkout</h2>
          <p>Go to all-products and add items to your cart.</p>
        </div>
      ) : (
        <div className="checkout-layout">
          <div className="checkout-items">
            {cart.map((item) => (
              <div key={item.id} className="cart-item">
                <img
                  src={item.image}
                  alt={item.title}
                  className="cart-item-image"
                />
                <div className="cart-item-details">
                  <div className="cart-item-title">{item.title}</div>
                  <div className="cart-item-price">${item.price.toFixed(2)} each</div>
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
                    <button
                      className="remove-btn"
                      style={{ marginLeft: 'auto' }}
                      onClick={() => onRemoveFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <aside className="checkout-summary-panel">
            <h3>Order Summary</h3>
            <p className="summary-row"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></p>
            <p className="summary-row"><span>Tax (10%)</span><span>${tax.toFixed(2)}</span></p>
            <p className="summary-row summary-total"><span>Total</span><span>${total.toFixed(2)}</span></p>
            <button className="checkout-btn" type="button">
              Confirm Purchase
            </button>
          </aside>
        </div>
      )}
    </section>
  );
}
