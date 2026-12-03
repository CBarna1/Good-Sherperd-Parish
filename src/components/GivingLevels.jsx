// src/components/GivingLevels.jsx
import React from 'react';

const levels = [
  { level: 'Mustard Seed', amount: 'K50', desc: 'Paints a section of wall' },
  { level: 'Lamp', amount: 'K100', desc: 'Replaces lighting in the church' },
  { level: 'Pew', amount: 'K250', desc: 'Repairs or replaces a pew' },
  { level: 'Paver', amount: 'K500', desc: 'Sponsors a section of paving' },
  { level: 'Cornerstone', amount: 'K1,000', desc: 'Sponsors a bay of roof / ceiling repair' },
  { level: "Shepherd's Friend", amount: 'K5,000+', desc: 'Major sponsor, recognised on thank-you board' },
];

export default function GivingLevels() {
  return (
    <section>
      <h2><i className="fas fa-gift"></i> Giving levels</h2>
      <div className="giving-grid">
        {levels.map((item, i) => (
          <div className="giving-card" key={i}>
            <div className="level">{item.level}</div>
            <div className="amount">{item.amount}</div>
            <div className="desc">{item.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}