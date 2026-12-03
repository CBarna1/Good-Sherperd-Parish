// src/components/Hero.jsx
import React from 'react';

export default function Hero() {
  return (
    <div className="hero">
      <div className="container">
        <h1>Renew the Fold</h1>
        <div className="tagline">68 years of faith. One home worth renewing.</div>
        <div>
          <span className="hashtag">#RenewTheFold</span>
          <span className="hashtag">#GoodShepherdKabwata</span>
        </div>
        <div className="goal-box">
          <i className="fas fa-hand-holding-heart"></i> Goal: K[amount]
        </div>
      </div>
    </div>
  );
}