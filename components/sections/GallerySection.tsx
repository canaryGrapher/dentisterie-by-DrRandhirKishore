'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Cross2Icon, ZoomInIcon, ArrowRightIcon } from '@radix-ui/react-icons';
import { GALLERY_DATA, GALLERY_CATEGORIES, type GalleryItem } from '@/data/gallery';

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
            {GALLERY_CATEGORIES.map(cat => (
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
            <Link 
              href="#contact" 
              className="group inline-flex items-center gap-4 bg-brand-purple text-white px-12 py-5 rounded-full text-xs font-bold tracking-[0.25em] uppercase hover:bg-brand-dark transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
            >
              Book a Consultation
              <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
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
              <Image 
                src={item.image} 
                fill
                alt={item.title} 
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-brand-dark transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <ZoomInIcon className="w-5 h-5" />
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
            <Cross2Icon className="w-10 h-10" />
          </button>
          
          <div 
            className="max-w-5xl w-full flex flex-col items-center gap-8"
            onClick={e => e.stopPropagation()}
          >
            <div className="relative w-full aspect-[4/3] max-h-[70vh] rounded-[40px] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-500">
              <Image 
                src={selectedImage.image} 
                fill
                className="object-cover" 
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

