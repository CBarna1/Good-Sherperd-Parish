// src/components/AltarBoysSection.jsx
import React from 'react';

export default function AltarBoysSection() {
  return (
    <section>
      <h2><i className="fas fa-cross"></i> Former altar boys &amp; everyone formed here</h2>
      <div className="story-text" style={{ borderLeft: '6px solid #b6924e' }}>
        <p><strong>To the sons and daughters of Good Shepherd, Kabwata:</strong> You knew the smell of the sacristy before sunrise. You carried the cross, rang the bell, held the book and learned to be still at the altar. Wherever life has taken you — doctor, driver, teacher, engineer, entrepreneur, civil servant, priest, or living abroad — this parish helped to make you. Today your parish is renewing its home. Give what you can. Give with your old altar-server friends. Share this with everyone you knew at Kabwata.</p>
        <p style={{ background: '#f3efe8', padding: '1rem', borderRadius: '16px', marginTop: '1rem' }}>
          <i className="fas fa-mobile-alt" style={{ color: '#b6924e' }}></i> <strong>MTN MoMo:</strong> [number] &nbsp;|&nbsp;
          <i className="fas fa-phone-alt" style={{ color: '#b6924e' }}></i> <strong>Airtel:</strong> [number] &nbsp;|&nbsp;
          <strong>Reference:</strong> ALTAR + your name
        </p>
        <p style={{ fontSize: '0.95rem', marginTop: '0.8rem' }}>
          <i className="fas fa-tag"></i> #OnceAnAltarBoy #RenewTheFold
        </p>
      </div>
    </section>
  );
}