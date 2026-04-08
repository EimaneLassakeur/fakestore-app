import { useEffect, useMemo, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import {
  CartPage,
  CheckoutPage,
  Header,
  ProductCard,
  ProductDetailsPage,
  Sidebar
} from './components';

function App() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filters
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState('all');

  // Fetch products and categories
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsRes, categoriesRes] = await Promise.all([
          fetch('https://fakestoreapi.com/products'),
          fetch('https://fakestoreapi.com/products/categories')
        ]);
        
        const productsData = await productsRes.json();
        const categoriesData = await categoriesRes.json();
        
        setProducts(productsData);
        setCategories(categoriesData);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching data:', error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (selectedCategories.length > 0) {
      result = result.filter((p) => selectedCategories.includes(p.category));
    }

    if (priceRange === 'under50') {
      result = result.filter((p) => p.price < 50);
    } else if (priceRange === '50to100') {
      result = result.filter((p) => p.price >= 50 && p.price < 100);
    } else if (priceRange === '100to200') {
      result = result.filter((p) => p.price >= 100 && p.price < 200);
    } else if (priceRange === 'over200') {
      result = result.filter((p) => p.price >= 200);
    }

    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating.rate - a.rating.rate);
    }

    return result;
  }, [products, selectedCategories, sortBy, priceRange]);

  const handleCategoryToggle = (category) => {
    setSelectedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const handleAddToCart = (product) => {
    setCart(prev => {
      const existingItem = prev.find(item => item.id === product.id);
      if (existingItem) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      setCart(prev => prev.filter(item => item.id !== productId));
    } else {
      setCart(prev =>
        prev.map(item =>
          item.id === productId
            ? { ...item, quantity }
            : item
        )
      );
    }
  };

  const handleRemoveFromCart = (productId) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setSortBy('featured');
    setPriceRange('all');
  };

  const cartQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
  const featuredProductId = products[0]?.id;

  if (loading) {
    return (
      <div className="app">
        <div className="header">
          <div className="header-content">
            <h1>🛍️ FakeStore Shop</h1>
          </div>
        </div>
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <Header cartQuantity={cartQuantity} productLink={featuredProductId ? `/product/${featuredProductId}` : '/all-products'} />

      <Routes>
        <Route
          path="/"
          element={
            <ProductListingView
              categories={categories}
              selectedCategories={selectedCategories}
              onCategoryToggle={handleCategoryToggle}
              priceRange={priceRange}
              onPriceRangeChange={setPriceRange}
              onClearFilters={clearFilters}
              sortBy={sortBy}
              onSortByChange={setSortBy}
              filteredProducts={filteredProducts}
              onAddToCart={handleAddToCart}
            />
          }
        />
        <Route
          path="/all-products"
          element={
            <ProductListingView
              categories={categories}
              selectedCategories={selectedCategories}
              onCategoryToggle={handleCategoryToggle}
              priceRange={priceRange}
              onPriceRangeChange={setPriceRange}
              onClearFilters={clearFilters}
              sortBy={sortBy}
              onSortByChange={setSortBy}
              filteredProducts={filteredProducts}
              onAddToCart={handleAddToCart}
            />
          }
        />
        <Route
          path="/product/:id"
          element={<ProductDetailsPage onAddToCart={handleAddToCart} />}
        />
        <Route
          path="/product"
          element={
            <Navigate
              to={featuredProductId ? `/product/${featuredProductId}` : '/all-products'}
              replace
            />
          }
        />
        <Route
          path="/shopping-cart"
          element={
            <CartPage
              cart={cart}
              onUpdateQuantity={handleUpdateQuantity}
              onRemoveFromCart={handleRemoveFromCart}
            />
          }
        />
        <Route
          path="/checkout"
          element={
            <CheckoutPage
              cart={cart}
              onUpdateQuantity={handleUpdateQuantity}
              onRemoveFromCart={handleRemoveFromCart}
            />
          }
        />
      </Routes>
    </div>
  );
}

function ProductListingView({
  categories,
  selectedCategories,
  onCategoryToggle,
  priceRange,
  onPriceRangeChange,
  onClearFilters,
  sortBy,
  onSortByChange,
  filteredProducts,
  onAddToCart
}) {
  return (
    <div className="container">
      <Sidebar
        categories={categories}
        selectedCategories={selectedCategories}
        onCategoryToggle={onCategoryToggle}
        priceRange={priceRange}
        onPriceRangeChange={onPriceRangeChange}
        onClearFilters={onClearFilters}
      />

      <div className="content">
        <div className="controls">
          <div className="sort-control">
            <label htmlFor="sort">Sort By:</label>
            <select
              id="sort"
              value={sortBy}
              onChange={(e) => onSortByChange(e.target.value)}
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
          <div className="product-count">
            Showing {filteredProducts.length} products
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="empty-state">
            <h2>No products found</h2>
            <p>Try adjusting your filters</p>
          </div>
        ) : (
          <div className="products-grid">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
