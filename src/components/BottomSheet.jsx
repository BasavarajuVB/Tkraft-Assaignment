import React from 'react';
import { FiX, FiPlus, FiMinus } from 'react-icons/fi';
import { useCart } from '../context/CartContext.jsx';
import toast from 'react-hot-toast';
import './BottomSheet.css';

const BottomSheet = ({ isOpen, onClose, dish }) => {
  const { addToCart, removeFromCart, isInCart, getItemQuantity, getItemPrice } = useCart();

  if (!isOpen || !dish) return null;

  const handleAddToCart = () => {
    addToCart(dish);
    toast.success(`${dish.name} added to cart!`);
  };

  const handleRemoveFromCart = () => {
    removeFromCart(dish.id);
    toast.success(`${dish.name} removed from cart!`);
  };

  const handleIncrement = () => {
    addToCart(dish);
  };

  const handleDecrement = () => {
    const quantity = getItemQuantity(dish.id);
    if (quantity > 1) {
      removeFromCart(dish.id);
      addToCart(dish);
    } else {
      removeFromCart(dish.id);
    }
  };

  const isInCartItem = isInCart(dish.id);
  const quantity = getItemQuantity(dish.id);
  const price = getItemPrice(dish.mealType);

  const getEmojiForMealType = (mealType) => {
    switch (mealType) {
      case 'STARTER': return '🥗';
      case 'MAIN COURSE': return '🍛';
      case 'DESSERT': return '🍰';
      case 'SIDES': return '🍚';
      default: return '🍽️';
    }
  };

  return (
    <div className="bottom-sheet-overlay" onClick={onClose}>
      <div className="bottom-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="bottom-sheet-header">
          <button type="button" className="close-btn" onClick={onClose}>
            <FiX />
          </button>
        </div>

        <div className="bottom-sheet-content">
          <div className="dish-image-section">
            {dish.image ? (
              <img src={dish.image} alt={dish.name} className="dish-image" />
            ) : (
              <div className="dish-placeholder">
                <span className="dish-emoji">{getEmojiForMealType(dish.mealType)}</span>
              </div>
            )}
          </div>

          <div className="dish-details">
            <h2 className="dish-name">
              {dish.name}
              {dish.type === 'VEG' && <span className="veg-indicator">🌿</span>}
            </h2>
            <p className="dish-category">{dish.category.name}</p>
            <p className="dish-description">{dish.description}</p>
            
            <div className="dish-meta">
              <span className="dish-type">{dish.mealType}</span>
              <span className="dish-veg-status">{dish.type}</span>
            </div>
          </div>

          <div className="cart-controls">
            <div className="price-section">
              <span className="price-label">Price:</span>
              <span className="price-value">₹{price}</span>
            </div>

            {isInCartItem ? (
              <div className="quantity-controls">
                <button type="button" className="quantity-btn" onClick={handleDecrement}>
                  <FiMinus />
                </button>
                <span className="quantity">{quantity}</span>
                <button type="button" className="quantity-btn" onClick={handleIncrement}>
                  <FiPlus />
                </button>
              </div>
            ) : (
              <button type="button" className="add-to-cart-btn" onClick={handleAddToCart}>
                Add to Cart - ₹{price}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BottomSheet;
