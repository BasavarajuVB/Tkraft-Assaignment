import React from 'react';
import './DishCard.css';

const DishCard = ({ dish, isSelected, onToggle, onReadMore }) => {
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
    <article className={`dish-card ${isSelected ? 'selected' : ''}`} role="article" aria-labelledby={`dish-name-${dish.id}`}>
      <div className="dish-content">
        <div className="dish-info">
          <h4 className="dish-name" id={`dish-name-${dish.id}`}>
            {dish.name}
            <span 
              className={`type-indicator ${dish.type === 'VEG' ? 'veg' : 'non-veg'}`}
              aria-label={`${dish.type === 'VEG' ? 'Vegetarian' : 'Non-vegetarian'} dish`}
              role="img"
            >
              {dish.type === 'VEG' ? '🟢' : '🔴'}
            </span>
          </h4>
          <p className="dish-description">
            {dish.description.length > 50 
              ? `${dish.description.substring(0, 50)}.... Read more` 
              : dish.description
            }
          </p>
          <button 
            type="button"
            className="ingredient-btn" 
            onClick={onReadMore}
            aria-label={`View ingredients for ${dish.name}`}
          >
            👜 Ingredient
          </button>
        </div>

        <div className="dish-image-section">
          <div className="dish-image-container">
            {dish.image ? (
              <img 
                src={dish.image} 
                alt={`${dish.name} - ${dish.description.substring(0, 50)}`} 
                className="dish-image"
                loading="lazy"
              />
            ) : (
              <div className="dish-placeholder" role="img" aria-label={`${dish.mealType} dish`}>
                <span className="dish-emoji">{getEmojiForMealType(dish.mealType)}</span>
              </div>
            )}
          </div>
          <button 
            type="button"
            className={`add-btn ${isSelected ? 'remove' : 'add'}`}
            onClick={onToggle}
            aria-label={`${isSelected ? 'Remove' : 'Add'} ${dish.name} to cart`}
            aria-pressed={isSelected}
          >
            {isSelected ? 'Remove' : 'Add +'}
          </button>
        </div>
      </div>
    </article>
  );
};

export default DishCard;
