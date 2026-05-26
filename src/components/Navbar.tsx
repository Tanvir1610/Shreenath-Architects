import { useState, useEffect } from 'react';
import { Menu, X, Calendar, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ConsultationModal from './ConsultationModal';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of navbar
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

  const navLinks = [
    { name: 'Home', target: 'home' },
    { name: 'Projects', target: 'projects' },
    { name: 'About', target: 'about' },
    { name: 'Services', target: 'services' },
    { name: 'Contact', target: 'contact' }
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-brand-sand/90 backdrop-blur-md shadow-sm border-b border-brand-oak-light/10 py-4'
            : 'bg-transparent py-6'
        }`}
        id="navbar-header"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Elegant Typography Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-left group cursor-pointer"
            id="logo-button"
          >
            <span className="font-serif text-2xl tracking-tight font-semibold italic text-brand-charcoal hover:text-brand-terracotta transition-colors duration-300 block">
              Shreenath Architects
            </span>
            <span className="text-[9px] uppercase tracking-[0.2em] font-mono text-brand-charcoal-muted font-semibold block -mt-1 group-hover:tracking-[0.24em] transition-all duration-300">
              Elite Design Studio • Vadodara
            </span>
          </button>

          {/* Center Minimalist Navigation Links for Desktop */}
          <nav className="hidden lg:flex items-center gap-8" id="desktop-nav">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.target)}
                className="text-xs uppercase tracking-[0.2em] font-mono font-medium text-brand-charcoal hover:text-brand-terracotta transition-colors duration-200 cursor-pointer relative py-1 group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-brand-terracotta group-hover:w-full transition-all duration-300" />
              </button>
            ))}
          </nav>

          {/* Right Action Call-With-Action Button */}
          <div className="hidden sm:flex items-center gap-4">
            <button
              onClick={() => setIsConsultationOpen(true)}
              className="px-6 py-3 bg-brand-charcoal text-brand-sand hover:bg-brand-terracotta text-[10px] font-mono font-semibold uppercase tracking-[0.2em] transition-all duration-300 flex items-center gap-2 group cursor-pointer shadow-sm hover:shadow-md"
              id="header-consultation-btn"
            >
              <Calendar className="w-4 h-4 text-brand-sand group-hover:text-brand-sand transition-colors duration-300" />
              Schedule Consultation
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-md hover:bg-brand-cream/80 text-brand-charcoal transition-all duration-300"
            aria-label="Toggle menu"
            id="mobile-menu-toggle"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Navigation overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-[72px] bg-brand-sand z-30 lg:hidden px-6 pt-10 border-t border-brand-charcoal/5 flex flex-col justify-between pb-12 overflow-y-auto"
            id="mobile-nav-panel"
          >
            <div className="space-y-6">
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-brand-oak block border-b border-brand-charcoal/10 pb-2">
                Studio Blueprint Navigation
              </span>
              <div className="flex flex-col gap-6" id="mobile-nav-links">
                {navLinks.map((link, index) => (
                  <motion.button
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    key={link.name}
                    onClick={() => scrollToSection(link.target)}
                    className="text-left font-serif text-2xl text-brand-charcoal hover:text-brand-oak transition-colors block cursor-pointer"
                  >
                    {link.name}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Bottom Section inside mobile menu */}
            <div className="pt-8 border-t border-brand-charcoal/5 space-y-6">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsConsultationOpen(true);
                }}
                className="w-full py-4 bg-brand-charcoal text-brand-sand hover:bg-brand-oak text-center rounded-md font-mono text-xs uppercase tracking-widest font-semibold transition-all duration-300 flex items-center justify-center gap-3 shadow-md"
                id="mobile-consultation-btn"
              >
                <Calendar className="w-4 h-4 text-brand-oak-light" />
                Schedule Consultation
              </button>
              
              <div className="text-center font-mono text-[10px] text-brand-charcoal-muted tracking-wide">
                <span>Nilamber Circle, Vadodara • +91 76002 10409</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Appointment Reservation Modal */}
      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
      />
    </>
  );
}
