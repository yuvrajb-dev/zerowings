import React from 'react';
import './AboutCard.css';

const AboutCard = ({ icon, title, description, colorClass }) => {
  return (
    <div className={`about-card ${colorClass}`}>
      <div className="about-card-icon-wrapper">
        <img loading="lazy" src={icon} alt={`${title} Icon`} className="about-card-icon" />
      </div>
      <h3 className="about-card-title">{title}</h3>
      <div className="about-card-divider"></div>
      <p className="about-card-description">{description}</p>
    </div>
  );
};

export default AboutCard;
