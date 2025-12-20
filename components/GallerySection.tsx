
import React, { useState, useEffect } from 'react';
import { X, Maximize2, ArrowRight } from 'lucide-react';

interface GalleryItem {
  id: number;
  category: string;
  image: string;
  title: string;
}

const GALLERY_DATA: GalleryItem[] = [
  { id: 1, category: 'Smile Makeovers', image: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?q=80&w=800&auto=format&fit=crop', title: 'Full Esthetic Reconstruction' },
  { id: 2, category: 'Implants', image: 'https://images.unsplash.com/photo-1445527815219-ecbfec67492e?q=80&w=800&auto=format&fit=crop', title: 'Precision Titanium Implant' },
  { id: 3, category: 'Veneers', image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=800&auto=format&fit=crop', title: 'Porcelain Veneer Application' },
  { id: 4, category: 'Aligners', image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=800&auto=format&fit=crop', title: 'Clear Aligner Treatment' },
  { id: 5, category: 'Full Mouth Rehab', image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=800&auto=format&fit=crop', title: 'Complex Rehabilitation Case' },
  { id: 6, category: 'Smile Makeovers', image: 'https://images.unsplash.com/photo-1468493858157-0da44aaf1d13?q=80&w=800&auto=format&fit=crop', title: 'Digital Smile Design' },
  { id: 7, category: 'Veneers', image: 'https://images.unsplash.com/photo-1559839734-2b71f1536783?q=80&w=2070&auto=format&fit=crop', title: 'Esthetic Restoration' },
  { id: 8, category: 'Implants', image: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?q=80&w=800&auto=format&fit=crop', title: 'Single Tooth Replacement' },
];

const CATEGORIES = ['All', 'Smile Makeovers', 'Implants', 'Veneers', 'Aligners', 'Full Mouth Rehab'];

const GallerySection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const filteredItems = activeFilter === 'All' 
    ? GALLERY_DATA 
    : GALLERY_DATA.filter(item => item.category === activeFilter);

  // Close lightbox on escape key
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedImage(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  return (
    <section id="gallery" className="py-32 bg-brand-cream scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 space-y-6">
          <h2 className="text-[10px] font-bold tracking-[0.4em] text-brand-purple uppercase">Clinical Excellence</h2>
          <h3 className="text-4xl md:text-6xl font-serif-elegant italic text-brand-dark">
            The <span className="not-italic uppercase font-bold tracking-tighter">Gallery</span> of Results
          </h3>
          <p className="text-gray-500 max-w-xl mx-auto">
            Witness the transformation. Our clinical results speak to our commitment to precision, Esthetics, and long-term health.
          </p>
        </div>

        {/* Filter Bar and CTA */}
        <div className="flex flex-col items-center gap-10 mb-16">
          <div className="flex flex-wrap justify-center gap-4">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-6 py-2 rounded-full text-[10px] font-bold tracking-widest uppercase transition-all duration-300 ${
                  activeFilter === cat 
                  ? 'bg-brand-dark text-white shadow-lg' 
                  : 'bg-white text-gray-400 hover:text-brand-purple border border-gray-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          
          <div className="reveal delay-100">
            <a 
              href="#contact" 
              className="group inline-flex items-center gap-4 bg-brand-purple text-white px-12 py-5 rounded-full text-xs font-bold tracking-[0.25em] uppercase hover:bg-brand-dark transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
            >
              Book a Consultation
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <div 
              key={item.id} 
              className="group relative aspect-square rounded-[30px] overflow-hidden cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-500"
              onClick={() => setSelectedImage(item)}
            >
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-brand-dark transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <Maximize2 size={20} />
                </div>
              </div>
              <div className="absolute bottom-6 left-6 right-6 translate-y-8 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                <p className="text-[10px] font-bold uppercase tracking-widest text-brand-gold mb-1">{item.category}</p>
                <h4 className="text-sm font-bold text-white tracking-tight">{item.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox / Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center p-6 transition-all duration-500 animate-in fade-in"
          onClick={() => setSelectedImage(null)}
        >
          <button 
            className="absolute top-10 right-10 text-white/50 hover:text-white transition-colors p-2"
            onClick={() => setSelectedImage(null)}
          >
            <X size={40} strokeWidth={1} />
          </button>
          
          <div 
            className="max-w-5xl w-full flex flex-col items-center gap-8"
            onClick={e => e.stopPropagation()}
          >
            <div className="relative w-full aspect-[4/3] max-h-[70vh] rounded-[40px] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-500">
              <img 
                src={selectedImage.image} 
                className="w-full h-full object-cover" 
                alt={selectedImage.title}
              />
            </div>
            
            <div className="text-center space-y-2 animate-in slide-in-from-bottom-4 duration-700 delay-200">
              <span className="text-xs font-bold tracking-[0.4em] text-brand-gold uppercase">
                {selectedImage.category}
              </span>
              <h4 className="text-2xl md:text-3xl font-serif-elegant italic text-white">
                {selectedImage.title}
              </h4>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default GallerySection;
