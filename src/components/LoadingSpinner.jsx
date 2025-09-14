import React from 'react';
import './LoadingSpinner.css';

const LoadingSpinner = ({ message = "Loading delicious food..." }) => {
  return (
    <div className="loading-container">
      <div className="loading-spinner">
        <div className="spinner"></div>
        <div className="food-emoji">🍽️</div>
      </div>
      <p className="loading-message">{message}</p>
    </div>
  );
};

export default LoadingSpinner;
