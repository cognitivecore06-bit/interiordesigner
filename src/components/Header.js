import React, { useState, useEffect } from 'react';
import '../styles/header.css';
import logo from '../assets/logo1.png';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getHeaderClass = () => {
    let classes = 'header';
    if (isScrolled) classes += ' header-scrolled';
    else if (isHovered) classes += ' header-hovered';
    else classes += ' header-initial';
    return classes;
  };

  return (
    <header
      className={getHeaderClass()}
      onMouseEnter={() => !isScrolled && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="header-background"></div>

      <div className="header-container">
        <a href="#home" className="header-logo">
          <img src={logo} alt="SJ Interior Studio" className="logo-image" />
          <h1 className="logo-text">SJ INTERIOR STUDIO</h1>
        </a>

        <nav className="header-nav">
          <a href="#design-services" className="nav-item">DESIGN SERVICES</a>

          <div className="nav-item nav-dropdown">
            <span className="nav-link">DESIGN PORTFOLIO</span>
            <svg className="dropdown-icon" width="10" height="6" viewBox="0 0 10 6">
              <path d="M5 6L0 0h10L5 6z" />
            </svg>
            <div className="dropdown-menu">
              <a href="#residential">Residential</a>
              <a href="#commercial">Commercial</a>
              <a href="#hospitality">Hospitality</a>
            </div>
          </div>

          <div className="nav-item nav-dropdown">
            <span className="nav-link">BY LOCATIONS</span>
            <svg className="dropdown-icon" width="10" height="6" viewBox="0 0 10 6">
              <path d="M5 6L0 0h10L5 6z" />
            </svg>
            <div className="dropdown-menu">
              <a href="#miami">Ambernath</a>
              <a href="#palm-beach">Thane</a>
              <a href="#ft-lauderdale">Badlapur</a>
              <a href="#sunny-isles">Kalyan</a>
              <a href="#all-locations">All Locations</a>
            </div>
          </div>

          <div className="nav-item nav-dropdown">
            <span className="nav-link">ABOUT US</span>
            <svg className="dropdown-icon" width="10" height="6" viewBox="0 0 10 6">
              <path d="M5 6L0 0h10L5 6z" />
            </svg>
            <div className="dropdown-menu">
              <a href="#our-story">Our Story</a>
              <a href="#team">Team</a>
              <a href="#awards">Awards</a>
            </div>
          </div>

          <a href="#testimonials" className="nav-item">TESTIMONIALS</a>
          <a href="#blog" className="nav-item">JOURNAL</a>
          <a href="#contact" className="nav-item">CONTACT</a>

          <button className="search-button" aria-label="Search">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
