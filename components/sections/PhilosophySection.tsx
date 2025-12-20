'use client';

import React from 'react';
import { PHILOSOPHY_SECTIONS } from '@/data/philosophy';

const PhilosophySection: React.FC = () => {
  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 checkered-pattern opacity-[0.4] -z-10"></div>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-16 relative">
          <div className="absolute top-0 left-1/3 w-[1px] h-full bg-brand-stone hidden md:block opacity-50"></div>
          <div className="absolute top-0 left-2/3 w-[1px] h-full bg-brand-stone hidden md:block opacity-50"></div>

          {PHILOSOPHY_SECTIONS.map((section, index) => (
            <div key={index} className="space-y-6 md:space-y-8 p-4 group">
              <div className="text-5xl md:text-6xl font-serif-elegant italic text-brand-glow group-hover:text-brand-purple transition-colors duration-500">{section.number}</div>
              <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-tighter text-brand-dark">
                {section.title} <br /> {section.titleSecond}
              </h2>
              <div className="w-12 h-[2px] bg-brand-purple group-hover:w-20 transition-all duration-500"></div>
              <p className="text-gray-500 leading-relaxed font-light text-base md:text-lg">{section.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PhilosophySection;

