import React from 'react';
import Tilt from './Tilt';
import LazyImage from './LazyImage';
import './ProductCard.css';

const ProductCard = ({ image, title, description }) => {
  return (
    <Tilt max={5}>
      <div className="custom-product-card">
        <div className="custom-product-card-icon-wrapper">
          <LazyImage src={image} alt={title} className="custom-product-card-icon" />
        </div>
        <h3 className="custom-product-card-title">{title}</h3>
        <p className="custom-product-card-description">{description}</p>
      </div>
    </Tilt>
  );
};

export default ProductCard;
