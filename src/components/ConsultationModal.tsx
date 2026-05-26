import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Check, ArrowRight, Clock, HelpCircle } from 'lucide-react';
import { OFFICE_CONTACT_INFO } from '../data';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialProjectType?: string;
}

export default function ConsultationModal({ isOpen, onClose, initialProjectType = 'Residential Architecture' }: ConsultationModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [projectType, setProjectType] = useState(initialProjectType);
  const [description, setDescription] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !phone || !preferredDate) {
      setError('Please fill in all mandatory fields.');
      return;
    }
    
    setError('');
    
    // Standard Local Storage save for user's interactive persistence
    const newRequest = {
      id: `request-${Date.now()}`,
      fullName,
      email,
      phone,
      projectType,
      description,
      preferredDate,
      createdAt: new Date().toISOString()
    };
    
    const existing = localStorage.getItem('shreenath_consultations');
    const existingRequests = existing ? JSON.parse(existing) : [];
    localStorage.setItem('shreenath_consultations', JSON.stringify([newRequest, ...existingRequests]));
    
    // Display Success screen
    setSubmitted(true);
  };

  const handleReset = () => {
    setFullName('');
    setEmail('');
    setPhone('');
    setProjectType(initialProjectType);
    setDescription('');
    setPreferredDate('');
    setSubmitted(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-brand-charcoal/70 backdrop-blur-md"
            id="modal-backdrop"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 250 }}
            className="relative w-full max-w-2xl bg-brand-sand rounded-none shadow-2xl overflow-hidden border border-brand-oak-light/20 z-10"
            id="modal-card"
          >
            {/* Header branding background strip */}
            <div className="h-2 bg-gradient-to-r from-brand-oak via-brand-terracotta to-brand-oak-light" />

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 p-2 rounded-none text-brand-charcoal/60 hover:text-brand-charcoal hover:bg-brand-cream transition-all duration-300 z-20"
              aria-label="Close modal"
              id="close-modal-btn"
            >
              <X className="w-5 h-5" />
            </button>

            {!submitted ? (
              <div className="p-8 sm:p-10 max-h-[85vh] overflow-y-auto">
                <div className="mb-8">
                  <span className="font-mono text-xs uppercase tracking-widest text-brand-oak font-semibold">
                    Premier Session Booking
                  </span>
                  <h3 className="text-3xl font-serif text-brand-charcoal mt-1 tracking-tight">
                    Schedule a Consultation
                  </h3>
                  <p className="text-sm text-brand-charcoal-muted mt-2">
                    Meet our team of senior architects and interior specialists. Let's design something spectacular at our Nilamber Circle office or virtually.
                  </p>
                </div>

                {error && (
                  <div className="p-4 mb-6 bg-red-50 text-red-800 text-xs rounded-none border border-red-200">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6" id="consultation-form">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-brand-charcoal font-medium mb-1.5">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Samir Amin"
                        className="w-full px-4 py-3 bg-white border border-brand-charcoal/10 rounded-none focus:border-brand-oak focus:outline-none transition-colors text-sm text-brand-charcoal font-sans"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-brand-charcoal font-medium mb-1.5">
                        Contact Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. +91 98765 43210"
                        className="w-full px-4 py-3 bg-white border border-brand-charcoal/10 rounded-none focus:border-brand-oak focus:outline-none transition-colors text-sm text-brand-charcoal font-sans"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-brand-charcoal font-medium mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. samir@example.com"
                        className="w-full px-4 py-3 bg-white border border-brand-charcoal/10 rounded-none focus:border-brand-oak focus:outline-none transition-colors text-sm text-brand-charcoal font-sans"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-brand-charcoal font-medium mb-1.5">
                        Project Interest *
                      </label>
                      <select
                        value={projectType}
                        onChange={(e) => setProjectType(e.target.value)}
                        className="w-full px-4 py-3 bg-white border border-brand-charcoal/10 rounded-none focus:border-brand-oak focus:outline-none transition-colors text-sm text-brand-charcoal font-sans appearance-none"
                        style={{ backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%238B5A2B' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><polyline points='6 9 12 15 18 9'></polyline></svg>")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center', backgroundSize: '16px' }}
                      >
                        <option value="Residential Architecture">Residential Bungalow / Villa</option>
                        <option value="Commercial & Corporate Spaces">Commercial & Corporate Spaces</option>
                        <option value="Bespoke Interiors">Bespoke Interior Planning</option>
                        <option value="General Architectural Inquiry">General Architecture Inquiry</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-brand-charcoal font-medium mb-1.5">
                      Preferred Date *
                    </label>
                    <div className="relative">
                      <input
                        type="date"
                        required
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full px-4 py-3 bg-white border border-brand-charcoal/10 rounded-none focus:border-brand-oak focus:outline-none transition-colors text-sm text-brand-charcoal font-sans"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1.5">
                      <label className="block text-xs font-mono uppercase tracking-wider text-brand-charcoal font-medium">
                        Brief Project Scope
                      </label>
                      <span className="text-[10px] text-brand-charcoal-muted uppercase tracking-wider font-mono">Optional</span>
                    </div>
                    <textarea
                      rows={3}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Tell us about your site area, budget expectations, or bespoke interior design preferences..."
                      className="w-full px-4 py-3 bg-white border border-brand-charcoal/10 rounded-none focus:border-brand-oak focus:outline-none transition-colors text-sm text-brand-charcoal font-sans resize-none"
                    />
                  </div>

                  {/* Standard Agency reassurance info */}
                  <div className="p-4 bg-brand-cream/60 rounded-none flex items-start gap-3">
                    <Clock className="w-5 h-5 text-brand-oak flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-brand-charcoal-light font-medium">
                        Studio Appointments: Mon - Sat, 10:30 AM – 7:00 PM
                      </p>
                      <p className="text-[11px] text-brand-charcoal-muted mt-0.5">
                        Our main studio is located at 607/608/609 Sarva Signature, Nilamber Circle, Vadodara. Free client parking is available on-site.
                      </p>
                    </div>
                  </div>

                  {/* Submit Call To Action Button */}
                  <div className="flex items-center justify-end gap-4 pt-4 border-t border-brand-charcoal/5">
                    <button
                      type="button"
                      onClick={onClose}
                      className="px-6 py-3 text-xs uppercase tracking-widest font-mono text-brand-charcoal hover:bg-brand-cream rounded-none transition-all duration-300"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-8 py-3 bg-brand-charcoal hover:bg-brand-terracotta text-brand-sand text-xs uppercase tracking-widest font-mono font-medium rounded-none flex items-center gap-2.5 shadow-md hover:shadow-lg transition-all duration-300 group"
                      id="submit-consultation-btn"
                    >
                      Schedule Appointment
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              // Luxury success state with validation
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-10 text-center"
                id="consultation-success-screen"
              >
                <div className="w-20 h-20 bg-brand-cream flex items-center justify-center rounded-none mx-auto mb-6 border border-brand-oak-light/10">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.1, type: 'spring', stiffness: 300, damping: 15 }}
                  >
                    <Check className="w-10 h-10 text-brand-oak" />
                  </motion.div>
                </div>

                <span className="font-mono text-xs uppercase tracking-widest text-[#B79069] font-semibold">
                  Reservation Confirmed
                </span>
                <h4 className="text-3xl font-serif text-brand-charcoal mt-1 tracking-tight">
                  Session Booked Successfully
                </h4>
                
                <p className="text-sm text-brand-charcoal-muted mt-3 max-w-md mx-auto">
                  Thank you, <strong className="text-brand-charcoal">{fullName}</strong>. Our senior counsel team at Shreenath Architects has reserved space on <strong className="text-brand-charcoal">{preferredDate}</strong> regarding your <strong className="text-brand-charcoal">{projectType}</strong>.
                </p>

                <div className="my-8 py-6 px-8 bg-brand-cream/50 rounded-none max-w-md mx-auto text-left border border-brand-oak-light/10 space-y-3">
                  <div className="flex justify-between text-xs">
                    <span className="text-brand-charcoal-muted font-mono uppercase tracking-wider">OFFICE Location :</span>
                    <span className="text-brand-charcoal font-medium text-right font-sans">Nilamber Circle, Vadodara</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-brand-charcoal-muted font-mono uppercase tracking-wider">ASSISTANT CONTACT :</span>
                    <a href={`tel:${OFFICE_CONTACT_INFO.phone}`} className="text-brand-oak font-medium font-mono hover:underline">
                      {OFFICE_CONTACT_INFO.phone}
                    </a>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-brand-charcoal-muted font-mono uppercase tracking-wider">CONFERENCE :</span>
                    <span className="text-brand-charcoal font-medium">Complimentary Valet Provided</span>
                  </div>
                </div>

                <div className="text-center">
                  <button
                    onClick={handleReset}
                    className="px-10 py-3 bg-brand-charcoal hover:bg-brand-terracotta text-brand-sand text-xs uppercase tracking-widest font-mono rounded-none transition-all duration-300"
                    id="success-close-modal-btn"
                  >
                    Return to Studio Landing
                  </button>
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
