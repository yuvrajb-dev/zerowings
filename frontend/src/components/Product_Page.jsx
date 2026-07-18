import React from 'react';
import { useNavigate } from 'react-router-dom';
import VideoScrollytelling from './VideoScrollytelling';
import Reveal from './Reveal';
import Magnetic from './Magnetic';
import './Product_Page.css';

const ProductPage = ({ 
  title, 
  subtitle, 
  desktopVideo, 
  mobileVideo,
  overviewText, 
  featuresText, 
  specificationsText, 
  performanceText
}) => {
  const navigate = useNavigate();

  // Opening caption over the scroll-video, reusing the product's existing copy
  const productCaptions = [
    { start: 0.03, end: 0.28, kicker: 'ZEROWINGS AEROSPACE', title, text: subtitle, align: 'left' },
  ];

  return (
    <div className="product-scrollytelling-main">
      <VideoScrollytelling
        desktopVideo={desktopVideo}
        mobileVideo={mobileVideo}
        captions={productCaptions}
      />

      <div className="product-details-container">
        <Reveal className="product-details-header" blur>
          <h1 className="details-title">{title}</h1>
          <p className="details-subtitle">{subtitle}</p>
          <Magnetic>
            <button className="btn-contact-light" onClick={() => navigate('/contact')}>CONTACT US</button>
          </Magnetic>
        </Reveal>

        <Reveal splitTitle>
          <h2 className="details-heading">Product Details</h2>
        </Reveal>
        <Reveal className="collapsibles-wrapper" y={30}>
            <details className="detail-collapsible" open>
                <summary>Overview</summary>
                <div className="collapsible-content">
                    <p style={{ whiteSpace: 'pre-line' }}>{overviewText}</p>
                </div>
            </details>
            <details className="detail-collapsible">
                <summary>Features</summary>
                <div className="collapsible-content">
                    <p style={{ whiteSpace: 'pre-line' }}>{featuresText}</p>
                </div>
            </details>
            <details className="detail-collapsible">
                <summary>Specifications</summary>
                <div className="collapsible-content">
                    <p style={{ whiteSpace: 'pre-line' }}>{specificationsText}</p>
                </div>
            </details>
            <details className="detail-collapsible">
                <summary>Performance</summary>
                <div className="collapsible-content">
                    <p style={{ whiteSpace: 'pre-line' }}>{performanceText}</p>
                </div>
            </details>
        </Reveal>
      </div>
    </div>
  );
};

export default ProductPage;
