import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiClock, FiShoppingCart } from 'react-icons/fi';
import './HomePage.css';

const HomePage = () => {
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState('');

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

  const handleOrderNow = () => {
    navigate('/menu');
  };


  return (
    <div className="homepage">
      {/* Header */}
      <div className="header">
        <div className="header-content">
          <div className="time-display">
            <FiClock className="clock-icon" />
            <span>{currentTime}</span>
          </div>
          <h1 className="app-title">FoodieHub</h1>
          <div className="cart-icon">
            <FiShoppingCart />
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-content">
          <h2 className="hero-title">Delicious Food Delivered to Your Door</h2>
          <p className="hero-subtitle">Order from the best restaurants in your city</p>
          <button type="button" className="order-now-btn" onClick={handleOrderNow}>
            Order Now
          </button>
        </div>
        <div className="hero-image">
          <div className="food-illustration">🍽️</div>
        </div>
      </div>



      {/* Footer */}
      <div className="footer">
        <p>&copy; 2024 FoodieHub. All rights reserved.</p>
      </div>
    </div>
  );
};

export default HomePage;
