import React from 'react';
import ProductCard from './components/Product_Card';
import Reveal from './components/Reveal';
import './Products.css';
import product1 from './assets/Product_Card1.webp'
import product2 from './assets/Product_Card2.webp'
import product3 from './assets/Product_Card3.webp'
import product4 from './assets/Product_Card4.webp'
import product5 from './assets/Product_Card1.webp'

const Products = () => {
  return (
    <section id="products" className="section">
      <Reveal className="products-header" splitTitle>
        <h2 className="products-title-text">
          <span className="text-cyan">OUR </span>
          <span className="text-orange">PRODUCTS</span>
        </h2>
        <p className="products-subtitle">Discover our complete range of innovative drones</p>
      </Reveal>
      <Reveal className="products-grid" stagger={0.1}>
        <ProductCard 
          id={1}
          image={product1} 
          category="Autonomous Drone Cleaning System for Building Facades" 
          title="Facade Cleaning Drone" 
        />
        <ProductCard 
          id={2}
          image={product2} 
          category="Autonomous Quadplane for Ship-Based Operations" 
          title="Moving Platform VTOL" 
        />
        <ProductCard 
          id={3}
          image={product3} 
          category="Advanced Thermal Imaging for Enhanced Surveillance" 
          title="Thermal Inspector Drone" 
        />
        <ProductCard 
          id={4}
          image={product4} 
          category="Autonomous Drone-in-a-Box System" 
          title="Zerowings Dock" 
        />
        <ProductCard 
          id={5}
          image={product5} 
          category="Autonomous Drone Cleaning System for Solar Panels" 
          title="ZW SolarWash"
        />
      </Reveal>
    </section>
  );
};

export default Products;