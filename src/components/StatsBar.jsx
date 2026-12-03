// src/components/StatsBar.jsx
import React from 'react';

const stats = [
  {
    icon: 'fa-church',
    label: 'Parish',
    value: 'Good Shepherd, Kabwata',
  },
  {
    icon: 'fa-calendar-alt',
    label: 'Duration',
    value: '[6–8] weeks · [start] – [end]',
  },
  {
    icon: 'fa-users',
    label: 'Who gives',
    value: 'Parishioners, SCCs, diaspora, friends',
  },
  {
    icon: 'fa-mobile-alt',
    label: 'Ways to give',
    value: 'MoMo, Airtel, bank, in person',
  },
];

export default function StatsBar() {
  return (
    <div className="stats-bar">
      {stats.map((stat, i) => (
        <div className="stat-item" key={i}>
          <i className={`fas ${stat.icon}`}></i>
          <div>
            <strong>{stat.label}</strong>
            <span>{stat.value}</span>
          </div>
        </div>
      ))}
    </div>
  );
}