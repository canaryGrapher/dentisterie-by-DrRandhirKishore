'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronRightIcon } from '@radix-ui/react-icons';
import { SERVICES } from '@/data/services';

/** Flagship services have their own cards above, so the grid shows the other treatments. */
const FLAGSHIP_IDS = ['smile-design', 'full-mouth-rehabilitation'];

const ServicesSection: React.FC = () => {

  return (
    <section id="treatments" className="py-24 md:py-32 bg-white scroll-mt-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 items-end">
          <div className="lg:col-span-8">
            <p className="text-[10px] font-bold tracking-[0.5em] text-brand-purple uppercase mb-5">Curated Dental Excellence</p>
            <h2 className="text-5xl md:text-6xl font-serif-elegant italic text-brand-dark leading-[1.1]">
              Treatments in <span className="not-italic uppercase font-bold tracking-tighter">Greater Kailash 1</span>
            </h2>
          </div>
          <div className="lg:col-span-4">
             <div className="border-l border-brand-gold pl-6 py-1">
               <p className="text-lg text-gray-500 leading-relaxed italic font-light">
                 &ldquo;Every treatment is a bespoke journey of artistry and science.&rdquo;
               </p>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.filter((s) => !FLAGSHIP_IDS.includes(s.id)).map((s) => (
            <Link
              key={s.id}
              href={`/services/${s.id}`}
              className="group bg-brand-cream rounded-[40px] p-4 pb-10 hover:bg-brand-purple transition-all duration-700 hover:-translate-y-2 flex flex-col h-full border border-gray-50 shadow-sm hover:shadow-2xl"
            >
              {/* Service Image Container */}
              <div className="relative w-full aspect-[4/3] rounded-[32px] overflow-hidden mb-8 group-hover:shadow-lg transition-all duration-500">
                <Image 
                  src={s.image} 
                  fill
                  alt={`${s.title} at Dentisterie, Greater Kailash 1`} 
                  className="object-cover group-hover:scale-110 transition-all duration-1000"
                />
                <div className="absolute inset-0 bg-brand-purple/5 group-hover:bg-transparent transition-colors duration-700"></div>
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full border border-white/20">
                  <span className="text-[8px] font-bold tracking-widest uppercase text-brand-purple">{s.tag}</span>
                </div>
              </div>
              
              <div className="space-y-4 flex-grow px-6">
                <h3 className="text-2xl font-bold text-brand-dark group-hover:text-white transition-colors tracking-tight">{s.title}</h3>
                <p className="text-sm text-gray-500 group-hover:text-white/80 leading-relaxed transition-colors font-light">
                  {s.description}
                </p>
              </div>
              
              <div className="mt-8 pt-6 border-t border-gray-100 group-hover:border-white/20 transition-colors mx-6">
                <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-brand-dark group-hover:text-brand-gold transition-colors">
                  Explore Treatment <ChevronRightIcon className="w-[14px] h-[14px] group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;

