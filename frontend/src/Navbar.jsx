import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import './Navbar.css';
import logo from './assets/zw_logo.webp'

const navLinkClass = ({ isActive }) => `nav-link${isActive ? ' nav-link-active' : ''}`;

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMenu = () => {
    setIsMobileMenuOpen(false);
  };

  React.useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  return (
    <nav className="navbar-container">
      <div className="navbar-logo">
        <Link to="/" onClick={closeMenu}>
          <img src={logo} alt="Logo" width={250} height={50} loading="lazy" />
        </Link>
      </div>

      <button
        type="button"
        className={`hamburger ${isMobileMenuOpen ? 'active' : ''}`}
        onClick={toggleMenu}
        aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={isMobileMenuOpen}
      >
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </button>

      <ul className={`navbar-links ${isMobileMenuOpen ? 'active' : ''}`}>
        <li><NavLink to="/" className={navLinkClass} onClick={closeMenu}>HOME</NavLink></li>
        <li><NavLink to="/aboutus" className={navLinkClass} onClick={closeMenu}>ABOUT US</NavLink></li>
        <li><NavLink to="/products" className={navLinkClass} onClick={closeMenu}>PRODUCTS</NavLink></li>
        <li><NavLink to="/services" className={navLinkClass} onClick={closeMenu}>SERVICES</NavLink></li>
        <li><NavLink to="/gallery" className={navLinkClass} onClick={closeMenu}>GALLERY</NavLink></li>
        <li><NavLink to="/careers" className={navLinkClass} onClick={closeMenu}>CAREERS</NavLink></li>
        {/* <li><NavLink to="/blog" className={navLinkClass} onClick={closeMenu}>BLOG</NavLink></li> */}
        <li><NavLink to="/contact" className={navLinkClass} onClick={closeMenu}>CONTACT US</NavLink></li>
        <li><Link to="/dashboard" className="nav-link dashboard-link-special" onClick={closeMenu}>DASHBOARD</Link></li> 
      </ul>
    </nav>
  );
};

export default Navbar;
