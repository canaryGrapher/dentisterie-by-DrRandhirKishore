
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesSection from './components/ServicesSection';
import AboutSection from './components/AboutSection';
import GallerySection from './components/GallerySection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ServiceDetail from './components/ServiceDetail';

const App: React.FC = () => {
  const [activeService, setActiveService] = useState<any>(null);

  return (
    <div className="min-h-screen selection:bg-brand-purple selection:text-white bg-brand-offwhite">
      <Navbar />
      
      <main>
        <Hero />
        
        {/* Philosophy Section - Reduced Padding */}
        <section className="py-24 md:py-32 relative overflow-hidden">
          <div className="absolute inset-0 checkered-pattern opacity-[0.4] -z-10"></div>
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-16 relative">
              <div className="absolute top-0 left-1/3 w-[1px] h-full bg-brand-stone hidden md:block opacity-50"></div>
              <div className="absolute top-0 left-2/3 w-[1px] h-full bg-brand-stone hidden md:block opacity-50"></div>

              <div className="space-y-6 md:space-y-8 p-4 group">
                 <div className="text-5xl md:text-6xl font-serif-elegant italic text-brand-glow group-hover:text-brand-purple transition-colors duration-500">01</div>
                 <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-tighter text-brand-dark">Compassionate <br /> Hospitality</h2>
                 <div className="w-12 h-[2px] bg-brand-purple group-hover:w-20 transition-all duration-500"></div>
                 <p className="text-gray-500 leading-relaxed font-light text-base md:text-lg">We’ve redesigned the clinical experience to feel like an invitation to wellness in a curated sanctuary.</p>
              </div>
              <div className="space-y-6 md:space-y-8 p-4 group">
                 <div className="text-5xl md:text-6xl font-serif-elegant italic text-brand-glow group-hover:text-brand-purple transition-colors duration-500">02</div>
                 <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-tighter text-brand-dark">Microscopic <br /> Accuracy</h2>
                 <div className="w-12 h-[2px] bg-brand-purple group-hover:w-20 transition-all duration-500"></div>
                 <p className="text-gray-500 leading-relaxed font-light text-base md:text-lg">Utilizing 20x magnification to see what others miss. Precision is our standard for longevity.</p>
              </div>
              <div className="space-y-6 md:space-y-8 p-4 group">
                 <div className="text-5xl md:text-6xl font-serif-elegant italic text-brand-glow group-hover:text-brand-purple transition-colors duration-500">03</div>
                 <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-tighter text-brand-dark">Global <br /> Pedigree</h2>
                 <div className="w-12 h-[2px] bg-brand-purple group-hover:w-20 transition-all duration-500"></div>
                 <p className="text-gray-500 leading-relaxed font-light text-base md:text-lg">Bringing treatment protocols from Rome and Houston to GK-1. Expertise delivered with a personal touch.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Sanctuary Section - Reduced Padding */}
        <section className="py-24 md:py-32 bg-[#2D1B36] text-white overflow-hidden relative">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
              <div className="space-y-10">
                <div className="space-y-6">
                  <h2 className="text-[10px] font-bold tracking-[0.5em] text-brand-glow uppercase">The Environment</h2>
                  <h3 className="text-5xl md:text-7xl font-serif-elegant italic leading-tight">
                    Design Meets <span className="text-brand-gold not-italic font-bold uppercase tracking-tighter">Healing</span>
                  </h3>
                </div>
                <p className="text-xl text-brand-glow/70 font-light leading-relaxed max-w-lg">
                  Inspired by minimalism, our clinic in GK-1 is designed to inspire confidence. From linear backlighting to premium textures, every detail is intentional.
                </p>
                <div className="grid grid-cols-2 gap-8 pt-4">
                  <div className="space-y-2 border-l border-brand-glow/20 pl-6">
                    <div className="text-2xl font-serif-elegant text-brand-glow italic">Ambient Glow</div>
                    <div className="text-[10px] uppercase tracking-widest text-brand-glow/40">Soothing Comfort</div>
                  </div>
                  <div className="space-y-2 border-l border-brand-glow/20 pl-6">
                    <div className="text-2xl font-serif-elegant text-brand-glow italic">Boutique Art</div>
                    <div className="text-[10px] uppercase tracking-widest text-brand-glow/40">Curated Wellness</div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-[16/10] lg:aspect-[4/3] rounded-[40px] md:rounded-[60px] overflow-hidden border border-white/10 relative group shadow-2xl">
                  <img 
                    src="https://ik.imagekit.io/dentisterie/Main%20Website/Reception" 
                    alt="Luxury Dental Environment" 
                    className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-brand-purple/20 mix-blend-overlay"></div>
                </div>
                <div className="absolute -left-8 top-0 h-full w-[2px] linear-light-vertical opacity-40 hidden md:block"></div>
              </div>
            </div>
          </div>
        </section>

        <div className="reveal">
          <ServicesSection onExploreService={(s) => setActiveService(s)} />
        </div>
        
        <div className="reveal">
          <AboutSection />
        </div>

        <div className="reveal">
          <GallerySection />
        </div>

        <div className="reveal">
          <ContactSection />
        </div>
      </main>

      <Footer />

      {activeService && (
        <ServiceDetail 
          service={activeService} 
          onClose={() => setActiveService(null)} 
        />
      )}

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 50s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default App;
