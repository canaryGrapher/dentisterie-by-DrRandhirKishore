'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  Cross2Icon, 
  CheckCircledIcon, 
  ArrowRightIcon, 
  StarIcon,
  ActivityLogIcon,
  ClockIcon
} from '@radix-ui/react-icons';
import { SERVICE_DETAILS, DEFAULT_SERVICE_DETAIL } from '@/data/serviceDetails';
import { CLINIC_INFO } from '@/data/clinic';

interface ProcessStep {
  label: string;
  image: string;
  description: string;
}

interface ServiceDetailProps {
  service: {
    title: string;
    desc: string;
    tag: string;
  };
  onClose: () => void;
}

const ServiceDetail: React.FC<ServiceDetailProps> = ({ service, onClose }) => {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const details = SERVICE_DETAILS[service.title as keyof typeof SERVICE_DETAILS] || DEFAULT_SERVICE_DETAIL;

  return (
    <div className="fixed inset-0 z-[60] bg-brand-offwhite overflow-y-auto animate-in slide-in-from-bottom duration-700 ease-out">
      {/* Dynamic Header */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-2xl border-b border-gray-100 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-5">
            <div className="w-12 h-12 bg-brand-purple rounded-2xl flex items-center justify-center text-white shadow-lg shadow-brand-purple/20">
              <ActivityLogIcon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-gold">{service.tag}</p>
              <h2 className="text-2xl font-bold text-brand-dark tracking-tighter">{service.title}</h2>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-12 h-12 flex items-center justify-center bg-brand-cream hover:bg-brand-purple hover:text-white rounded-full transition-all duration-300 group"
          >
            <Cross2Icon className="w-6 h-6 group-hover:rotate-90 transition-transform" />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[60vh] w-full shrink-0 overflow-hidden">
        <Image 
          src={details.heroImage} 
          fill
          alt={service.title} 
          className="object-cover scale-105" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-offwhite via-brand-dark/10 to-transparent"></div>
        <div className="absolute bottom-20 left-0 w-full px-6">
          <div className="max-w-7xl mx-auto">
             <div className="inline-flex items-center gap-2 bg-brand-gold/20 backdrop-blur-md border border-brand-gold/30 px-5 py-2 rounded-full mb-6">
                <StarIcon className="w-[14px] h-[14px] text-brand-gold fill-current" />
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gold">Precision Boutique Protocol</span>
             </div>
             <h1 className="text-5xl md:text-9xl font-serif-elegant italic text-brand-dark leading-none drop-shadow-sm">
               {service.title}
             </h1>
          </div>
        </div>
      </section>

      {/* Philosophical Overview */}
      <section className="py-24 bg-brand-offwhite border-b border-brand-stone/30">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-8">
          <h3 className="text-[10px] font-bold tracking-[0.5em] text-brand-purple uppercase">The Commitment</h3>
          <p className="text-2xl md:text-3xl font-serif-elegant italic text-gray-500 leading-relaxed">
            &ldquo;{details.overview}&rdquo;
          </p>
        </div>
      </section>

      {/* Grid-Based Treatment Pathway */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col items-center mb-24">
            <h3 className="text-4xl md:text-6xl font-serif-elegant italic text-brand-dark text-center">
              The Journey of <span className="not-italic font-bold uppercase tracking-tighter text-brand-purple">Care</span>
            </h3>
            <div className="w-24 h-1 bg-brand-gold mt-6 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-32">
            {details.process.map((step, i) => (
              <div key={i} className="group relative">
                {/* Step Connector Label */}
                <div className="flex items-center gap-4 mb-8">
                   <div className="w-14 h-14 bg-brand-purple text-white rounded-2xl flex items-center justify-center text-2xl font-serif-elegant italic shadow-lg">
                      {i + 1}
                   </div>
                   <div className="h-[1px] flex-grow bg-brand-stone group-hover:bg-brand-gold transition-colors duration-700"></div>
                </div>

                {/* Content Card */}
                <div className="space-y-8">
                  <div className="relative aspect-[16/10] rounded-[50px] overflow-hidden shadow-xl group-hover:shadow-2xl transition-all duration-700 group-hover:-translate-y-2">
                    <Image 
                      src={step.image} 
                      fill
                      alt={step.label} 
                      className="object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105" 
                    />
                    <div className="absolute inset-0 bg-brand-purple/5 opacity-50 group-hover:opacity-0 transition-opacity"></div>
                  </div>
                  
                  <div className="space-y-4 px-2">
                    <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand-gold">Stage 0{i + 1}</h4>
                    <h5 className="text-3xl md:text-4xl font-serif-elegant italic text-brand-dark group-hover:text-brand-purple transition-colors">{step.label}</h5>
                    <p className="text-lg text-gray-500 font-light leading-relaxed max-w-lg">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
            
            {/* Final Outcome Card */}
            <div className="bg-brand-dark rounded-[50px] p-12 flex flex-col justify-center items-start border border-brand-purple/20 shadow-2xl relative overflow-hidden group">
               <div className="absolute -top-24 -right-24 w-64 h-64 bg-brand-purple/20 rounded-full blur-[80px]"></div>
               <div className="w-20 h-20 bg-brand-purple/30 rounded-3xl flex items-center justify-center text-brand-glow mb-10 border border-brand-purple/30 relative z-10">
                  <CheckCircledIcon className="w-10 h-10" />
               </div>
               <h3 className="text-4xl md:text-5xl font-serif-elegant italic text-white mb-6 relative z-10">
                 Precision Meets <br /> <span className="text-brand-gold not-italic font-bold uppercase tracking-tighter">Permanence</span>
               </h3>
               <p className="text-brand-glow/60 font-light leading-relaxed mb-10 max-w-xs relative z-10">
                 Every step in our clinical protocol is designed to ensure that your restoration lasts a lifetime.
               </p>
               <Link 
                href="#contact"
                onClick={onClose}
                className="bg-brand-gold text-brand-dark px-10 py-5 rounded-full font-bold uppercase tracking-[0.3em] text-[10px] hover:bg-white transition-all shadow-xl flex items-center gap-3 relative z-10"
               >
                 Book Consultation <ArrowRightIcon className="w-[14px] h-[14px]" />
               </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Footnotes */}
      <section className="py-24 bg-brand-cream border-t border-brand-stone/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex gap-6 items-start group">
               <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center text-brand-purple shrink-0 shadow-sm group-hover:bg-brand-purple group-hover:text-white transition-all">
                  <ActivityLogIcon className="w-7 h-7" />
               </div>
               <div>
                  <h5 className="text-[10px] font-bold uppercase tracking-widest text-brand-gold mb-2">Scientific Success</h5>
                  <p className="text-sm text-gray-500 leading-relaxed font-light">Industry-leading outcomes achieved through microscopic diagnosis and digital planning.</p>
               </div>
            </div>
            <div className="flex gap-6 items-start group">
               <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center text-brand-purple shrink-0 shadow-sm group-hover:bg-brand-purple group-hover:text-white transition-all">
                  <ClockIcon className="w-7 h-7" />
               </div>
               <div>
                  <h5 className="text-[10px] font-bold uppercase tracking-widest text-brand-gold mb-2">Optimized Time</h5>
                  <p className="text-sm text-gray-500 leading-relaxed font-light">Efficient clinical protocols designed for maximum guest comfort without sacrificing quality.</p>
               </div>
            </div>
            <div className="flex gap-6 items-start group">
               <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center text-brand-purple shrink-0 shadow-sm group-hover:bg-brand-purple group-hover:text-white transition-all">
                  <CheckCircledIcon className="w-7 h-7" />
               </div>
               <div>
                  <h5 className="text-[10px] font-bold uppercase tracking-widest text-brand-gold mb-2">Clinical Care</h5>
                  <p className="text-sm text-gray-500 leading-relaxed font-light">Comprehensive follow-up and monitoring schedule for long-term health and stability.</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-12 bg-white border-t border-brand-stone/20 text-center">
        <p className="text-[9px] text-gray-400 uppercase tracking-[0.5em]">Dentisterie Boutique Excellence • {CLINIC_INFO.doctorName}</p>
      </footer>
    </div>
  );
};

export default ServiceDetail;
