
import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

const Hero: React.FC = () => {
  const testimonials = [
    { 
      name: 'Sarah J.', 
      text: 'Precision that feels like art. The microscopic approach changed my perspective.',
      location: 'New Delhi'
    },
    { 
      name: 'Michael R.', 
      text: 'The best investment in my confidence. Dr. Kishore is a true master.',
      location: 'Gurugram'
    },
    { 
      name: 'Anjali S.', 
      text: 'Warm, ethical, and world-class technology. Highly recommend.',
      location: 'South Delhi'
    }
  ];

  return (
    <section id="home" className="relative min-h-[90vh] lg:min-h-screen flex flex-col justify-start lg:justify-center bg-brand-offwhite pt-48 md:pt-56 lg:pt-0 overflow-hidden">
      {/* Background Architectural Textures */}
      <div className="absolute inset-0 checkered-pattern opacity-[0.25] -z-10"></div>
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-cream/40 -z-10 border-l border-brand-stone hidden lg:block"></div>
      
      {/* Dynamic Light Strip */}
      <div className="absolute top-0 right-[45%] w-[1px] h-full bg-gradient-to-b from-transparent via-brand-purple/10 to-transparent hidden lg:block"></div>

      <div className="max-w-[1440px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 items-center relative z-10 w-full">
        {/* Text Content Area */}
        <div className="space-y-8 md:space-y-12 lg:pr-12 reveal">
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-brand-glow shadow-sm">
              <Sparkles size={12} className="text-brand-purple" />
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-brand-purple">Clinical Excellence</span>
            </div>
            <p className="text-[11px] font-bold tracking-[0.6em] text-brand-wood uppercase ml-1 italic opacity-80">Smile beyond ordinance</p>
          </div>
          
          <div className="space-y-8">
            <h1 className="text-6xl md:text-8xl lg:text-[110px] font-serif-elegant italic text-brand-dark leading-[0.9] relative">
              The Art of <br /> 
              <span className="not-italic font-bold tracking-tighter uppercase text-brand-purple block mt-2">Precision</span>
              <div className="absolute -bottom-4 left-0 w-48 h-1 bg-brand-gold/30 blur-[2px]"></div>
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 leading-relaxed max-w-lg font-light">
              Where world-class science meets the hospitality of a boutique sanctuary. Crafted for the discerning.
            </p>
          </div>
          
          <div className="flex flex-wrap items-center gap-6 md:gap-10 pt-4">
            <a href="#contact" className="group bg-brand-dark text-white px-10 md:px-14 py-5 md:py-6 rounded-full text-[10px] font-bold tracking-[0.3em] uppercase hover:bg-brand-purple transition-all flex items-center gap-4 shadow-2xl hover:shadow-brand-purple/20 transform hover:-translate-y-1 active:scale-95">
               Book Appointment <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
            </a>
          </div>
        </div>

        {/* Expansive Visual Area */}
        <div className="relative mt-16 lg:mt-0 h-full flex items-center justify-end reveal delay-200">
          <div className="relative w-full lg:w-[110%] aspect-[4/5] lg:aspect-square">
            <div className="absolute inset-0 rounded-[60px] md:rounded-[100px] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] border-[16px] md:border-[24px] border-white group">
              <img 
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2070&auto=format&fit=crop" 
                className="w-full h-full object-cover grayscale-[0.1] contrast-[1.05] group-hover:scale-105 transition-transform duration-1000" 
                alt="Boutique Clinic"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-purple/10 via-transparent to-brand-glow/10 pointer-events-none"></div>
            </div>
            
            {/* Floating Detail Overlay */}
            <div className="absolute -bottom-10 -left-6 md:-left-12 bg-white p-8 md:p-10 rounded-[40px] shadow-2xl border border-brand-stone max-w-[280px] md:max-w-[320px] backdrop-blur-sm bg-white/95">
              <div className="flex items-center gap-4">
                 <div className="w-3 h-fit rounded-full bg-brand-purple animate-pulse"></div>
                 <div className="flex flex-col">
                   <span className="text-[10px] font-bold uppercase tracking-widest text-brand-purple">Open Monday to Friday</span>
                   <span className="text-[9px] font-bold text-gray-400">10:00 AM — 07:00 PM</span>
                 </div>
              </div>
            </div>

            {/* Architectural light element overlaying the gap */}
            <div className="absolute -top-20 -right-20 w-80 h-80 border border-brand-glow rounded-full -z-10 opacity-30 animate-pulse"></div>
          </div>
        </div>
      </div>

      {/* Tighter Marquee */}
      <div className="mt-16 py-8 border-y border-brand-stone/30 bg-white/40 reveal delay-300">
        <div className="group overflow-hidden whitespace-nowrap relative">
          <div className="flex animate-testimonial-marquee group-hover:pause-animation items-center gap-20 md:gap-40 w-max px-6">
            {[...testimonials, ...testimonials].map((t, i) => (
              <div key={i} className="inline-block relative min-w-[300px] md:min-w-[500px]">
                <div className="flex items-start gap-6">
                  <div className="text-brand-purple/20 text-6xl font-serif-elegant">“</div>
                  <div className="flex flex-col gap-4">
                    <p className="text-xl md:text-2xl font-serif-elegant italic text-gray-700 leading-snug whitespace-normal">
                      {t.text}
                    </p>
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-brand-dark">{t.name}</span>
                      <span className="w-1 h-1 rounded-full bg-brand-stone"></span>
                      <span className="text-[10px] uppercase tracking-widest text-brand-wood">{t.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes testimonial-marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-testimonial-marquee {
          animation: testimonial-marquee 40s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;
