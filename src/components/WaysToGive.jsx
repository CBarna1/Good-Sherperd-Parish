// src/components/WaysToGive.jsx
import React from 'react';

const methods = [
  { icon: 'fa-mobile-alt', title: 'MTN MoMo', desc: '[number] · Name: [account name]' },
  { icon: 'fa-phone-alt', title: 'Airtel Money', desc: '[number] · Name: [account name]' },
  { icon: 'fa-university', title: 'Bank transfer', desc: '[bank], Account name: Good Shepherd Parish Kabwata - Facelift, Acct no: [ ], Branch: [ ] · Reference: RENEW + your name' },
  { icon: 'fa-globe', title: 'International', desc: '[Online giving link, PayPal or other platform, if the Parish chooses]' },
  { icon: 'fa-door-open', title: 'In person', desc: 'Parish Office, Good Shepherd Church, Kabwata. Official receipts issued.' },
  { icon: 'fa-hammer', title: 'In kind', desc: 'Paint, cement, roofing sheets, tiles, pavers, plants, labour and professional services welcome. Contact [name, phone].' },
];

export default function WaysToGive() {
  return (
    <section>
      <h2><i className="fas fa-hand-holding-usd"></i> Ways to give</h2>
      <div className="give-methods">
        {methods.map((m, i) => (
          <div className="method" key={i}>
            <i className={`fas ${m.icon}`}></i><strong>{m.title}</strong>
            <span>{m.desc}</span>
          </div>
        ))}
      </div>
    </section>
  );
}