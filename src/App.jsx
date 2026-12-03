// src/App.jsx
import React from 'react';
import Hero from './components/Hero';
import StatsBar from './components/StatsBar';
import StorySection from './components/StorySection';
import BudgetSection from './components/BudgetSection';
import GivingLevels from './components/GivingLevels';
import WaysToGive from './components/WaysToGive';
import AltarBoysSection from './components/AltarBoysSection';
import Gallery from './components/Gallery';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <>
      <Hero />
      <div className="container">
        <StatsBar />
        <StorySection />
        <BudgetSection />
        <GivingLevels />
        <WaysToGive />
        <AltarBoysSection />
        <Gallery />
        <CallToAction />
      </div>
      <Footer />
    </>
  );
}

export default App;