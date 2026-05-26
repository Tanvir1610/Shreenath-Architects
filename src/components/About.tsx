import { motion } from 'motion/react';
import { Home, Lightbulb, Compass, Award, Building, Sparkles } from 'lucide-react';
import { OFFICE_CONTACT_INFO } from '../data';

export default function About() {
  const brandPillars = [
    {
      icon: <Compass className="w-6 h-6 text-brand-oak" />,
      title: 'Spatial Harmony',
      description: 'Aligning physical boundaries, daylighting patterns, and natural draft ventilation to create expansive layouts that feel organic and breathing.'
    },
    {
      icon: <Award className="w-6 h-6 text-brand-terracotta" />,
      title: 'High-End Materials',
      description: 'Sourcing hand-selected premium multi-tonal bricks, exquisite natural white burma teakwood, and high-gloss beige marble reflecting absolute luxury.'
    },
    {
      icon: <Building className="w-6 h-6 text-brand-oak-light" />,
      title: 'Structural Integrity',
      description: 'Marrying bold avant-garde architectural shapes with impeccable load-bearing calculations, concrete quality, and construction monitoring.'
    }
  ];

  return (
    <section id="about" className="py-24 sm:py-32 bg-brand-sand overflow-hidden relative border-t border-brand-oak-light/10">
      {/* Absolute subtle background blueprints */}
      <div className="absolute inset-0 opacity-5 pointer-events-none select-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <line x1="10%" y1="0" x2="10%" y2="100%" stroke="#8B5A2B" strokeWidth="1" strokeDasharray="5,5" />
          <line x1="30%" y1="0" x2="30%" y2="100%" stroke="#8B5A2B" strokeWidth="1" strokeDasharray="5,5" />
          <line x1="70%" y1="0" x2="70%" y2="100%" stroke="#8B5A2B" strokeWidth="1" strokeDasharray="5,5" />
          <line x1="90%" y1="0" x2="90%" y2="100%" stroke="#8B5A2B" strokeWidth="1" strokeDasharray="5,5" />
          <line x1="0" y1="20%" x2="100%" y2="20%" stroke="#8B5A2B" strokeWidth="1" strokeDasharray="5,5" />
          <line x1="0" y1="60%" x2="100%" y2="60%" stroke="#8B5A2B" strokeWidth="1" strokeDasharray="5,5" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Vision, Identity text */}
          <div className="lg:col-span-7 space-y-8" id="about-content">
            <div className="space-y-2">
              <span className="font-mono text-xs uppercase tracking-widest text-brand-oak font-semibold block">
                The Philosophy of Shreenath Architects
              </span>
              <h2 className="text-4xl md:text-5xl font-serif text-brand-charcoal tracking-tight leading-tight">
                Crafting Vadodara&apos;s New Benchmark In Architectural Luxury
              </h2>
            </div>

            <p className="text-brand-charcoal-light leading-relaxed text-base">
              Founded on the belief that structures should elevate the human experience,{' '}
              <strong className="text-brand-charcoal">Shreenath Architects</strong> excels at the junction of spatial harmony, high-end material sourcing, and rigorous structural integrity. 
              Our designs do not just represent premium taste—they establish responsive living environments custom-engineered to celebrate light, volume, and exquisite bespoke texture.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
              <div className="border-l-2 border-brand-oak pl-4">
                <span className="font-serif text-3xl font-bold text-brand-charcoal">15+</span>
                <p className="text-xs uppercase tracking-wider font-mono text-brand-charcoal-muted mt-1">Years of Craft</p>
              </div>
              <div className="border-l-2 border-brand-terracotta pl-4">
                <span className="font-serif text-3xl font-bold text-brand-charcoal">100+</span>
                <p className="text-xs uppercase tracking-wider font-mono text-brand-charcoal-muted mt-1">Bungalows & Suites</p>
              </div>
              <div className="border-l-2 border-brand-oak-light pl-4">
                <span className="font-serif text-3xl font-bold text-brand-charcoal">4.9★</span>
                <p className="text-xs uppercase tracking-wider font-mono text-brand-charcoal-muted mt-1">Elite Clientele Rating</p>
              </div>
            </div>

            {/* Core Pillars breakdown */}
            <div className="space-y-6 pt-6" id="about-pillars">
              {brandPillars.map((pillar, i) => (
                <div key={i} className="flex gap-4 group">
                  <div className="w-12 h-12 rounded-none bg-brand-cream flex items-center justify-center flex-shrink-0 border border-brand-oak-light/10 group-hover:bg-brand-charcoal group-hover:text-brand-sand transition-all duration-300">
                    {pillar.icon}
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-base font-serif font-bold text-brand-charcoal group-hover:text-brand-oak transition-colors">
                      {pillar.title}
                    </h4>
                    <p className="text-xs text-brand-charcoal-muted leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Visual Showcase Card presenting the Studio's Nilamber location */}
          <div className="lg:col-span-5 relative" id="about-location-showcase">
            
            {/* Elegant physical card with coordinates, layout drawings, material stack overlay */}
            <div className="bg-white border border-brand-oak-light/20 rounded-none p-8 shadow-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-cream/40 rounded-full blur-3xl -z-10" />

              {/* Top layout metadata */}
              <div className="flex justify-between items-start border-b border-brand-charcoal/5 pb-4 mb-6">
                <div>
                  <span className="text-[10px] font-mono text-brand-oak font-semibold uppercase tracking-widest block">
                    STUDIO LOCATION
                  </span>
                  <h3 className="text-lg font-serif font-bold text-brand-charcoal mt-1">
                    Nilamber Circle Office
                  </h3>
                </div>
                <div className="text-right">
                  <span className="text-[9px] font-mono text-brand-charcoal-muted block">GRID COORD</span>
                  <span className="text-[11px] font-mono text-brand-charcoal font-medium block">22.29° N, 73.13° E</span>
                </div>
              </div>

              {/* Beautiful architectural diagram outline */}
              <div className="relative h-48 bg-brand-sand rounded-none border border-brand-oak-light/10 mb-6 flex items-center justify-center overflow-hidden group-hover:border-brand-oak/30 transition-colors duration-300">
                {/* SVG Mocking a floor blueprint layout */}
                <svg className="absolute inset-0 w-full h-full p-4 text-brand-oak opacity-25" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.5">
                  <rect x="10" y="10" width="80" height="80" />
                  <path d="M10,50 L90,50 M50,10 L50,90 M10,10 L90,90 M90,10 L10,90" strokeDasharray="2,2" />
                  <circle cx="50" cy="50" r="30" />
                  <circle cx="50" cy="50" r="15" />
                  <rect x="25" y="25" width="50" height="50" />
                </svg>

                {/* Interactive highlight label floating over the blueprint */}
                <div className="absolute z-10 bg-brand-charcoal text-brand-sand px-3 py-1.5 rounded-none text-[10px] font-mono uppercase tracking-wider flex items-center gap-1.5 shadow-md">
                  <Sparkles className="w-3.5 h-3.5 text-brand-oak-light animate-pulse" />
                  SARVA SIGNATURE HQ
                </div>

                {/* Blueprint measurements lines */}
                <div className="absolute left-2 top-2 font-mono text-[9px] text-brand-charcoal-muted">607-609 • L6</div>
                <div className="absolute right-2 bottom-2 font-mono text-[9px] text-brand-charcoal-muted">Benchmark Studio</div>
              </div>

              {/* Real address info with rich aesthetic typography */}
              <div className="space-y-4">
                <p className="text-xs text-brand-charcoal-light leading-relaxed">
                  Located premium at Vadodara&apos;s most prominent modern hub near Linde Corporate, the studio serves as a physical catalog of high-end details—featuring full scale displays of multi-tonal masonry walls and refined wooden ceiling profiles.
                </p>

                <div className="pt-2 border-t border-brand-charcoal/5 space-y-2">
                  <div className="flex items-start gap-2.5">
                    <span className="text-[10px] uppercase font-mono font-bold text-brand-oak-light mt-0.5">HQ :</span>
                    <address className="text-xs text-brand-charcoal font-medium non-italic">
                      {OFFICE_CONTACT_INFO.address}
                    </address>
                  </div>
                  <div className="flex items-center gap-2.5 pt-1">
                    <span className="text-[10px] uppercase font-mono font-bold text-brand-oak-light">CALL :</span>
                    <a href={`tel:${OFFICE_CONTACT_INFO.phone}`} className="text-xs text-brand-charcoal hover:text-brand-oak font-semibold transition-colors font-mono">
                      {OFFICE_CONTACT_INFO.phone}
                    </a>
                  </div>
                </div>

                <a 
                  href={OFFICE_CONTACT_INFO.gmapsLink} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-full mt-4 py-3 bg-brand-cream hover:bg-brand-charcoal text-brand-charcoal hover:text-brand-sand text-center text-xs font-mono uppercase tracking-wider font-semibold rounded-none block transition-all duration-300 border border-brand-oak-light/10"
                  id="view-on-maps-btn"
                >
                  Open Google Maps Navigation
                </a>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
