
import React from 'react';
import { ChevronRight } from 'lucide-react';

interface ServicesSectionProps {
  onExploreService: (service: any) => void;
}

const ServicesSection: React.FC<ServicesSectionProps> = ({ onExploreService }) => {
  const services = [
    {
      title: 'Root Canal Treatment',
      desc: 'Precision at 20x magnification for unmatched success. We treat what others miss with microscopic accuracy.',
      image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=800&auto=format&fit=crop',
      tag: 'Speciality'
    },
    {
      title: 'Dental Implants',
      desc: 'Minimally invasive restorations that look and function like natural teeth. A permanent, bio-compatible solution.',
      image: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?q=80&w=800&auto=format&fit=crop',
      tag: 'Advanced'
    },
    {
      title: 'Invisalign & Aligners',
      desc: 'Clear, comfortable path to a perfectly aligned smile without the need for traditional metal wires.',
      image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=800&auto=format&fit=crop',
      tag: 'Orthodontics'
    },
    {
      title: 'Smile Design',
      desc: 'Digital preview and facial analysis for custom veneers. Artistry meets digital precision to curate your look.',
      image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=800&auto=format&fit=crop',
      tag: 'Esthetic'
    },
    {
      title: 'Teeth Whitening',
      desc: 'Professional-grade brightening with sensitivity protection for radiant, confidence-boosting results.',
      image: 'https://images.unsplash.com/photo-1468493858157-0da44aaf1d13?q=80&w=800&auto=format&fit=crop',
      tag: 'Cosmetic'
    },
    {
      title: 'CAD-CAM Crowns',
      desc: 'Perfect fit and shade match with our in-house digital laboratory. High-strength ceramic restorations.',
      image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800&auto=format&fit=crop',
      tag: 'Digital'
    }
  ];

  return (
    <section id="services" className="py-24 md:py-32 bg-white scroll-mt-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 items-end">
          <div className="lg:col-span-8">
            <h2 className="text-[10px] font-bold tracking-[0.5em] text-brand-purple uppercase mb-5">Curated Dental Excellence</h2>
            <h3 className="text-5xl md:text-6xl font-serif-elegant italic text-brand-dark leading-[1.1]">
              Crafting <span className="not-italic uppercase font-bold tracking-tighter">Precision</span> <br /> 
              Restoring <span className="not-italic uppercase font-bold tracking-tighter">Confidence</span>
            </h3>
          </div>
          <div className="lg:col-span-4">
             <div className="border-l border-brand-gold pl-6 py-1">
               <p className="text-lg text-gray-500 leading-relaxed italic font-light">
                 "Every treatment is a bespoke journey of artistry and science."
               </p>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <div 
              key={i} 
              className="group bg-brand-cream rounded-[40px] p-4 pb-10 hover:bg-brand-purple transition-all duration-700 hover:-translate-y-2 flex flex-col h-full border border-gray-50 shadow-sm hover:shadow-2xl"
            >
              {/* Service Image Container */}
              <div className="relative w-full aspect-[4/3] rounded-[32px] overflow-hidden mb-8 group-hover:shadow-lg transition-all duration-500">
                <img 
                  src={s.image} 
                  alt={s.title} 
                  className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000" 
                />
                <div className="absolute inset-0 bg-brand-purple/5 group-hover:bg-transparent transition-colors duration-700"></div>
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full border border-white/20">
                  <span className="text-[8px] font-bold tracking-widest uppercase text-brand-purple">{s.tag}</span>
                </div>
              </div>
              
              <div className="space-y-4 flex-grow px-6">
                <h4 className="text-2xl font-bold text-brand-dark group-hover:text-white transition-colors tracking-tight">{s.title}</h4>
                <p className="text-sm text-gray-500 group-hover:text-white/80 leading-relaxed transition-colors font-light">
                  {s.desc}
                </p>
              </div>
              
              <div className="mt-8 pt-6 border-t border-gray-100 group-hover:border-white/20 transition-colors mx-6">
                <button 
                  onClick={() => onExploreService(s)}
                  className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-brand-dark group-hover:text-brand-gold transition-colors"
                >
                  Explore Treatment <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
