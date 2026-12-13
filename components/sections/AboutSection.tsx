'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  StarIcon, 
  MagnifyingGlassIcon, 
  CheckIcon, 
  DesktopIcon, 
  HeartIcon 
} from '@radix-ui/react-icons';
import { CLINIC_INFO } from '@/data/clinic';

const AboutSection: React.FC = () => {
  const highlights = [
    { icon: <StarIcon className="w-5 h-5 text-brand-purple fill-current" />, label: '17+ Years' },
    { icon: <MagnifyingGlassIcon className="w-5 h-5 text-brand-purple" />, label: 'Micro-Precision' },
    { icon: <CheckIcon className="w-5 h-5 text-brand-purple" />, label: 'Italy Trained' },
    { icon: <DesktopIcon className="w-5 h-5 text-brand-purple" />, label: 'Digital Lab' },
    { icon: <HeartIcon className="w-5 h-5 text-brand-purple" />, label: 'Ethical Care' },
  ];

  return (
    <section id="about" className="py-24 md:py-32 bg-white overflow-hidden scroll-mt-32 relative">
      <div className="absolute top-0 right-0 w-1/2 h-full checkered-pattern opacity-[0.2] -z-10"></div>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="relative">
            <div className="aspect-[4/5] bg-brand-stone overflow-hidden relative z-10 rounded-tr-[80px] md:rounded-tr-[100px] shadow-2xl border-[12px] border-white">
              <Image 
                src="https://ik.imagekit.io/dentisterie/Main%20Website/Dr.%20Randhir%20Kishore?updatedAt=1766255791430" 
                fill
                alt={`${CLINIC_INFO.doctorName}, dentist in Greater Kailash 1, New Delhi`}
                className="object-cover transition-all duration-1000"
              />
              <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-l from-brand-glow/20 to-transparent pointer-events-none"></div>
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-brand-purple/5 -z-0 rounded-full blur-3xl opacity-50"></div>
            <div className="absolute -top-6 -left-6 w-full h-full border border-brand-glow/40 rounded-tr-[100px] -z-10"></div>
          </div>

          <div className="space-y-8 md:space-y-12">
            <div className="space-y-6">
              <p className="text-[10px] font-bold tracking-[0.5em] text-brand-purple uppercase">Master of the Craft</p>
              <h2 className="text-5xl md:text-6xl font-serif-elegant italic text-brand-dark leading-tight">
                Dr. Randhir <span className="text-brand-purple not-italic font-bold uppercase tracking-tighter">Kishore</span>
              </h2>
              <p className="text-xl text-brand-wood font-medium italic border-l-2 border-brand-glow pl-6">
                {CLINIC_INFO.qualifications}
              </p>
              <div className="space-y-5 text-gray-500 leading-relaxed font-light text-lg">
                <p>
                  A visionary in modern dentistry, combining Italian artistry with American clinical precision. Trained in Rome and Houston, his approach is defined by microscopic accuracy.
                </p>
                <p>
                  With 17 years of experience, he has established a legacy in Esthetic Dentistry. His philosophy: <span className="text-brand-dark font-medium italic">&ldquo;Restoration should be a masterpiece of both function and form.&rdquo;</span>
                </p>
                <Link href="/dr-randhir-kishore" className="inline-block text-[11px] font-bold uppercase tracking-[0.3em] text-brand-purple underline underline-offset-4">
                  Meet Dr. Kishore
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-3 md:grid-cols-5 gap-4 pt-8 border-t border-brand-stone">
              {highlights.map((h, i) => (
                <div key={i} className="flex flex-col items-center text-center gap-3 group">
                  <div className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-brand-offwhite rounded-xl border border-brand-glow group-hover:bg-brand-purple group-hover:text-white transition-all duration-500">
                    {h.icon}
                  </div>
                  <span className="text-[8px] md:text-[9px] font-bold text-brand-dark tracking-[0.1em] uppercase leading-tight group-hover:text-brand-purple">{h.label}</span>
                </div>
              ))}
            </div>

            <div className="bg-[#412154] p-8 md:p-10 rounded-[30px] md:rounded-[40px] shadow-2xl relative overflow-hidden group border border-brand-purple/20">
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-glow to-transparent opacity-30"></div>
              <p className="font-bold uppercase tracking-[0.4em] text-[10px] mb-6 text-brand-glow">Our Clinical Promise</p>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8">
                {CLINIC_INFO.philosophy.points.map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-[11px] text-brand-glow/80 font-light">
                    <div className="w-1.5 h-1.5 bg-brand-gold rounded-full shadow-[0_0_8px_rgba(253,184,19,0.5)] shrink-0"></div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

