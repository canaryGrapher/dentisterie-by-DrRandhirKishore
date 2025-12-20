'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/sections/Hero';
import PhilosophySection from '@/components/sections/PhilosophySection';
import SanctuarySection from '@/components/sections/SanctuarySection';
import ServicesSection from '@/components/sections/ServicesSection';
import AboutSection from '@/components/sections/AboutSection';
import GallerySection from '@/components/sections/GallerySection';
import ContactSection from '@/components/sections/ContactSection';
import Footer from '@/components/Footer';
import ServiceDetail from '@/components/ServiceDetail';

export default function Home() {
  const [activeService, setActiveService] = useState<any>(null);

  return (
    <div className="min-h-screen selection:bg-brand-purple selection:text-white bg-brand-offwhite">
      <Navbar />
      
      <main>
        <Hero />
        <PhilosophySection />
        <SanctuarySection />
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
    </div>
  );
}

