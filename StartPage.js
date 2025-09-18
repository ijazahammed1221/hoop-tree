import React from 'react';
import Header from './Header';
import Footer from './Footer';
import './index.css';

export default function StartPage() {
  return (
    <div className="start-page">
      {/* Header */}
      <Header />

      {/* Main heading */}
      <h1 className="hero-title">
        From Records To Trust in Three Simple Steps
      </h1>

      {/* Steps section */}
      <div className="steps-container">
        <div className="step">
          <h2 className="hero-tagline">Verify Once, Use Everywhere</h2>
          <p className="hero-subdesc">
            Connect your Business or Property through Hoop Tree. We securely verify payments, agreements, and records so you never have to prove the same thing twice.
          </p>
        </div>

        <div className="step">
          <h2 className="hero-tagline">Earn Your Trust Badge</h2>
          <p className="hero-subdesc">
            Your reliability is turned into a digital badge that represents your history of trust. This badge is your reputation, always visible and always up to date.
          </p>
        </div>

        <div className="step">
          <h2 className="hero-tagline">Unlock New Opportunities</h2>
          <p className="hero-subdesc">
            Use your verified records and trust badge to win new clients, attract partners, or secure rental with confidence. Trust becomes your passport for growth.
          </p>
        </div>
      </div>

      {/* Closing line */}
      <p className="closing-line">
        With Hoop Tree your records aren't data — they're your key to credibility and growth.
      </p>

      {/* Footer */}
      <Footer />
    </div>
  );
}
