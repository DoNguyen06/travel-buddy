import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../styles/Navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const isActive = (path) => {
    return location.pathname === path ? 'nav-link active' : 'nav-link';
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <span className="logo-icon">✈️</span>
          TravelBuddy
        </Link>

        <div className={isMenuOpen ? 'nav-menu active' : 'nav-menu'}>
          <Link to="/" className={isActive('/')} onClick={toggleMenu}>
            Home
          </Link>
          <Link to="/discover" className={isActive('/discover')} onClick={toggleMenu}>
            Discover
          </Link>
          <Link to="/budget" className={isActive('/budget')} onClick={toggleMenu}>
            Budget Planner
          </Link>
          <Link to="/profile" className={isActive('/profile')} onClick={toggleMenu}>
            Profile
          </Link>
        </div>

        <div className="nav-toggle" onClick={toggleMenu}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
