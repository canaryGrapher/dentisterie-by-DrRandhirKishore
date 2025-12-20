
import React, { useState } from 'react';
import { MapPin, Phone, MessageSquare, Clock, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import { CLINIC_INFO } from '@/data/clinic';

const ContactSection = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setIsSubmitted(true);
    }, 1500);
  };

  const inputClasses = "w-full bg-brand-cream border-none rounded-xl px-5 py-4 focus:ring-2 focus:ring-brand-purple/10 text-sm transition-all outline-none h-[54px]";
  const labelClasses = "text-[9px] uppercase tracking-[0.2em] font-bold text-gray-400 block mb-2";

  return (
    <section id="contact" className="py-24 md:py-32 bg-brand-cream relative overflow-hidden scroll-mt-24">
      {/* Decorative architectural elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full checkered-pattern opacity-[0.2] -z-10"></div>
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-brand-purple/5 rounded-full blur-[120px] -z-10"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-20 items-start">
          
          {/* Left Column: Hospitality Context & Info Grid */}
          <div className="lg:w-1/2 space-y-12">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 bg-brand-purple/5 px-4 py-2 rounded-full border border-brand-purple/10">
                <Sparkles size={12} className="text-brand-purple" />
                <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-brand-purple">Guest Relations</span>
              </div>
              <div className="space-y-4">
                <h2 className="text-5xl md:text-7xl font-serif-elegant italic text-brand-dark leading-[0.9]">
                  Experience <br />
                  <span className="not-italic font-bold uppercase tracking-tighter text-brand-purple">Luxury Care</span>
                </h2>
                <div className="w-24 h-1 bg-brand-gold rounded-full"></div>
              </div>
              <p className="text-gray-500 leading-relaxed text-xl max-w-lg font-light">
                Our concierge team is dedicated to curating an environment of absolute comfort and precision. Reach out to schedule your private consultation.
              </p>
            </div>

            {/* Info Cards Grid (2x2 Layout) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Location Card */}
              <a 
                href="https://maps.app.goo.gl/XxC1Ey2ESTqvFxpb9" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white p-6 rounded-[32px] border border-transparent hover:border-brand-purple/20 shadow-sm hover:shadow-xl transition-all duration-500 group flex flex-col justify-between h-48"
              >
                <div className="w-12 h-12 rounded-2xl bg-brand-purple/5 flex items-center justify-center text-brand-purple group-hover:bg-brand-purple group-hover:text-white transition-all">
                  <MapPin size={22} />
                </div>
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">The Boutique</h4>
                  <p className="text-sm font-medium text-brand-dark">{CLINIC_INFO.location.address}</p>
                  <span className="text-[9px] text-brand-purple font-bold uppercase tracking-widest mt-2 block opacity-0 group-hover:opacity-100 transition-opacity">View Location</span>
                </div>
              </a>

              {/* Hours Card */}
              <div className="bg-white p-6 rounded-[32px] border border-transparent shadow-sm hover:shadow-xl transition-all duration-500 group flex flex-col justify-between h-48">
                <div className="w-12 h-12 rounded-2xl bg-brand-purple/5 flex items-center justify-center text-brand-purple group-hover:bg-brand-purple group-hover:text-white transition-all">
                  <Clock size={22} />
                </div>
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Clinic Hours</h4>
                  <p className="text-sm font-bold text-brand-dark">Mon — Sun</p>
                  <p className="text-[11px] text-brand-purple font-medium">10:00 AM — 07:00 PM</p>
                </div>
              </div>

              {/* Phone Card */}
              <a 
                href="tel:+918595354050"
                className="bg-white p-6 rounded-[32px] border border-transparent hover:border-brand-purple/20 shadow-sm hover:shadow-xl transition-all duration-500 group flex flex-col justify-between h-48"
              >
                <div className="w-12 h-12 rounded-2xl bg-brand-purple/5 flex items-center justify-center text-brand-purple group-hover:bg-brand-purple group-hover:text-white transition-all">
                  <Phone size={22} />
                </div>
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Concierge Line</h4>
                  <p className="text-lg font-bold text-brand-purple">+91 8595354050</p>
                  <span className="text-[9px] text-brand-purple font-bold uppercase tracking-widest mt-2 block opacity-0 group-hover:opacity-100 transition-opacity">Call Now</span>
                </div>
              </a>

              {/* WhatsApp Card - Matches other buttons' white layout */}
              <a 
                href="https://wa.me/8595354050" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white p-6 rounded-[32px] border border-transparent hover:border-brand-whatsapp/20 shadow-sm hover:shadow-xl transition-all duration-500 group flex flex-col justify-between h-48"
              >
                <div className="w-12 h-12 rounded-2xl bg-brand-whatsapp/5 flex items-center justify-center text-brand-whatsapp group-hover:bg-brand-whatsapp group-hover:text-white transition-all">
                  <MessageSquare size={22} />
                </div>
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Instant Messaging</h4>
                  <p className="text-sm font-bold text-brand-dark">Text us on WhatsApp</p>
                  <span className="text-[9px] text-brand-whatsapp font-bold uppercase tracking-widest mt-2 block opacity-0 group-hover:opacity-100 transition-opacity">Chat Now</span>
                </div>
              </a>
            </div>
          </div>

          {/* Right Column: Prominent Appointment Form */}
          <div className="lg:w-1/2 w-full">
            <div className="bg-white rounded-[60px] p-8 md:p-14 shadow-2xl shadow-brand-purple/5 border border-white relative overflow-hidden group">
              {/* Subtle top light effect */}
              <div className="absolute top-0 left-0 w-full h-1.5 linear-light-horizontal opacity-30"></div>
              
              {!isSubmitted ? (
                <div className="relative z-10">
                  <div className="mb-10 text-center">
                    <h3 className="text-3xl font-serif-elegant italic text-brand-dark mb-2">Request Consultation</h3>
                    <p className="text-sm text-gray-400 uppercase tracking-widest">A bespoke experience awaits you.</p>
                  </div>

                  <form className="space-y-8" onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-1">
                        <label className={labelClasses}>Full Name</label>
                        <input required type="text" className={inputClasses} placeholder="Alexander Pierce" />
                      </div>
                      <div className="space-y-1">
                        <label className={labelClasses}>Phone Number</label>
                        <input required type="tel" className={inputClasses} placeholder="+91 00000 00000" />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-1">
                        <label className={labelClasses}>Email Address</label>
                        <input required type="email" className={inputClasses} placeholder="alexander@luxury.com" />
                      </div>
                      <div className="space-y-1">
                        <label className={labelClasses}>Preferred Date</label>
                        <input required type="date" className={inputClasses} />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className={labelClasses}>Preferred Time Slot</label>
                      <div className="relative">
                        <select required className={`${inputClasses} cursor-pointer appearance-none pr-10`}>
                          <option value="">Select a slot</option>
                          <option value="10-1">10:00 AM — 01:00 PM</option>
                          <option value="1-4">01:00 PM — 04:00 PM</option>
                          <option value="4-7">04:00 PM — 07:00 PM</option>
                        </select>
                        <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-brand-purple">
                          <Clock size={16} />
                        </div>
                      </div>
                    </div>

                    <button disabled={loading} className="group w-full bg-brand-dark text-white py-6 rounded-2xl font-bold uppercase tracking-[0.4em] text-[10px] hover:bg-brand-purple transition-all flex items-center justify-center gap-4 shadow-2xl active:scale-[0.98] mt-8">
                      {loading ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      ) : (
                        <>Reserve Consultation <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" /></>
                      )}
                    </button>
                    
                    <div className="flex items-center justify-center gap-2 mt-6">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-gold animate-pulse"></div>
                      <p className="text-[9px] text-gray-400 uppercase tracking-widest">Confidential & Private</p>
                    </div>
                  </form>
                </div>
              ) : (
                <div className="py-20 flex flex-col items-center justify-center text-center space-y-8 animate-in fade-in zoom-in duration-700">
                  <div className="w-24 h-24 rounded-full bg-brand-purple/5 flex items-center justify-center text-brand-purple border border-brand-purple/10">
                    <CheckCircle2 size={48} />
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-4xl font-serif-elegant italic text-brand-dark">Sent with Care</h3>
                    <p className="text-gray-500 max-w-sm mx-auto font-light leading-relaxed">
                      Thank you for your consultation request. Our guest relations team will contact you shortly to confirm your visit.
                    </p>
                  </div>
                  <button onClick={() => setIsSubmitted(false)} className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand-purple hover:underline hover:scale-105 transition-all">Send another request</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
