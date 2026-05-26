import React, { useState, useEffect } from 'react';
import { Phone, MapPin, Clock, Calendar, CheckCircle2, MessageSquare, AlertCircle, ArrowRight, Sparkles } from 'lucide-react';
import { OFFICE_CONTACT_INFO } from '../data';
import { ConsultationRequest } from '../types';

export default function ContactSection() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [projectType, setProjectType] = useState('Residential Architecture');
  const [description, setDescription] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  
  const [savedConsultations, setSavedConsultations] = useState<ConsultationRequest[]>([]);
  const [submittedInline, setSubmittedInline] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Load any local consultations to display in a premier "Your Bookings" card
  useEffect(() => {
    const loadConsultations = () => {
      const existing = localStorage.getItem('shreenath_consultations');
      if (existing) {
        setSavedConsultations(JSON.parse(existing));
      }
    };
    
    loadConsultations();
    
    // Add event listener to refresh bookings when the modal submits
    window.addEventListener('storage', loadConsultations);
    
    // Create a custom interval to check for updates
    const interval = setInterval(loadConsultations, 1500);
    
    return () => {
      window.removeEventListener('storage', loadConsultations);
      clearInterval(interval);
    };
  }, []);

  const handleInlineSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !phone || !preferredDate) {
      setErrorMsg('Please fill in all mandatory fields.');
      return;
    }

    setErrorMsg('');
    const newRequest: ConsultationRequest = {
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
    const updated = [newRequest, ...existingRequests];
    localStorage.setItem('shreenath_consultations', JSON.stringify(updated));
    setSavedConsultations(updated);

    // Show quick confirmation
    setSubmittedInline(true);
    
    // Reset form fields
    setFullName('');
    setEmail('');
    setPhone('');
    setDescription('');
    setPreferredDate('');

    setTimeout(() => {
      setSubmittedInline(false);
    }, 5000);
  };

  const handleClearSessions = () => {
    localStorage.removeItem('shreenath_consultations');
    setSavedConsultations([]);
  };

  return (
    <section id="contact" className="py-24 sm:py-32 bg-brand-sand/70 border-t border-brand-oak-light/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Title and metadata details */}
        <div className="mb-16 space-y-2 max-w-2xl text-left">
          <span className="font-mono text-xs uppercase tracking-widest text-brand-oak font-semibold block">
            Studio Coordinates
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-brand-charcoal tracking-tight">
            Connect With Our Partners
          </h2>
          <p className="text-sm text-brand-charcoal-muted max-w-lg leading-relaxed">
            Begin your structural redesign. Submit an inquiry form or visit our showroom at Nilamber Circle, Vasna Bhayli Main Road to examine custom brick models in person.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" id="contact-interactive-box">
          
          {/* Left Column: Verified Office specifications */}
          <div className="lg:col-span-5 space-y-8" id="contact-verified-details">
            
            {/* Primary Details Card */}
            <div className="bg-white border border-brand-oak-light/15 rounded-none p-8 shadow-sm space-y-6">
              
              <div className="border-b border-brand-charcoal/5 pb-4">
                <span className="text-[10px] font-mono text-brand-charcoal-muted uppercase tracking-[0.2em]">Authorized Agency</span>
                <h3 className="text-2xl font-serif font-bold text-brand-charcoal mt-1">Shreenath Architects</h3>
              </div>

              {/* Physical Location */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-none bg-brand-cream flex items-center justify-center flex-shrink-0 border border-brand-oak-light/10">
                  <MapPin className="w-5 h-5 text-brand-terracotta" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-mono uppercase tracking-wider text-brand-charcoal-muted">Studio Address :</p>
                  <p className="text-xs text-brand-charcoal font-semibold leading-relaxed">
                    {OFFICE_CONTACT_INFO.address}
                  </p>
                  <a 
                    href={OFFICE_CONTACT_INFO.gmapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-mono uppercase tracking-wider text-brand-oak hover:underline pt-1"
                  >
                    Locate on Google Maps →
                  </a>
                </div>
              </div>

              {/* Verified Phone Contact */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-none bg-brand-cream flex items-center justify-center flex-shrink-0 border border-brand-oak-light/10">
                  <Phone className="w-5 h-5 text-brand-oak" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-mono uppercase tracking-wider text-brand-charcoal-muted">Phone Inquiry :</p>
                  <a 
                    href={`tel:${OFFICE_CONTACT_INFO.phone}`}
                    className="text-sm font-mono text-brand-charcoal font-bold hover:text-brand-oak transition-colors block"
                  >
                    {OFFICE_CONTACT_INFO.phone}
                  </a>
                  <p className="text-[10px] text-brand-charcoal-muted">Direct to senior partner assistant</p>
                </div>
              </div>

              {/* Operating hours mapped */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-none bg-brand-cream flex items-center justify-center flex-shrink-0 border border-brand-oak-light/10">
                  <Clock className="w-5 h-5 text-brand-oak-light" />
                </div>
                <div className="space-y-1 w-full">
                  <p className="text-xs font-mono uppercase tracking-wider text-brand-charcoal-muted">Operational hours :</p>
                  <div className="space-y-1 pt-1 w-full">
                    {OFFICE_CONTACT_INFO.hours.map((h, i) => (
                      <div key={i} className="flex justify-between items-center text-xs w-full">
                        <span className="text-brand-charcoal font-medium">{h.days}:</span>
                        <span className="font-mono text-brand-charcoal-muted text-[11px]">{h.timing}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Holiday warning details banner */}
              <div className="p-4 bg-orange-50/50 rounded-none border border-orange-200/50 flex gap-3 text-[11px] text-orange-950 font-sans">
                <AlertCircle className="w-5 h-5 text-brand-terracotta flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-brand-charcoal">Public Holiday Schedule Notice</h4>
                  <p className="text-brand-charcoal-muted mt-0.5 leading-relaxed">
                    {OFFICE_CONTACT_INFO.holidayNotice}
                  </p>
                </div>
              </div>

            </div>

            {/* LIVE SESSIONS - Locally Saved Appointments Area */}
            {savedConsultations.length > 0 && (
              <div className="bg-white border border-brand-oak-light/15 rounded-none p-8 shadow-sm space-y-4" id="saved-sessions-card">
                <div className="flex items-center justify-between border-b border-brand-charcoal/5 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-none bg-brand-terracotta animate-pulse" />
                    <h3 className="text-sm font-mono uppercase tracking-wider text-brand-charcoal font-bold">
                      Your Scheduled Sessions ({savedConsultations.length})
                    </h3>
                  </div>
                  <button 
                    onClick={handleClearSessions}
                    className="text-[10px] font-mono text-red-700 hover:underline tracking-wider uppercase cursor-pointer"
                  >
                    Clear All
                  </button>
                </div>

                <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1" id="saved-sessions-list">
                  {savedConsultations.map((req) => (
                    <div 
                      key={req.id} 
                      className="p-3 bg-brand-sand border border-brand-oak-light/10 rounded-none text-xs space-y-1.5"
                    >
                      <div className="flex justify-between font-medium text-brand-charcoal">
                        <span>{req.fullName}</span>
                        <span className="text-brand-oak font-mono text-[10px]">{req.preferredDate}</span>
                      </div>
                      <div className="flex justify-between text-brand-charcoal-muted text-[10px]">
                        <span>Interest: <strong className="text-brand-charcoal font-sans">{req.projectType}</strong></span>
                        <span className="font-mono">{req.phone}</span>
                      </div>
                      {req.description && (
                        <p className="text-[11px] italic text-brand-charcoal-muted border-t border-dashed border-brand-charcoal/5 pt-1 line-clamp-1">
                          Brief: &ldquo;{req.description}&rdquo;
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* Right Column: In-page Quick Reservation Form */}
          <div className="lg:col-span-7" id="quick-inquiry-box">
            
            <div className="bg-white border border-brand-oak-light/15 rounded-none p-8 sm:p-10 shadow-lg relative overflow-hidden">
              <span className="font-mono text-xs uppercase tracking-widest text-brand-oak font-bold block mb-2">
                Digital Blueprint Desk
              </span>
              <h3 className="text-3xl font-serif text-brand-charcoal tracking-tight leading-tight mb-2">
                Quick Architectural Brief
              </h3>
              <p className="text-xs text-brand-charcoal-muted mb-8 leading-relaxed">
                Outline your property dimension design scope. A senior catalog representative will reach out in 24 hours to coordinate material samples.
              </p>

              {submittedInline ? (
                <div className="p-8 bg-green-50 rounded-none border border-green-200 text-center space-y-4" id="inline-success-banner">
                  <div className="w-12 h-12 bg-green-100 flex items-center justify-center rounded-none mx-auto">
                    <CheckCircle2 className="w-6 h-6 text-green-700" />
                  </div>
                  <h4 className="text-lg font-serif font-bold text-brand-charcoal">Brief Logged!</h4>
                  <p className="text-xs text-brand-charcoal-muted leading-relaxed max-w-sm mx-auto">
                    We have securely persisted your project request. It is listed on your dashboard at the left, and is active in our Nilamber office register.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleInlineSubmit} className="space-y-6" id="inline-brief-form">
                  {errorMsg && (
                    <p className="p-3 bg-red-50 text-red-800 text-xs rounded border border-red-200">
                      {errorMsg}
                    </p>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-brand-charcoal font-medium mb-1.5">
                        Client Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Tanvir Vhora"
                        className="w-full px-4 py-3 bg-white border border-brand-charcoal/10 rounded-none focus:border-brand-oak focus:outline-none transition-colors text-xs text-brand-charcoal"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-brand-charcoal font-medium mb-1.5">
                        Phone *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. +91 76002 10409"
                        className="w-full px-4 py-3 bg-white border border-brand-charcoal/10 rounded-none focus:border-brand-oak focus:outline-none transition-colors text-xs text-brand-charcoal"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-brand-charcoal font-medium mb-1.5">
                        Client Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. client@shreenath.com"
                        className="w-full px-4 py-3 bg-white border border-brand-charcoal/10 rounded-none focus:border-brand-oak focus:outline-none transition-colors text-xs text-brand-charcoal"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-brand-charcoal font-medium mb-1.5">
                        Preferred Date *
                      </label>
                      <input
                        type="date"
                        required
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full px-4 py-3 bg-white border border-brand-charcoal/10 rounded-none focus:border-brand-oak focus:outline-none transition-colors text-xs text-brand-charcoal font-mono"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-brand-charcoal font-medium mb-1.5">
                      Architectural Category *
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {[
                        { label: 'Bespoke Interiors', val: 'Bespoke Interiors' },
                        { label: 'Residential Villas', val: 'Residential Architecture' },
                        { label: 'Corporate Office', val: 'Commercial & Corporate Spaces' }
                      ].map((item) => (
                        <button
                          key={item.val}
                          type="button"
                          onClick={() => setProjectType(item.val)}
                          className={`p-3 border rounded-none text-xs font-medium text-center transition-all cursor-pointer ${
                            projectType === item.val
                              ? 'bg-brand-charcoal text-white border-brand-charcoal shadow-sm'
                              : 'bg-white border-brand-charcoal/10 text-brand-charcoal hover:bg-brand-sand'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-brand-charcoal font-medium mb-1.5">
                      Dimensions / Design Request Scope
                    </label>
                    <textarea
                      rows={3}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Specify your site size (e.g. 3000 sq ft), local region in Vadodara, or specific luxury requirements..."
                      className="w-full px-4 py-3 bg-white border border-brand-charcoal/10 rounded-none focus:border-brand-oak focus:outline-none transition-colors text-xs text-brand-charcoal resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-brand-charcoal hover:bg-brand-terracotta text-brand-sand text-xs uppercase tracking-widest font-mono font-bold rounded-none transition-all duration-300 flex items-center justify-center gap-2.5 group cursor-pointer shadow-md"
                    id="submit-brief-btn"
                  >
                    Submit Layout Specifications
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>

                </form>
              )}

            </div>

          </div>

        </div>

        {/* Sub-Footer luxury branding ribbon */}
        <div className="mt-20 pt-10 border-t border-brand-charcoal/10 flex flex-col md:flex-row items-center justify-between gap-6" id="footer-ribbon">
          <div className="text-center md:text-left flex flex-col gap-1">
            <h4 className="font-serif text-base font-bold text-brand-charcoal">
              Shreenath Architects
            </h4>
            <p className="text-[10px] uppercase font-mono tracking-widest text-[#B79069]">
              Vadodara&apos;s benchmark for spatial harmony • Nilamber Circle
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-[10px] uppercase font-mono tracking-widest">
            <a href="#home" className="text-brand-charcoal-muted hover:text-brand-oak transition-colors">Home</a>
            <a href="#projects" className="text-brand-charcoal-muted hover:text-brand-oak transition-colors">Projects</a>
            <a href="#about" className="text-brand-charcoal-muted hover:text-brand-oak transition-colors">About</a>
            <a href="#services" className="text-brand-charcoal-muted hover:text-brand-oak transition-colors">Services</a>
            <a href="#contact" className="text-brand-charcoal-muted hover:text-brand-oak transition-colors">Contact</a>
          </div>

          <div className="text-center md:text-right">
            <span className="text-[10.5px] font-mono text-brand-charcoal-muted block">
              &copy; 2026 Shreenath Architects. All Rights Reserved.
            </span>
            <span className="text-[9px] font-mono text-[#D2B48C]/70 tracking-widest block uppercase mt-0.5">
              Drafted with spatial discipline & structural honesty
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
