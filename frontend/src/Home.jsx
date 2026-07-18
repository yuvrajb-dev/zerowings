import React from 'react';
import { useNavigate } from 'react-router-dom';
import SEO from './components/SEO';
import './Home.css';
import product1 from './assets/Hero_Product-1.webp';
import product2 from './assets/Hero_Product-2.webp';
import product3 from './assets/Hero_Product-3.webp';
import product4 from './assets/Hero_Product-4.webp';
import collab1 from './assets/Collab_1.webp';
import collab2 from './assets/Collab_2.webp';
import collab3 from './assets/Collab_3.webp';
import collab4 from './assets/Collab_4.webp';

import ProductCard from './components/ProductCard';
import LazyImage from './components/LazyImage';
import VideoScrollytelling from './components/VideoScrollytelling';
import { HOME_DESKTOP_VIDEO, HOME_MOBILE_VIDEO } from './utils/homeVideos';
import Reveal from './components/Reveal';
import Magnetic from './components/Magnetic';
import Tilt from './components/Tilt';
import heroCard1 from './assets/Home_Mini_Hero/Hero_Card_1.webp';
import heroCard2 from './assets/Home_Mini_Hero/Hero_Card_2.webp';
import heroCard3 from './assets/Home_Mini_Hero/Hero_Card_3.webp';
import heroCard4 from './assets/Home_Mini_Hero/Hero_Card_4.webp';

const collabLogos = [
  { src: collab1, alt: 'Collaboration 1' },
  { src: collab2, alt: 'Collaboration 2' },
  { src: collab3, alt: 'Collaboration 3' },
  { src: collab4, alt: 'Collaboration 4' },
];

// Repeated so one marquee group is always wider than the viewport (no blank space while looping)
const marqueeLogos = [...collabLogos, ...collabLogos, ...collabLogos];

const Home = () => {
  const navigate = useNavigate();

  const uavSystems = [
    {
      id: 1,
      image: heroCard1,
      title: 'Defense & Surveillance',
      description: 'High-performance drones for real-time intelligence and mission-critical operations.',
      route: '/products'
    },
    {
      id: 2,
      image: heroCard2,
      title: 'Mapping & Surveying',
      description: 'Precision mapping with advanced sensors and autonomous flight.',
      route: '/products'
    },
    {
      id: 3,
      image: heroCard3,
      title: 'Logistics & Delivery',
      description: 'Efficient, reliable, and scalable drone delivery solutions.',
      route: '/products'
    },
    {
      id: 4,
      image: heroCard4,
      title: 'Custom Solutions',
      description: 'Built to meet your unique mission requirements.',
      route: '/products'
    }
  ];

  const products = [
    { id: 1, image: product1, name: 'Surveillance Drone System 1' },
    { id: 4, image: product2, name: 'Smart Drone Solution 2' },
    { id: 2, image: product3, name: 'Aerospace Drone Technology 3' },
    { id: 3, image: product4, name: 'Advanced Surveillance Drone 4' },
  ];

  const handleProductHover = (id) => {
    import('./utils/videoCache').then(({ acquireVideo }) => {
      const folderId = [1, 2, 3, 4].includes(Number(id)) ? id : 1;
      const isMobile = window.innerWidth <= 768;
      const videoSrc = isMobile
        ? `/Mobile_Res_Product/Product_Res_${folderId}.mp4`
        : `/Desktop_View_Product/Desktop_Product_${folderId}.mp4`;
      
      acquireVideo(videoSrc).catch(() => {});
    });
  };

  const handleProductClick = (id) => {
    navigate(`/product/${id}`);
  };

  // Cinematic captions synced to the hero scroll-video (additive overlays only)
  const heroCaptions = [
    { start: 0.04, end: 0.3, kicker: 'ZEROWINGS AEROSPACE', title: 'Engineering the Future', text: 'of Aerial Innovation', align: 'left' },
    { start: 0.4, end: 0.64, title: 'Defense. Surveillance.\nMapping. Logistics.', align: 'right' },
    { start: 0.74, end: 0.96, title: 'Built for Performance.', text: 'Designed for the future.', align: 'center' },
  ];

  return (
    <div className="home-container">
      <SEO 
        title="Home | Futuristic Aerospace & Drone Innovation" 
        description="Zerowings Aerospace is a leading Indian drone startup specializing in smart surveillance drones, futuristic aerospace technology, and AI-driven drone solutions."
        url="/"
      />
      <section className="new-hero-section">
        <VideoScrollytelling
          desktopVideo={HOME_DESKTOP_VIDEO}
          mobileVideo={HOME_MOBILE_VIDEO}
          captions={heroCaptions}
        />
        <Reveal className="hero-content-block" blur>
          <span className="hero-kicker"><span className="hero-kicker-dot"></span>ZEROWINGS AEROSPACE</span>
          <h1 className="hero-main-title">Engineering the Future<br />of Aerial Innovation</h1>
          <p className="hero-description">
            Advanced drone systems for defense, surveillance, mapping, and logistics.<br />
            Built for performance. Designed for the future.
          </p>
          <Magnetic>
            <button className="hero-cta-btn" onClick={() => navigate('/products')}>
              Explore Our Solutions <span className="cta-arrow">&gt;</span>
            </button>
          </Magnetic>
        </Reveal>
      </section>

      <section className="uav-systems-section">
        <Reveal className="uav-systems-header" splitTitle>
          <p className="uav-subtitle">BUILT FOR EXCELLENCE</p>
          <h2 className="uav-title">Advanced Systems</h2>
        </Reveal>
        <Reveal className="uav-systems-grid" stagger={0.12}>
          {uavSystems.map(system => (
            <ProductCard
              key={system.id}
              image={system.image}
              title={system.title}
              description={system.description}
              route={system.route}
            />
          ))}
        </Reveal>
      </section>


      {/* Products Section */}
      <section className="products-section1">
        <Reveal className="products-header1" splitTitle>
          <p className="products-subtitle1">INNOVATIVE FLIGHT TECHNOLOGIES</p>
          <h2 className="products-title1">Our Featured Drone Fleet</h2>
        </Reveal>
        <Reveal className="products-grid1" stagger={0.12}>
          {products.map(product => (
            <Tilt key={product.id} max={5}>
              <div
                className="product-card1"
                onClick={() => handleProductClick(product.id)}
                onMouseEnter={() => handleProductHover(product.id)}
                style={{ cursor: 'pointer' }}
              >
                <LazyImage src={product.image} alt={product.name} className="product-image1" />
                <div className="product-overlay1">
                  <span className="know-more-btn1">Know More</span>
                </div>
              </div>
            </Tilt>
          ))}
        </Reveal>
      </section>

      <footer className="home-footer">
        <Reveal className="home-footer-header">
          <p className="footer-subtitle">TRUSTED BY INDUSTRY  </p>
          <h2 className="footer-title">Our Collaborations</h2>
        </Reveal>
        <div className="logo-marquee" aria-label="Collaboration partner logos">
          <div className="logo-marquee-track">
            {[0, 1].map((copy) => (
              <div className="logo-marquee-group" key={copy} aria-hidden={copy === 1}>
                {marqueeLogos.map((logo, i) => (
                  <LazyImage
                    key={`${copy}-${i}`}
                    src={logo.src}
                    alt={copy === 0 ? logo.alt : ''}
                    className="collab-logo"
                    draggable="false"
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;