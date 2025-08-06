import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Home.css';

const Home = () => {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Discover Hidden Gems & 
            <span className="highlight"> Manage Your Budget</span>
          </h1>
          <p className="hero-subtitle">
            Go beyond typical tourist spots. Find authentic local experiences, 
            lowkey coffee shops, and unique restaurants while staying within your budget.
          </p>
          <div className="hero-buttons">
            <Link to="/discover" className="btn btn-primary">Start Exploring</Link>
            <Link to="/budget" className="btn btn-secondary">Plan Your Budget</Link>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-card">
            <div className="card-icon">☕</div>
            <h3>Hidden Coffee Shop</h3>
            <p>Local favorite • $3-8 range</p>
            <div className="rating">⭐ 4.8 (127 reviews)</div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2 className="section-title">Why Choose TravelBuddy?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🗺️</div>
              <h3>Interactive Maps</h3>
              <p>Discover hidden gems with our interactive map featuring local favorites and authentic experiences.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💰</div>
              <h3>Smart Budget Management</h3>
              <p>Plan and track your travel expenses with intelligent budget recommendations and real-time tracking.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">👥</div>
              <h3>Personal Recommendations</h3>
              <p>Get personalized suggestions based on your preferences, budget, and travel style.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📍</div>
              <h3>Local Insights</h3>
              <p>Access insider knowledge about lowkey spots that locals love but tourists rarely find.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <h3>50,000+</h3>
              <p>Hidden Gems Discovered</p>
            </div>
            <div className="stat-item">
              <h3>$2M+</h3>
              <p>Budget Saved by Travelers</p>
            </div>
            <div className="stat-item">
              <h3>25,000+</h3>
              <p>Happy Travelers</p>
            </div>
            <div className="stat-item">
              <h3>150+</h3>
              <p>Cities Covered</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Discover Your Next Adventure?</h2>
            <p>Join thousands of travelers who've found amazing experiences while staying within budget.</p>
            <Link to="/discover" className="btn btn-primary btn-large">
              Start Your Journey
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
