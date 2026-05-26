import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, MapPin, Calendar, Layers, X, Sparkles, Phone, ArrowUpRight, Check } from 'lucide-react';
import { PROJECTS } from '../data';
import { Project } from '../types';
import ConsultationModal from './ConsultationModal';

export default function PortfolioGrid() {
  const [activeCategory, setActiveCategory] = useState<'All' | 'Residential' | 'Commercial' | 'Bespoke Interiors'>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);

  const categories: ('All' | 'Residential' | 'Commercial' | 'Bespoke Interiors')[] = [
    'All',
    'Residential',
    'Commercial',
    'Bespoke Interiors'
  ];

  const filteredProjects = activeCategory === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === activeCategory);

  const handleOpenConsultation = () => {
    setIsConsultationOpen(true);
  };

  return (
    <section id="projects" className="py-24 sm:py-32 bg-brand-cream/40 border-t border-brand-oak-light/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header content with typography logo style tags */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-widest text-brand-oak font-semibold block">
              Curated Masterpieces
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-brand-charcoal tracking-tight">
              Interactive Design Grid
            </h2>
            <p className="text-sm text-brand-charcoal-muted max-w-xl">
              Filter our live architectural projects below. Each design acts as a testament to light calculation, refined materials, and spatial alignment in Vadodara.
            </p>
          </div>

          {/* Luxury Filtering Tabs */}
          <div className="flex flex-wrap gap-2 md:self-end" id="portfolio-categories-filter">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2.5 rounded-none text-xs font-mono uppercase tracking-widest transition-all duration-300 cursor-pointer relative ${
                  activeCategory === category
                    ? 'bg-brand-charcoal text-brand-sand shadow-sm'
                    : 'bg-white border border-brand-charcoal/5 text-brand-charcoal hover:bg-brand-sand hover:border-brand-oak-light/35'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Minimalist Grid Layout */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          id="portfolio-items-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="group bg-white rounded-none overflow-hidden border border-brand-oak-light/10 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
                id={`project-card-${project.id}`}
              >
                {/* Media Image container */}
                <div className="relative aspect-[4/3] overflow-hidden bg-brand-cream">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-brand-charcoal/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="bg-brand-sand text-brand-charcoal px-4 py-2 rounded-none text-xs font-mono font-semibold uppercase tracking-wider shadow-lg flex items-center gap-1.5 transition-transform duration-300 scale-90 group-hover:scale-100">
                      <Eye className="w-4 h-4 text-brand-oak" />
                      View Portfolio Concept
                    </span>
                  </div>
                  {/* Category Pill Tag */}
                  <span className="absolute top-4 left-4 bg-brand-sand/95 backdrop-blur-sm text-brand-charcoal px-3 py-1.5 rounded-none text-[10px] uppercase font-mono tracking-widest font-semibold border border-brand-oak-light/15">
                    {project.category}
                  </span>
                </div>

                {/* Card Title Content info */}
                <div className="p-6 space-y-4">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-brand-oak font-semibold uppercase tracking-widest block">
                      {project.subCategory}
                    </span>
                    <h3 className="text-xl font-serif text-brand-charcoal font-bold tracking-tight inline-flex items-center gap-1.5 group-hover:text-brand-oak transition-colors duration-300">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-xs text-brand-charcoal-muted leading-relaxed line-clamp-2">
                    {project.description}
                  </p>

                  <div className="flex items-center justify-between text-[11px] font-mono text-brand-charcoal-muted pt-3 border-t border-brand-charcoal/5">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-brand-terracotta" />
                      {project.location}
                    </span>
                    <span>{project.year}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Extended Detail Lightbox Drawer overlay */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Dark overlay backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
                className="absolute inset-0 bg-brand-charcoal/80 backdrop-blur-md"
                id="lightbox-backdrop"
              />

              {/* Lightbox responsive main content card */}
              <motion.div
                initial={{ opacity: 0, y: 40, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 40, scale: 0.98 }}
                className="relative w-full max-w-4xl bg-brand-sand rounded-none shadow-2xl overflow-hidden border border-brand-oak-light/20 z-10 flex flex-col md:flex-row max-h-[90vh]"
                id="lightbox-card"
              >
                {/* Left Side: Expandable project image */}
                <div className="w-full md:w-1/2 relative bg-brand-cream aspect-video md:aspect-auto">
                  <img
                    aria-label={selectedProject.title}
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/60 via-transparent to-transparent md:hidden" />
                  
                  {/* Category overlay */}
                  <span className="absolute top-6 left-6 bg-brand-charcoal/80 backdrop-blur-md text-brand-sand px-4 py-1.5 rounded-none text-xs font-mono uppercase tracking-widest font-semibold">
                    {selectedProject.category}
                  </span>
                </div>

                {/* Right Side: Detailed metrics & materials */}
                <div className="w-full md:w-1/2 p-8 sm:p-10 flex flex-col justify-between overflow-y-auto">
                  
                  {/* Close icon button */}
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="absolute top-6 right-6 p-2 rounded-none text-brand-charcoal/60 hover:text-brand-charcoal hover:bg-brand-cream transition-colors duration-300"
                    aria-label="Close details"
                    id="lightbox-close-btn"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  <div className="space-y-6">
                    <div>
                      <span className="font-mono text-xs uppercase tracking-widest text-brand-oak font-semibold">
                        {selectedProject.subCategory}
                      </span>
                      <h4 className="text-3xl font-serif text-brand-charcoal mt-1 tracking-tight leading-tight">
                        {selectedProject.title}
                      </h4>
                    </div>

                    <p className="text-xs text-brand-charcoal-light leading-relaxed">
                      {selectedProject.description}
                    </p>

                    {/* Metadata indicators */}
                    <div className="grid grid-cols-2 gap-4 py-4 border-y border-brand-charcoal/5 font-mono text-xs">
                      <div className="space-y-1">
                        <span className="text-brand-charcoal-muted uppercase tracking-wider block text-[10px]">Location</span>
                        <span className="text-brand-charcoal font-medium font-sans flex items-center gap-1">
                          <MapPin className="w-4 h-4 text-brand-terracotta" />
                          {selectedProject.location}
                        </span>
                      </div>
                      <div className="space-y-1">
                        <span className="text-brand-charcoal-muted uppercase tracking-wider block text-[10px]">Year Built</span>
                        <span className="text-brand-charcoal font-medium font-sans flex items-center gap-1">
                          <Calendar className="w-4 h-4 text-brand-oak" />
                          {selectedProject.year}
                        </span>
                      </div>
                    </div>

                    {/* Key Elements list */}
                    <div className="space-y-2.5">
                      <span className="text-[10px] font-mono text-brand-oak font-semibold uppercase tracking-widest block">
                        Signature Architectural Features
                      </span>
                      <ul className="space-y-2" id="lightbox-features-list">
                        {selectedProject.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center gap-2.5 text-xs text-brand-charcoal-light">
                            <Check className="w-4 h-4 text-brand-terracotta flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Consultation Booking within concept model details */}
                  <div className="pt-8 border-t border-brand-charcoal/5 mt-8 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono text-brand-charcoal-muted">Sought after this style?</span>
                      <span className="text-[10px] font-mono uppercase text-brand-oak font-bold flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5" /> Elite Crafts
                      </span>
                    </div>
                    <button
                      onClick={handleOpenConsultation}
                      className="w-full py-3.5 bg-brand-charcoal hover:bg-brand-terracotta text-brand-sand text-xs uppercase tracking-widest font-mono font-semibold rounded-none transition-all duration-300 flex items-center justify-center gap-2"
                      id="lightbox-book-btn"
                    >
                      Enquire For Similar Project
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>

                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Embedded Dynamic Confirmation dialog state */}
        <ConsultationModal
          isOpen={isConsultationOpen}
          onClose={() => setIsConsultationOpen(false)}
          initialProjectType={selectedProject ? selectedProject.category : 'Residential Architecture'}
        />

      </div>
    </section>
  );
}
