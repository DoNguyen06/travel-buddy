import React from 'react';
import '../styles/Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>TravelBuddy</h3>
            <p>Discover hidden gems and manage your travel budget like a pro.</p>
          </div>
          <div className="footer-section">
            <h4>Features</h4>
            <ul>
              <li>Hidden Gems Discovery</li>
              <li>Budget Management</li>
              <li>Personal Recommendations</li>
              <li>Interactive Maps</li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Support</h4>
            <ul>
              <li>Help Center</li>
              <li>Contact Us</li>
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 TravelBuddy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
