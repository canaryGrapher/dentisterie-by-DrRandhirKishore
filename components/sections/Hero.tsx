'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRightIcon, StarIcon } from '@radix-ui/react-icons';
import { TESTIMONIALS } from '@/data/testimonials';
import { CLINIC_INFO } from '@/data/clinic';
import { PAGES } from '@/data/seo';
import { BOOK_HREF, WHATSAPP_HREF } from '@/lib/site';

const Hero: React.FC = () => {
  // Use all testimonials (4 or more)
  const testimonials = TESTIMONIALS.length >= 4 ? TESTIMONIALS : [...TESTIMONIALS, ...TESTIMONIALS].slice(0, 4);

  return (
    <section id="home" className="relative min-h-[90vh] lg:min-h-screen flex flex-col justify-start lg:justify-center bg-brand-offwhite pt-28 md:pt-32 lg:pt-36 overflow-hidden">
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
              <StarIcon className="w-3 h-3 text-brand-purple fill-current" />
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-brand-purple">Clinical Excellence</span>
            </div>
            <p className="text-[11px] font-bold tracking-[0.6em] text-brand-wood uppercase ml-1 italic opacity-80">Smile beyond ordinary</p>
          </div>
          
          <div className="space-y-8">
            <p aria-hidden="true" className="text-6xl md:text-8xl lg:text-[110px] font-serif-elegant italic text-brand-dark leading-[0.9] relative">
              The Art of <br />
              <span className="not-italic font-bold tracking-tighter uppercase text-brand-purple block mt-2">Precision</span>
              <span className="absolute -bottom-4 left-0 w-48 h-1 bg-brand-gold/30 blur-[2px]"></span>
            </p>
            <h1 className="text-2xl md:text-3xl font-bold text-brand-dark leading-snug max-w-xl">
              {PAGES.home.h1}
            </h1>
            <p className="text-lg md:text-xl text-gray-500 leading-relaxed max-w-lg font-light">
              {PAGES.home.subheading}
            </p>
          </div>
          
          <div className="flex flex-wrap items-center gap-6 md:gap-10 pt-4">
            <Link href={BOOK_HREF} className="group bg-brand-dark text-white px-10 md:px-14 py-5 md:py-6 rounded-full text-[10px] font-bold tracking-[0.3em] uppercase hover:bg-brand-purple transition-all flex items-center gap-4 shadow-2xl hover:shadow-brand-purple/20 transform hover:-translate-y-1 active:scale-95">
               Book Appointment <ArrowRightIcon className="w-[18px] h-[18px] group-hover:translate-x-2 transition-transform" />
            </Link>
            <Link href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className="bg-brand-whatsapp text-brand-dark px-10 py-5 md:py-6 rounded-full text-[10px] font-bold tracking-[0.3em] uppercase hover:opacity-90 transition-opacity">
              WhatsApp Us
            </Link>
          </div>
        </div>

        {/* Expansive Visual Area */}
        <div className="relative mt-16 lg:mt-0 h-full flex items-center justify-end reveal delay-200">
          <div className="relative w-full lg:w-[110%] aspect-[4/5] lg:aspect-square">
            <div className="absolute inset-0 rounded-[60px] md:rounded-[100px] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] border-[16px] md:border-[24px] border-white group">
              <Image 
                src="https://ik.imagekit.io/dentisterie/Main%20Website/logo.jpg" 
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-1000" 
                alt="Dentisterie dental clinic in Greater Kailash 1, New Delhi"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-purple/10 via-transparent to-brand-glow/10 pointer-events-none"></div>
            </div>
            
            {/* Floating Detail Overlay */}
            <div className="absolute -bottom-10 -left-6 md:-left-12 bg-white p-8 md:p-10 rounded-[40px] shadow-2xl border border-brand-stone max-w-[280px] md:max-w-[320px] backdrop-blur-sm bg-white/95">
              <div className="flex items-center gap-4">
                 <div className="w-3 h-fit rounded-full bg-brand-purple animate-pulse"></div>
                 <div className="flex flex-col">
                   <span className="text-[10px] font-bold uppercase tracking-widest text-brand-purple">Open {CLINIC_INFO.hours.weekdays}</span>
                   <span className="text-[9px] font-bold text-gray-400">{CLINIC_INFO.hours.time}</span>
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
          <div className="flex animate-testimonial-marquee group-hover:pause-animation items-center gap-20 w-max px-6">
            {[...testimonials, ...testimonials].map((t, i) => (
              <div key={i} className="inline-block relative max-w-[30vw] min-w-[280px]">
                <div className="flex items-start gap-2 pr-4">
                  <div className="text-brand-purple/20 text-5xl md:text-6xl font-serif-elegant leading-none flex-shrink-0">&ldquo;</div>
                  <div className="flex flex-col gap-2 flex-1 min-w-0">
                    <p className="text-lg md:text-xl font-serif-elegant italic text-gray-700 whitespace-normal break-words leading-relaxed">
                      {t.text}
                    </p>
                    <div className="flex items-center gap-3 flex-wrap">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-brand-dark">{t.name}</span>
                      <span className="w-1 h-1 rounded-full bg-brand-stone"></span>
                      <span className="text-[10px] uppercase tracking-widest text-brand-wood">{t.location || 'New Delhi'}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

