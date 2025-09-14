import React from 'react';
import { FiX, FiPlus, FiMinus, FiShoppingBag } from 'react-icons/fi';
import { useCart } from '../context/CartContext.jsx';
import './Cart.css';

const Cart = ({ isOpen, onClose }) => {
  const { 
    cartState, 
    incrementQuantity, 
    decrementQuantity, 
    removeFromCart, 
    clearCart, 
    totalItems, 
    totalAmount,
    getItemPrice 
  } = useCart();

  if (!isOpen) return null;

  const deliveryFee = totalAmount > 500 ? 0 : 50;
  const finalTotal = totalAmount + deliveryFee;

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
    <div className="cart-overlay" onClick={onClose}>
      <div className="cart-panel" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h2>Shopping Cart</h2>
          <button type="button" className="close-btn" onClick={onClose}>
            <FiX />
          </button>
        </div>

        {cartState.items.length === 0 ? (
          <div className="empty-cart">
            <FiShoppingBag className="empty-cart-icon" />
            <h3>Your cart is empty</h3>
            <p>Add some delicious items to get started!</p>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cartState.items.map((item) => (
                <div key={item.id} className="cart-item">
                  <div className="item-image">
                    {item.image ? (
                      <img src={item.image} alt={item.name} />
                    ) : (
                      <div className="item-placeholder">
                        <span className="item-emoji">{getEmojiForMealType(item.mealType)}</span>
                      </div>
                    )}
                  </div>

                  <div className="item-details">
                    <h4 className="item-name">{item.name}</h4>
                    <p className="item-category">{item.category.name}</p>
                    <div className="item-price">₹{getItemPrice(item.mealType)}</div>
                  </div>

                  <div className="item-controls">
                    <div className="quantity-controls">
                      <button 
                        type="button"
                        className="quantity-btn"
                        onClick={() => decrementQuantity(item.id)}
                      >
                        <FiMinus />
                      </button>
                      <span className="quantity">{item.quantity}</span>
                      <button 
                        type="button"
                        className="quantity-btn"
                        onClick={() => incrementQuantity(item.id)}
                      >
                        <FiPlus />
                      </button>
                    </div>
                    <button 
                      type="button"
                      className="remove-btn"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <div className="summary-row">
                <span>Subtotal ({totalItems} items)</span>
                <span>₹{totalAmount}</span>
              </div>
              {deliveryFee > 0 && (
                <div className="summary-row">
                  <span>Delivery Fee</span>
                  <span>₹{deliveryFee}</span>
                </div>
              )}
              <div className="summary-row total">
                <span>Total</span>
                <span>₹{finalTotal}</span>
              </div>
            </div>

            <div className="cart-actions">
              <button type="button" className="clear-cart-btn" onClick={clearCart}>
                Clear Cart
              </button>
               <button type="button" className="checkout-btn">
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;
