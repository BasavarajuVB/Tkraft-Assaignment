import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiClock, FiShoppingCart, FiSearch } from 'react-icons/fi';
import { useCart } from '../context/CartContext.jsx';
import { useDebounce } from '../hooks/useDebounce';
import { formatSearchTerm } from '../utils/validation';
import toast from 'react-hot-toast';
import data from '../data.json';
import DishCard from './DishCard';
import BottomSheet from './BottomSheet';
import Cart from './Cart';
import LoadingSpinner from './LoadingSpinner';
import './Menu.css';

const Menu = () => {
  const navigate = useNavigate();
  const { addToCart, removeFromCart, isInCart, cartState, totalItems } = useCart();
  
  const [currentTime, setCurrentTime] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('MAIN COURSE');
  const [vegFilter, setVegFilter] = useState(true);
  const [nonVegFilter, setNonVegFilter] = useState(true);
  const [bottomSheetOpen, setBottomSheetOpen] = useState(false);
  const [selectedDish, setSelectedDish] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Debounced search term for better performance
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const timeString = now.toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      });
      setCurrentTime(`${timeString} IST`);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);


  // Get unique categories from data
  const categories = [...new Set(data.map(dish => dish.mealType))];

  // Filter dishes based on search, category, and veg/non-veg filters
  const filteredDishes = data.filter(dish => {
    const formattedSearchTerm = formatSearchTerm(debouncedSearchTerm);
    const matchesSearch = formattedSearchTerm 
      ? dish.name.toLowerCase().includes(formattedSearchTerm.toLowerCase())
      : true;
    const matchesCategory = dish.mealType === selectedCategory;
    
    // If no type filters are selected, show all items
    if (!vegFilter && !nonVegFilter) {
      return matchesSearch && matchesCategory;
    }
    
    // Check if dish matches the type filters
    let matchesTypeFilter = false;
    if (vegFilter && nonVegFilter) {
      // Both filters on - show both veg and non-veg
      matchesTypeFilter = dish.type === 'VEG' || dish.type === 'NON_VEG';
    } else if (vegFilter && !nonVegFilter) {
      // Only veg filter on
      matchesTypeFilter = dish.type === 'VEG';
    } else if (!vegFilter && nonVegFilter) {
      // Only non-veg filter on
      matchesTypeFilter = dish.type === 'NON_VEG';
    }
    
    return matchesSearch && matchesCategory && matchesTypeFilter;
  });

  // Event handlers
  const handleDishToggle = (dish) => {
    try {
      if (!dish || !dish.id) {
        console.error('Invalid dish provided to handleDishToggle:', dish);
        return;
      }
      
      if (isInCart(dish.id)) {
        removeFromCart(dish.id);
        toast.success(`${dish.name} removed from cart!`);
      } else {
        addToCart(dish);
        toast.success(`${dish.name} added to cart!`);
      }
    } catch (error) {
      console.error('Error in handleDishToggle:', error);
      toast.error('Something went wrong. Please try again.');
    }
  };

  const handleReadMore = (dish) => {
    setSelectedDish(dish);
    setBottomSheetOpen(true);
  };

  const isDishSelected = (dishId) => {
    return isInCart(dishId);
  };

  // Handle search input with validation
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
  };


  return (
    <div className="menu-container">
      {/* Header */}
      <div className="header">
        <div className="header-content">
          <button type="button" className="back-btn" onClick={() => navigate('/')}>
            <FiArrowLeft />
          </button>
          <div className="time-display">
            <span>{currentTime}</span>
          </div>
          <div className="header-icons">
            <div className="signal-icon">📶</div>
            <div className="wifi-icon">📶</div>
            <div className="battery-icon">🔋</div>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="search-section">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search dish for your party......."
            value={searchTerm}
            onChange={handleSearchChange}
            aria-label="Search for dishes"
            maxLength={100}
          />
          <FiSearch className="search-icon" aria-hidden="true" />
        </div>
      </div>

      {/* Category Tabs */}
      <div className="category-tabs">
        {categories.map((category) => {
          const count = data.filter(dish => dish.mealType === category).length;
          return (
            <button
              type="button"
              key={category}
              className={`category-tab ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category} {count}
            </button>
          );
        })}
      </div>

      {/* Filter Section */}
      <div className="filter-section">
        <h3 className="filter-title">{selectedCategory} Selected ({filteredDishes.length})</h3>
        <div className="filter-toggles">
          <div className="toggle-group">
            <span className="veg-icon">🟢</span>
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={vegFilter}
                onChange={(e) => setVegFilter(e.target.checked)}
                className="toggle-checkbox"
              />
              <span className="toggle-switch"></span>
            </label>
          </div>
          <div className="toggle-group">
            <span className="non-veg-icon">🔴</span>
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={nonVegFilter}
                onChange={(e) => setNonVegFilter(e.target.checked)}
                className="toggle-checkbox"
              />
              <span className="toggle-switch"></span>
            </label>
          </div>
        </div>
      </div>

      {/* Dishes Section */}
      <div className="dishes-section">
        <h3 className="category-heading">{data[0]?.category?.name || 'North Indian'}</h3>
        <div className="dishes-grid">
          {isLoading ? (
            <LoadingSpinner message="Loading delicious dishes..." />
          ) : filteredDishes && filteredDishes.length > 0 ? (
            filteredDishes.map((dish) => (
              <DishCard
                key={dish.id}
                dish={dish}
                isSelected={isDishSelected(dish.id)}
                onToggle={() => handleDishToggle(dish)}
                onReadMore={() => handleReadMore(dish)}
              />
            ))
          ) : (
            <div className="no-results">
              <div className="no-results-icon">🍽️</div>
              <h3>No dishes found</h3>
              <p>Try adjusting your search or filters</p>
              <button 
                type="button"
                className="reset-filters-btn"
                onClick={() => {
                  setSearchTerm('');
                  setVegFilter(true);
                  setNonVegFilter(true);
                }}
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Sheet */}
      <BottomSheet
        isOpen={bottomSheetOpen}
        onClose={() => setBottomSheetOpen(false)}
        dish={selectedDish}
      />

      {/* Bottom Navigation */}
      <div className="bottom-navigation">
        <div className="total-dishes">
          <span>Total Dish Selected {totalItems}</span>
          <FiArrowLeft className="arrow-icon" />
        </div>
        <button type="button" className="continue-btn" onClick={() => setCartOpen(true)}>
          Continue
        </button>
      </div>

      {/* Cart */}
      <Cart
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
      />
    </div>
  );
};

export default Menu;
