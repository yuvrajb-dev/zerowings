import React from 'react';
import { Clock, Calendar, ArrowRight } from 'lucide-react';
import './ArticleCard.css';

const ArticleCard = ({ image, title, description, date, readTime }) => {
  return (
    <div className="article-card">
      <div className="article-card-image-wrapper">
        <img loading="lazy" src={image} alt={title} className="article-card-image" />
      </div>
      <div className="article-card-content">
        <h3 className="article-card-title">{title}</h3>
        <p className="article-card-description">{description}</p>
        <div className="article-card-footer">
          <div className="article-card-meta-group">
            <div className="article-card-meta">
              <Calendar size={14} className="meta-icon" />
              <span>{date}</span>
            </div>
            <span className="meta-dot">•</span>
            <div className="article-card-meta">
              <Clock size={14} className="meta-icon" />
              <span>{readTime}</span>
            </div>
          </div>
          <div className="article-card-read-link">
            <span>Read</span>
            <ArrowRight size={14} className="read-icon" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArticleCard;
