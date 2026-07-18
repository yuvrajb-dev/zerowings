import React from 'react';
import { useNavigate } from 'react-router-dom';
import Tilt from './Tilt';
import './Product_Card.css';

const ProductCard = ({ id, image, category, title }) => {
  const navigate = useNavigate();

  return (
    <Tilt max={5}>
      <div className="product-card">
        <div className="product-card-image">
          <img loading="lazy" src={image} alt={title} />
        </div>
        <div className="product-card-content">
          <p className="product-category">{category}</p>
          <h3 className="product-title">{title}</h3>
          <div className="product-actions">
            <button className="btn-contact" onClick={() => navigate('/contact')}>CONTACT US</button>
            <button className="btn-know-more" onClick={() => navigate(`/product/${id}`)}>KNOW MORE</button>
          </div>
        </div>
      </div>
    </Tilt>
  );
};

export default ProductCard;
