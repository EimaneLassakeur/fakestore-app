import { Link, NavLink } from 'react-router-dom';

export default function Header({ cartQuantity, productLink }) {
  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" className="brand-link">
          <h1>🛍️ FakeStore Shop</h1>
        </Link>
        <nav className="main-nav">
          <NavLink to="/all-products" className="nav-link">
            all-products
          </NavLink>
          <NavLink to={productLink} className="nav-link">
            product
          </NavLink>
          <NavLink to="/shopping-cart" className="nav-link">
            shopping-cart ({cartQuantity})
          </NavLink>
          <NavLink to="/checkout" className="nav-link">
            checkout
          </NavLink>
        </nav>
        <div className="cart-badge">
          🛒 {cartQuantity}
        </div>
      </div>
    </header>
  );
}
