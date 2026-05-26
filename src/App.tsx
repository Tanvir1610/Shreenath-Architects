/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import PortfolioGrid from './components/PortfolioGrid';
import ServicesSection from './components/ServicesSection';
import ContactSection from './components/ContactSection';

export default function App() {
  return (
    <div className="min-h-screen bg-brand-sand relative font-sans text-brand-charcoal select-none antialiased">
      {/* Sleek top navigation bar */}
      <Navbar />

      {/* Main page content layout modules with entry animation triggers */}
      <main id="main-content-layout">
        
        {/* Modern asymmetrical above-the-fold block */}
        <Hero />

        {/* Philosophy details block */}
        <About />

        {/* Minimalist interactive masonry layout block */}
        <PortfolioGrid />

        {/* Elite design custom services block */}
        <ServicesSection />

        {/* Verified office layout & messaging desk block */}
        <ContactSection />
        
      </main>

      {/* Aesthetic floaters or micro layout blueprints */}
      <div className="fixed bottom-6 right-6 z-30 pointer-events-none opacity-20 hidden md:block">
        <div className="px-3 py-1.5 bg-brand-charcoal text-brand-sand border border-brand-oak-light/30 rounded font-mono text-[9px] tracking-wide uppercase shadow-lg">
          Blueprint Grid Overlaid
        </div>
      </div>
    </div>
  );
}
