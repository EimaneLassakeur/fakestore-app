export default function Header({ cartQuantity, onCartClick }) {
  return (
    <header className="header">
      <div className="header-content">
        <h1>🛍️ FakeStore Shop</h1>
        <div className="cart-badge" onClick={onCartClick}>
          🛒 {cartQuantity}
        </div>
      </div>
    </header>
  );
}
