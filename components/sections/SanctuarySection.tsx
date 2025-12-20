'use client';

import React from 'react';
import Image from 'next/image';
import { SANCTUARY_SECTION } from '@/data/philosophy';

const SanctuarySection: React.FC = () => {
  return (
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
              {SANCTUARY_SECTION.description}
            </p>
            <div className="grid grid-cols-2 gap-8 pt-4">
              {SANCTUARY_SECTION.features.map((feature, index) => (
                <div key={index} className="space-y-2 border-l border-brand-glow/20 pl-6">
                  <div className="text-2xl font-serif-elegant text-brand-glow italic">{feature.title}</div>
                  <div className="text-[10px] uppercase tracking-widest text-brand-glow/40">{feature.subtitle}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[16/10] lg:aspect-[4/3] rounded-[40px] md:rounded-[60px] overflow-hidden border border-white/10 relative group shadow-2xl">
              <Image 
                src={SANCTUARY_SECTION.image}
                fill
                alt="Luxury Dental Environment" 
                className="object-cover transition-all duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-brand-purple/20 mix-blend-overlay"></div>
            </div>
            <div className="absolute -left-8 top-0 h-full w-[2px] linear-light-vertical opacity-40 hidden md:block"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SanctuarySection;

