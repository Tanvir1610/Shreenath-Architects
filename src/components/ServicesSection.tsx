import { useState } from 'react';
import { Compass, Layers, Hammer, ChevronRight, Check } from 'lucide-react';
import { SERVICES } from '../data';
import { Service } from '../types';

export default function ServicesSection() {
  const [activeTab, setActiveTab] = useState<string>(SERVICES[0].id);

  const getIcon = (name: string) => {
    switch (name) {
      case 'Compass':
        return <Compass className="w-6 h-6 text-brand-oak" />;
      case 'Layers':
        return <Layers className="w-6 h-6 text-brand-terracotta" />;
      case 'Hammer':
        return <Hammer className="w-6 h-6 text-brand-oak-light" />;
      default:
        return <Compass className="w-6 h-6 text-brand-oak" />;
    }
  };

  const selectedService = SERVICES.find(s => s.id === activeTab) || SERVICES[0];

  return (
    <section id="services" className="py-24 sm:py-32 bg-white relative overflow-hidden border-t border-brand-oak-light/10">
      
      {/* Decorative Blueprint grid panel */}
      <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-5 pointer-events-none border-l border-brand-oak-light/10 select-none">
        <div className="w-full h-full bg-[linear-gradient(to_right,#8b5a2b_1px,transparent_1px),linear-gradient(to_bottom,#8b5a2b_1px,transparent_1px)] bg-[size:30px_30px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Title content */}
        <div className="mb-16 text-center space-y-2 max-w-2xl mx-auto">
          <span className="font-mono text-xs uppercase tracking-widest text-brand-oak font-semibold block">
            Exquisite Design Modules
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-brand-charcoal tracking-tight">
            Our Elite Solutions
          </h2>
          <p className="text-sm text-brand-charcoal-muted leading-relaxed">
            By handling projects from blueprint orientation through meticulous custom wood layouts and material procurement, we create seamless, luxury structures.
          </p>
        </div>

        {/* Side-by-side Desktop and Accordion Mobile Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" id="services-grid-box">
          
          {/* Left Column: Services list selector */}
          <div className="lg:col-span-5 space-y-4" id="services-nav-tabs">
            {SERVICES.map((service) => (
              <button
                key={service.id}
                onClick={() => setActiveTab(service.id)}
                className={`w-full text-left p-6 sm:p-8 rounded-none border transition-all duration-300 flex items-start gap-5 cursor-pointer relative overflow-hidden group ${
                  activeTab === service.id
                    ? 'bg-brand-sand border-brand-oak/20 shadow-md'
                    : 'bg-white border-brand-charcoal/5 hover:border-brand-oak-light/30'
                }`}
              >
                <div className={`p-3 rounded-none border transition-colors ${
                  activeTab === service.id 
                    ? 'bg-brand-charcoal text-white border-brand-charcoal' 
                    : 'bg-brand-cream text-brand-charcoal border-brand-oak-light/10 group-hover:bg-brand-sand'
                }`}>
                  {getIcon(service.iconName)}
                </div>
                
                <div className="space-y-1">
                  <h3 className="text-lg font-serif font-bold text-brand-charcoal group-hover:text-brand-oak transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs text-brand-charcoal-muted line-clamp-2">
                    {service.description}
                  </p>
                </div>

                <ChevronRight className={`absolute top-1/2 -translate-y-1/2 right-6 w-5 h-5 text-brand-charcoal transition-transform ${
                  activeTab === service.id ? 'translate-x-1 opacity-100' : 'opacity-0 group-hover:opacity-50'
                }`} />
              </button>
            ))}
          </div>

          {/* Right Column: Active Service Visual Showcase */}
          <div className="lg:col-span-7 bg-brand-sand border border-brand-oak-light/20 rounded-none p-8 sm:p-12 shadow-sm relative overflow-hidden" id="service-showcase-panel">
            <span className="font-mono text-[9px] uppercase tracking-widest text-brand-oak font-bold block mb-4">
              Service Operations & Scope
            </span>
            
            <h4 className="text-3xl font-serif font-bold text-brand-charcoal tracking-tight leading-tight mb-4">
              {selectedService.title}
            </h4>

            <p className="text-sm text-brand-charcoal-light leading-relaxed mb-8">
              {selectedService.description}
            </p>

            <div className="space-y-4">
              <span className="font-mono text-xs uppercase tracking-widest text-brand-charcoal font-semibold block">
                What We Deliver :
              </span>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" id="service-scope-deliverables">
                {selectedService.details.map((detail, index) => (
                  <div key={index} className="flex items-start gap-2.5 p-4 bg-white border border-brand-charcoal/5 rounded-none">
                    <Check className="w-4 h-4 text-brand-terracotta flex-shrink-0 mt-0.5" />
                    <span className="text-xs text-brand-charcoal font-medium">
                      {detail}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Standard Architect assurance label */}
            <div className="mt-8 pt-6 border-t border-brand-charcoal/5 flex items-center gap-4 text-xs">
              <span className="text-brand-charcoal-muted font-mono uppercase tracking-wider block">Standards :</span>
              <span className="text-brand-charcoal font-medium font-sans block">IS Codes compliant • 100% material transparency</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
