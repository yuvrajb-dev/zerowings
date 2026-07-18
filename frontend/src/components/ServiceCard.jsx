import React from 'react';
import './ServiceCard.css';

const ServiceCard = ({ image, title, description, isFlipped, onFlip }) => {
  return (
    <div className="service-card-container" onClick={onFlip}>
      <div className={`service-card-inner ${isFlipped ? 'is-flipped' : ''}`}>
        {/* Front Side */}
        <div className="service-card-front">
          <img loading="lazy" src={image} alt={title} className="service-card-img" />
          <div className="service-card-title-overlay">
            <h3>{title}</h3>
          </div>
        </div>

        {/* Back Side */}
        <div className="service-card-back">
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
