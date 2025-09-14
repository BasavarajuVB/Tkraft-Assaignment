import React, { createContext, useContext, useReducer } from 'react';

const CartContext = createContext();

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TO_CART':
      const existingItem = state.items.find(item => item.id === action.payload.id);
      if (existingItem) {
        return {
          ...state,
          items: state.items.map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        };
      }
      return {
        ...state,
        items: [...state.items, { ...action.payload, quantity: 1 }]
      };
    
    case 'REMOVE_FROM_CART':
      return {
        ...state,
        items: state.items.filter(item => item.id !== action.payload)
      };
    
    case 'INCREMENT_QUANTITY':
      return {
        ...state,
        items: state.items.map(item =>
          item.id === action.payload
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      };
    
    case 'DECREMENT_QUANTITY':
      return {
        ...state,
        items: state.items.map(item =>
          item.id === action.payload
            ? { ...item, quantity: Math.max(0, item.quantity - 1) }
            : item
        ).filter(item => item.quantity > 0)
      };
    
    case 'CLEAR_CART':
      return {
        ...state,
        items: []
      };
    
    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const [cartState, dispatch] = useReducer(cartReducer, { items: [] });

  const addToCart = (item) => {
    if (!item || !item.id) {
      console.error('Invalid item provided to addToCart:', item);
      return;
    }
    dispatch({ type: 'ADD_TO_CART', payload: item });
  };

  const removeFromCart = (itemId) => {
    if (!itemId) {
      console.error('Invalid itemId provided to removeFromCart:', itemId);
      return;
    }
    dispatch({ type: 'REMOVE_FROM_CART', payload: itemId });
  };

  const incrementQuantity = (itemId) => {
    dispatch({ type: 'INCREMENT_QUANTITY', payload: itemId });
  };

  const decrementQuantity = (itemId) => {
    dispatch({ type: 'DECREMENT_QUANTITY', payload: itemId });
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const isInCart = (itemId) => {
    return cartState.items.some(item => item.id === itemId);
  };

  const getItemQuantity = (itemId) => {
    const item = cartState.items.find(item => item.id === itemId);
    return item ? item.quantity : 0;
  };

  const getItemPrice = (mealType) => {
    const prices = {
      'STARTER': 120,
      'MAIN COURSE': 250,
      'DESSERT': 80,
      'SIDES': 60
    };
    return prices[mealType] || 200;
  };

  // Calculate totals
  const totalItems = cartState.items.reduce((total, item) => total + item.quantity, 0);
  
  const totalAmount = cartState.items.reduce((total, item) => {
    const price = getItemPrice(item.mealType);
    return total + (price * item.quantity);
  }, 0);

  const value = {
    cartState,
    addToCart,
    removeFromCart,
    incrementQuantity,
    decrementQuantity,
    clearCart,
    isInCart,
    getItemQuantity,
    totalItems,
    totalAmount,
    getItemPrice
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};