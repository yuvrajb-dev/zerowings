import React from 'react';
import './AboutUs.css';
import aboutVideo from './assets/About_Vid_HERO.mp4';
import SEO from './components/SEO';
import AboutCard from './components/AboutCard';
import Reveal from './components/Reveal';
import aboutVisIcon from './assets/About_Vis.webp';
import aboutMisIcon from './assets/About_Mis.webp';

function AboutUs() {
  return (
    <div className="aboutus-page">
      <SEO 
        title="About Us | Zerowings Aerospace" 
        description="Learn more about Zerowings Aerospace, our mission, and our team."
        url="/aboutus"
      />
      
      {/* Hero Section with Video */}
      <div className="aboutus-container">
        {/* Full Screen Video Background */}
        <video 
          className="aboutus-video-bg" 
          src={aboutVideo} 
          autoPlay 
          loop 
          muted 
          playsInline 
        />

        {/* Gradient Overlay from bottom */}
        <div className="aboutus-gradient-overlay" />

        {/* Content overlay on top of the video */}
        <div className="aboutus-content">
          <h1 className="aboutus-title">Our Story, Vision, and Values</h1>
          <p className="aboutus-subtitle">
            Learn about our commitment to excellence, innovation, and the principles that guide our work every day.
          </p>
        </div>
      </div>

      {/* White details section below */}
      <div className="aboutus-details-section">
        <Reveal className="aboutus-details-content" splitTitle>
          <h2>About Us</h2>
          <p>
            Zerowings Aerospace is an Indian deep tech company focused on research, development and manufacturing of advanced unmanned aerial systems. We design and build mission ready drones for surveillance, industrial automation, maritime operations and defence applications including solutions aligned for the Indian Coast Guard and national security forces
          </p>
          <p>
            Our work spans autonomous navigation, long-range communication, moving platform operations, sensor integrated drones and rugged airframes engineered for real world environments. From coastal surveillance and ship borne operations to industrial inspection and automated maintenance, our platforms are developed through in house R&D, field testing and continuous system optimization.
          </p>
          <p>
            With strong expertise in aerostructures, avionics, control systems, and embedded intelligence, Zerowings Aerospace delivers indigenous drone solutions that are reliable, scalable and compliant with Indian regulations. We combine advanced engineering with practical deployment experience to address complex operational challenges across land, sea and industrial infrastructure.
          </p>
          <p>
            Driven by the vision of strengthening India's self reliance in aerospace technology, Zerowings Aerospace is committed to building next generation unmanned systems that enhance safety, efficiency and operational capability across civilian and defence sectors
          </p>
        </Reveal>
      </div>


      {/* Vision & Mission Section */}
      <div className="aboutus-mission-vision-container">
        <Reveal className="aboutus-cards-wrapper" stagger={0.15}>
          <AboutCard 
            icon={aboutVisIcon}
            title="VISION"
            colorClass="vision"
            description="Become India's go to provider for industrial drone automation. Starting with infrastructure cleaning and expanding into multi role applications, we're committed to reshaping how industries handle risky, repetitive and dirty jobs autonomously, affordably, safely."
          />
          <AboutCard 
            icon={aboutMisIcon}
            title="MISSION"
            colorClass="mission"
            description="Zerowings Aerospace is an early stage deeptech startup building industrial grade drones for high risk jobs. Founded with the mission to eliminate human risk in hazardous environments, we engineer intelligent aerial systems that combine robust hardware, precision control and mission adaptability."
          />
        </Reveal>
      </div>
    </div>
  );
}

export default AboutUs;
