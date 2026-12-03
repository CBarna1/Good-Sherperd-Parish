// src/components/BudgetSection.jsx
import React from 'react';

const rows = [
  { area: 'The church', work: '[Repainting inside and outside, roof and ceiling repairs, floor, pews, lighting and sound system]', budget: 'K[ ]' },
  { area: 'Parish house & offices', work: '[Painting, repairs, plumbing and electrical]', budget: 'K[ ]' },
  { area: 'Grounds', work: 'Paving of the driveway and car park, landscaping, drainage and security lighting', budget: 'K[ ]' },
  { area: 'Parish buildings', work: '[Catechetical classrooms, Rugambwa Hall, toilets and ablution blocks]', budget: 'K[ ]' },
  { area: 'Contingency & mgmt', work: '5-10% for unexpected costs and supervision', budget: 'K[ ]' },
];

export default function BudgetSection() {
  return (
    <section>
      <h2><i className="fas fa-tools"></i> What your gift will do</h2>
      <div className="story-text" style={{ padding: '1.5rem' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.95rem' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #b6924e' }}>
              <th style={{ textAlign: 'left', padding: '0.6rem 0' }}>Area</th>
              <th style={{ textAlign: 'left', padding: '0.6rem 0' }}>Planned work</th>
              <th style={{ textAlign: 'right', padding: '0.6rem 0' }}>Budget</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i}>
                <td style={{ padding: '0.5rem 0' }}>{row.area}</td>
                <td>{row.work}</td>
                <td style={{ textAlign: 'right' }}>{row.budget}</td>
              </tr>
            ))}
            <tr style={{ borderTop: '1px solid #ddd', fontWeight: 600 }}>
              <td style={{ padding: '0.7rem 0' }}>Total</td>
              <td></td>
              <td style={{ textAlign: 'right' }}>K[ ]</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}