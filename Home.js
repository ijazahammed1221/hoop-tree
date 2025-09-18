import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import './index.css';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div>
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <div className="hero">
        <h1 className="hero-title">Hoop Tree</h1>

        {/* Main bold tagline */}
        <p className="hero-tagline">
          <strong>Build Trust. Simplify Records. Grow Your Business.</strong>
        </p>

        {/* New descriptive line */}
        <p className="hero-subdesc">
          Empowering businesses with secure, verifiable records that build
          confidence, reduce risk, and unlock growth opportunities.
        </p>

        <div className="hero-buttons">
          <button className="primary" onClick={() => navigate('/start')}>
            Get Started Today
          </button>
          <button className="secondary">
            See How It Works
          </button>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
