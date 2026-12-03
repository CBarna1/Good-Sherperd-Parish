// src/components/CallToAction.jsx
import React from 'react';

export default function CallToAction() {
  return (
    <section style={{ textAlign: 'center', background: 'white', borderRadius: '32px', padding: '2rem', border: '1px solid #f0ebe5' }}>
      <h2 style={{ justifyContent: 'center' }}>
        <i className="fas fa-praying-hands"></i> Every gift counts, every gift is prayed for
      </h2>
      <p style={{ maxWidth: '700px', margin: '0 auto 1.5rem' }}>
        Give via MoMo, Airtel, bank or in person. <br />
        Small Christian Community Challenge: each SCC is invited to raise a target of K[ ]. A progress thermometer in the church porch will show which communities are leading. Friendly rivalry is encouraged!
      </p>
      <div className="goal-box" style={{ background: '#3f2a4f', color: 'white', fontSize: '1.2rem' }}>
        <i className="fas fa-heart"></i> #RenewTheFold
      </div>
    </section>
  );
}