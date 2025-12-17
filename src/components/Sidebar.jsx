export default function Sidebar({ 
  categories, 
  selectedCategories, 
  onCategoryToggle, 
  priceRange, 
  onPriceRangeChange, 
  onClearFilters 
}) {
  const priceOptions = [
    { value: 'all', label: 'All Prices' },
    { value: 'under50', label: 'Under $50' },
    { value: '50to100', label: '$50 - $100' },
    { value: '100to200', label: '$100 - $200' },
    { value: 'over200', label: 'Over $200' }
  ];

  return (
    <aside className="sidebar">
      <div className="filter-section">
        <h3>Categories</h3>
        {categories.map(category => (
          <div key={category} className="filter-option">
            <input
              type="checkbox"
              id={category}
              checked={selectedCategories.includes(category)}
              onChange={() => onCategoryToggle(category)}
            />
            <label htmlFor={category} style={{ textTransform: 'capitalize' }}>
              {category}
            </label>
          </div>
        ))}
      </div>

      <div className="filter-section">
        <h3>Price Range</h3>
        {priceOptions.map(option => (
          <div key={option.value} className="filter-option">
            <input
              type="radio"
              id={option.value}
              name="price"
              value={option.value}
              checked={priceRange === option.value}
              onChange={(e) => onPriceRangeChange(e.target.value)}
            />
            <label htmlFor={option.value}>{option.label}</label>
          </div>
        ))}
      </div>

      <button className="clear-filters" onClick={onClearFilters}>
        Clear All Filters
      </button>
    </aside>
  );
}
