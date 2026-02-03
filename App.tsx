
import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustedBy from './components/TrustedBy';
import Services from './components/Services';
import Stats from './components/Stats';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import StrategyGenerator from './components/StrategyGenerator';

const App: React.FC = () => {
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0A0D1D] text-white">
      <a href="#main-content" className="skip-link">דלג לתוכן המרכזי</a>
      
      <Header />
      
      <main id="main-content">
        <Hero onCtaClick={() => setIsAiModalOpen(true)} />
        <TrustedBy />
        <Services />
        <Stats />
        <Testimonials />
      </main>

      <Footer />

      {isAiModalOpen && (
        <StrategyGenerator onClose={() => setIsAiModalOpen(false)} />
      )}
    </div>
  );
};

export default App;
