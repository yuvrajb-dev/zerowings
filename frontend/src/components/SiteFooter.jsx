import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Mail, Phone, ArrowUpRight } from 'lucide-react';
import logo from '../assets/zw_logo.webp';
import LazyImage from './LazyImage';
import './SiteFooter.css';

// Global premium footer â€” reuses the site's existing routes and the
// contact details already published on the Contact page.
const SiteFooter = () => {
  return (
    <footer className="site-footer">
      <div className="site-footer-glow" aria-hidden="true"></div>

      <div className="site-footer-inner">
        <div className="site-footer-brand">
          <Link to="/" className="site-footer-logo-link">
            <LazyImage src={logo} alt="Zerowings Aerospace" className="site-footer-logo" />
          </Link>
          <p className="site-footer-tagline">
            Advanced drone systems for defense, surveillance, mapping and logistics.
            Built for performance. Designed for the future.
          </p>
          <a
            className="site-footer-social"
            href="https://in.linkedin.com/company/zerowingsaero"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Zerowings Aerospace on LinkedIn"
          >
            <span>LinkedIn</span>
            <ArrowUpRight size={16} />
          </a>
        </div>

        <nav className="site-footer-col" aria-label="Footer navigation">
          <h3 className="site-footer-heading">Explore</h3>
          <Link to="/" className="site-footer-link">Home</Link>
          <Link to="/aboutus" className="site-footer-link">About Us</Link>
          <Link to="/products" className="site-footer-link">Products</Link>
          <Link to="/services" className="site-footer-link">Services</Link>
          <Link to="/gallery" className="site-footer-link">Gallery</Link>
          <Link to="/contact" className="site-footer-link">Contact Us</Link>
        </nav>

        <div className="site-footer-col">
          <h3 className="site-footer-heading">Contact</h3>
          <div className="site-footer-contact-item">
            <MapPin size={16} />
            <span>SIEMENS Center of Excellence, NIT Trichy, Tamil Nadu</span>
          </div>
          <a href="mailto:sales@zerowingsaero.com" className="site-footer-contact-item site-footer-link">
            <Mail size={16} />
            <span>sales@zerowingsaero.com</span>
          </a>
          <a href="tel:+919150402987" className="site-footer-contact-item site-footer-link">
            <Phone size={16} />
            <span>+91 9150402987</span>
          </a>
        </div>
      </div>

      <div className="site-footer-bottom">
        <span>© {new Date().getFullYear()} Zerowings Aerospace. All rights reserved.</span>
        <span className="site-footer-made">Engineered in India</span>
      </div>
    </footer>
  );
};

export default SiteFooter;
