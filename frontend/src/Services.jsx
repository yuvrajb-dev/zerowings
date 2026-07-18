import React, { useState } from 'react';
import ServiceCard from './components/ServiceCard';
import Reveal from './components/Reveal';
import './Services.css';

// Import images
import Services_Hero_1 from './assets/Services_Hero_1.webp';
import Services_Hero_2 from './assets/Services_Hero_2.webp';
import Services_Hero_3 from './assets/Services_Hero_3.webp';
import Services_Hero_4 from './assets/Services_Hero_4.webp';
import Services_Hero_5 from './assets/Services_Hero_5.webp';
import Services_Hero_6 from './assets/Services_Hero_6.webp';
import Services_Hero_7 from './assets/Services_Hero_7.webp';
import Services_Hero_8 from './assets/Services_Hero_8.webp';

const servicesData = {
  'cleaning': [
    { id: 1, image: Services_Hero_1, title: 'Building Facade Cleaning', description: 'Precision drone cleaning services for building exteriors using pressure nozzles and stabilized arms to clean glass, concrete and metal surfaces at heights without scaffolding.' },
    { id: 2, image: Services_Hero_2, title: 'Wind Turbine Maintenance', description: 'Advanced drone mounted tools for cleaning turbine blades with integrated visual sensors for damage detection and fast turnaround maintenance.' },
    { id: 3, image: Services_Hero_3, title: 'Solar Panel Cleaning', description: 'Water efficient drone cleaning using fine water mist or soft jets to remove dust and maintain maximum panel output without causing damage, ideal for arid and coastal locations.' },
  ],
  'surveillance': [
    { id: 4, image: Services_Hero_4, title: 'Area Monitoring', description: 'Rapid drone deployment for emergency operations with thermal imaging and real time situational awareness capabilities for disaster management and safety support.' },
    { id: 5, image: Services_Hero_5, title: 'Security Patrol', description: 'Comprehensive surveillance of coastal areas and maritime infrastructure with high resolution imaging and long range monitoring capabilities for security and environmental monitoring.' },
    { id: 6, image: Services_Hero_6, title: 'Infrastructure Monitoring', description: 'Continuous monitoring of critical infrastructure including bridges, power lines, pipelines and rail networks for structural integrity and maintenance planning.' },
  ],
  'education': [
    { id: 7, image: Services_Hero_7, title: 'Young Aviators Lab', description: 'Young Aviators Lab by Zerowings Aerospace is a structured, hands on workshop that introduces school students to drones and aviation. Students build and fly real drones while learning core STEM concepts in a safe, supervised environment, fostering curiosity, practical skills and early exposure to aerospace technology.' },
    { id: 8, image: Services_Hero_8, title: 'Technical Workshop', description: 'Comprehensive training for professionals in drone operations, maintenance and applications across various industries with certification programs.' },
  ]
};

const tabs = [
  { id: 'cleaning', label: 'Cleaning & Maintenance' },
  { id: 'surveillance', label: 'Surveillance & Monitoring' },
  { id: 'education', label: 'Education & Training' },
];

const Services = () => {
  const [activeTab, setActiveTab] = useState('cleaning');
  const [flippedCardId, setFlippedCardId] = useState(null);

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setFlippedCardId(null);
  };

  const handleFlip = (id) => {
    setFlippedCardId(flippedCardId === id ? null : id);
  };

  return (
    <section id="services" className="section">
      <div className="services-container">
        <Reveal className="services-header" splitTitle>
          <h2 className="services-title-text">
            <span className="text-cyan">OUR </span>
            <span className="text-orange">SERVICES</span>
          </h2>
          <p className="services-subtitle">Comprehensive drone solutions for diverse applications</p>
        </Reveal>
        
        <div className="services-navbar">
          {tabs.map(tab => (
            <button 
              key={tab.id}
              className={`service-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => handleTabChange(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <Reveal key={activeTab} className="services-grid" stagger={0.1} y={30}>
          {servicesData[activeTab].map(service => (
            <ServiceCard
              key={service.id}
              image={service.image}
              title={service.title}
              description={service.description}
              isFlipped={flippedCardId === service.id}
              onFlip={() => handleFlip(service.id)}
            />
          ))}
        </Reveal>
      </div>
    </section>
  );
};

export default Services;