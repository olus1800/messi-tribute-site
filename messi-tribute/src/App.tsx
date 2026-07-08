/**
 * Main App Component
 * Integrates all sections and components
 */

import React from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { FeaturedStory } from './components/sections/FeaturedStory';
import { CareerLegacy } from './components/sections/CareerLegacy';
import { NextMatch } from './components/sections/NextMatch';
import { ThankYou } from './components/sections/ThankYou';

function App() {
  return (
    <div className="w-full min-h-screen bg-navy text-off-white overflow-x-hidden">
      {/* Fixed Navigation */}
      <Navbar />

      {/* Main Content */}
      <main className="w-full">
        {/* Hero Section */}
        <Hero onCtaClick={() => console.log('CTA clicked')} />

        {/* Featured Story - The Comeback */}
        <FeaturedStory />

        {/* Career Legacy */}
        <CareerLegacy />

        {/* Next Match - Quarterfinal Countdown */}
        <NextMatch />

        {/* Thank You Messi - Fan Tribute */}
        <ThankYou />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
