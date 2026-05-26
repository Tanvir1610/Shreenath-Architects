import { useState } from 'react';
import { motion } from 'motion/react';
import { Compass, Calendar, ArrowRight, UserCheck, Sparkles, Box } from 'lucide-react';
import ConsultationModal from './ConsultationModal';

export default function Hero() {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);

  const scrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <section
        id="home"
        className="pt-28 md:pt-36 pb-20 sm:pb-28 bg-brand-sand overflow-hidden relative"
      >
        {/* Subtle grid background to look like architectural blueprint drafts */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none select-none">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <line x1="20%" y1="0" x2="20%" y2="100%" stroke="#8B5A2B" strokeWidth="1" />
            <line x1="50%" y1="0" x2="50%" y2="100%" stroke="#8B5A2B" strokeWidth="1" />
            <line x1="80%" y1="0" x2="80%" y2="100%" stroke="#8B5A2B" strokeWidth="1" />
            <line x1="0" y1="33%" x2="100%" y2="33%" stroke="#8B5A2B" strokeWidth="1" />
            <line x1="0" y1="66%" x2="100%" y2="66%" stroke="#8B5A2B" strokeWidth="1" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center min-h-[70vh]">
            
            {/* Left Side: Sophisticated typography message */}
            <div className="lg:col-span-5 space-y-8 text-left" id="hero-left-content">
              <div className="flex flex-col">
                {/* Horizontal premium brand line */}
                <div className="w-12 h-px bg-brand-terracotta mb-6"></div>
                
                <h1 className="text-6.5xl sm:text-7xl font-serif text-brand-charcoal tracking-tight font-normal leading-[1.15] mb-4">
                  Designing <br />
                  <span className="italic text-brand-terracotta font-normal">Spaces</span> That <br />
                  Inspire.
                </h1>
                
                <p className="text-base sm:text-lg leading-relaxed text-brand-charcoal-light max-w-sm font-light mt-2">
                  Innovative architectural concepts and bespoke luxury interior design tailored to your lifestyle. Based in Vadodara.
                </p>
              </div>

              {/* Responsive CTAs */}
              <div className="flex flex-col sm:flex-row gap-4" id="hero-actions">
                <button
                  onClick={scrollToProjects}
                  className="flex items-center justify-center gap-3 px-8 py-4 bg-brand-terracotta hover:bg-brand-charcoal text-white text-xs uppercase tracking-widest font-semibold transition-all duration-300 shadow-md cursor-pointer"
                  id="hero-explore-portfolio"
                >
                  Explore Portfolio
                  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className="w-4 h-4"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </button>
                <button
                  onClick={() => setIsConsultationOpen(true)}
                  className="px-8 py-4 border border-brand-charcoal/20 text-brand-charcoal text-xs uppercase tracking-widest font-semibold hover:bg-brand-charcoal hover:text-white transition-all cursor-pointer bg-transparent"
                  id="hero-talk-architect"
                >
                  Talk to an Architect
                </button>
              </div>

              {/* Subtle Trust Indicators */}
              <div className="pt-6 border-t border-brand-charcoal/5 flex items-center gap-6" id="hero-stats">
                <div className="flex -space-x-2">
                  <span className="w-8 h-8 rounded-full bg-brand-oak/20 border border-white flex items-center justify-center font-serif text-[10px] font-bold text-brand-oak">SA</span>
                  <span className="w-8 h-8 rounded-full bg-brand-terracotta/20 border border-white flex items-center justify-center font-serif text-[10px] font-bold text-brand-terracotta">SL</span>
                  <span className="w-8 h-8 rounded-full bg-brand-charcoal/10 border border-white flex items-center justify-center font-serif text-[10px] font-bold text-brand-charcoal">VB</span>
                </div>
                <div className="text-[11px] font-mono text-brand-charcoal-muted leading-tight">
                  <span className="block font-bold text-brand-charcoal text-xs">Vadodara&apos;s Premier Consultants</span>
                  <span>Nilamber Circle, Vasna Bhayli Main Road</span>
                </div>
              </div>

            </div>

            {/* Right Side: Elegant Asymmetrical Interior Showcase Card */}
            <div className="lg:col-span-7 relative w-full h-full min-h-[480px] sm:min-h-[580px]" id="hero-right-showcase">
              
              {/* Grand Interactive Render Mockup Frame with layered styling */}
              <div className="w-full h-[540px] bg-brand-cream rounded-none overflow-hidden shadow-2xl relative border border-brand-charcoal/5 flex flex-col justify-between">
                
                {/* 1. LAYER: Wood Plank Ceiling (Top 20%) */}
                <div 
                  className="h-[18%] w-full bg-[#7D5A44] relative z-10 border-b border-brand-charcoal/15"
                  style={{ 
                    background: "repeating-linear-gradient(90deg, #7D5A44, #7D5A44 40px, #6B4D3A 41px)" 
                  }}
                >
                  {/* Ceiling Shadow Depth */}
                  <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/30" />
                </div>

                {/* 2. LAYER: Main Room Center Wall Area (Flexible Height) */}
                <div className="flex-1 w-full flex relative z-0">
                  
                  {/* A: Textured brick accent wall on left side of lobby (3/4 width) */}
                  <div 
                    className="w-3/4 h-full relative border-r border-brand-charcoal/10 bg-[#8B4513]"
                    style={{ 
                      background: "repeating-linear-gradient(0deg, #6B4D3A 0%, #6B4D3A 18%, #7D5A44 20%, #7D5A44 38%, #8E654E 40%)",
                      backgroundSize: "100% 50px" 
                    }}
                  >
                    {/* Shadow overlay blending onto bricks */}
                    <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/40" />

                    {/* Integrated Vertical LED Strip Lights Glowing */}
                    <div className="absolute left-8 top-0 bottom-0 w-1 bg-[#FFD700] blur-[1.5px] opacity-80 shadow-[0_0_15px_#FFD700] glow-led-vertical" />
                    <div className="absolute right-8 top-0 bottom-0 w-1 bg-[#FFD700] blur-[1.5px] opacity-80 shadow-[0_0_15px_#FFD700] glow-led-vertical" />
                    
                    {/* Absolute embedded photo for authentic material texture overlay at 50% opacity */}
                    <img
                      src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80"
                      alt="Premium Lobby Material Render"
                      className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-50 pointer-events-none"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* B: Right Open Lobby lounge view with curated minimalist furniture and greenery */}
                  <div className="w-1/4 bg-brand-cream relative shadow-inner overflow-hidden flex flex-col justify-between p-4">
                    {/* Modern Muted Blue Sofa indicator */}
                    <div className="absolute -right-2 top-10 w-14 h-40 bg-[#4A6B82]/85 border-l border-white/20 rounded-l shadow-lg z-10 transform -rotate-2">
                      <div className="w-full h-2 bg-[#3A5B72] rounded-tl-sm opacity-50" />
                      <div className="text-[7px] font-mono text-white/50 text-center uppercase tracking-widest mt-8 pointer-events-none">
                        Sofa Layout
                      </div>
                    </div>

                    {/* Custom Patterned armchair indicator */}
                    <div className="absolute left-3 bottom-14 w-12 h-14 bg-[#B79069]/90 border border-brand-charcoal/10 shadow-md rounded-md z-10">
                      <div className="w-full h-3 bg-brand-charcoal/15 rounded-t-md" />
                      <div className="text-[6px] font-mono text-brand-charcoal/50 text-center uppercase tracking-[0.05em] mt-2">
                        Armchair
                      </div>
                    </div>

                    {/* Luminous Indoor green potted plant */}
                    <div className="absolute bottom-4 -right-1 z-10 flex flex-col items-center">
                      <div className="w-8 h-12 bg-emerald-950/20 blur-sm absolute -bottom-1" /> {/* Shadow */}
                      {/* Leaf symbols */}
                      <span className="text-emerald-800 text-lg leading-none select-none tracking-tighter opacity-80 animate-pulse">🌿</span>
                      <div className="w-5 h-5 bg-[#7C5A43] rounded-t-sm border border-brand-charcoal/15 mt-0.5" />
                    </div>
                  </div>
                </div>

                {/* 3. LAYER: Seamless High-Gloss Polished Floor (Bottom 22%) */}
                <div 
                  className="h-[22%] w-full bg-[#EAE4D3] relative z-10 border-t border-brand-charcoal/10"
                  style={{ 
                    background: "linear-gradient(180deg, #EAE4D3 0%, #F5F1E6 100%)" 
                  }}
                >
                  {/* Reflections of vertical glowing lights & chandelier */}
                  <div className="absolute inset-0 opacity-40 bg-gradient-to-t from-white/60 via-transparent to-transparent" />
                  
                  {/* Dynamic glowing marble reflections aligned with vertical LED lines */}
                  <div className="absolute left-[14%] top-0 h-full w-12 bg-amber-200/20 blur-xl font-mono text-[7px]" />
                  <div className="absolute left-[54%] top-0 h-full w-12 bg-amber-200/20 blur-xl" />
                  <div className="absolute right-[40%] top-0 h-full w-8 bg-amber-100/15 blur-lg" />

                  {/* Polished lines indicator */}
                  <div className="absolute inset-0 opacity-10" style={{ background: "repeating-linear-gradient(45deg, transparent, transparent 150px, #FFFFFF 152px)" }} />
                </div>

                {/* 4. LAYER: Magnificient suspended golden glass multi-tier chandelier */}
                <div className="absolute top-[8%] left-[45%] flex flex-col items-center gap-1 opacity-90 z-20 pointer-events-none">
                  {/* Hanging slim line */}
                  <div className="w-[1px] h-14 bg-amber-200/40" />
                  
                  {/* Chandelier tiers glowing with warmth */}
                  <div className="flex flex-col gap-0.5 items-center">
                    <div className="w-20 h-2 bg-amber-100 blur-[0.5px] rounded-full shadow-[0_0_12px_#FFD700]" />
                    <div className="w-32 h-2.5 bg-amber-200 blur-[0.5px] rounded-full shadow-[0_0_18px_#FFD700]" />
                    <div className="w-16 h-1.5 bg-amber-150 blur-[0.5px] rounded-full shadow-[0_0_10px_white]" />
                  </div>
                  <div className="text-[7px] font-mono text-amber-150/75 uppercase tracking-[0.2em] transform translate-y-1">
                    Crystal Glow
                  </div>
                </div>

                {/* Absolute Floating Project Detail Label (Bottom-right over floor) */}
                <div className="absolute bottom-6 right-6 bg-brand-charcoal text-brand-sand p-5 border border-brand-charcoal/20 shadow-xl z-20 max-w-[240px]">
                  <div className="text-[9px] uppercase tracking-widest text-[#B79069]/90 font-mono mb-1 font-semibold block">
                    Current Showcase
                  </div>
                  <div className="font-serif text-lg italic text-brand-sand block leading-tight">
                    Nilamber Signature Lobby
                  </div>
                  <p className="text-[10px] text-brand-sand/65 font-sans mt-1">
                    Custom brick wall framed by vertical LED light channels.
                  </p>
                </div>

                {/* Top left overlay technical specification tagging */}
                <div className="absolute top-6 left-6 z-20 bg-brand-sand/80 backdrop-blur-sm border border-brand-charcoal/10 px-3 py-1.5 font-mono text-[8px] text-brand-charcoal uppercase tracking-widest">
                  Blueprint: REF-SH-01
                </div>

              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Embedded dialog booking */}
      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
        initialProjectType="Bespoke Interiors"
      />
    </>
  );
}
