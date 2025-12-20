'use client';

import React from 'react';
import Link from 'next/link';
import Logo from './Logo';
import { CLINIC_INFO } from '@/data/clinic';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white pt-24 pb-12 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="md:col-span-1">
            <Logo className="mb-8" />
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              Premium dental care crafted with precision, compassion and world-class expertise in the heart of South Delhi.
            </p>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs mb-8">Navigation</h4>
            <ul className="space-y-4 text-sm text-gray-600">
              <li><Link href="#home" className="hover:text-brand-purple transition-colors">Home</Link></li>
              <li><Link href="#services" className="hover:text-brand-purple transition-colors">Treatments</Link></li>
              <li><Link href="#gallery" className="hover:text-brand-purple transition-colors">Gallery</Link></li>
              <li><Link href="#about" className="hover:text-brand-purple transition-colors">The Doctor</Link></li>
              <li><Link href="#contact" className="hover:text-brand-purple transition-colors">Book Appointment</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs mb-8">Hours & Info</h4>
            <div className="space-y-6">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Address</p>
                <p className="text-sm text-brand-dark font-medium leading-relaxed mb-5">{CLINIC_INFO.location.address}</p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Clinic Hours</p>
                <p className="text-sm text-brand-dark font-medium leading-relaxed">
                  {CLINIC_INFO.hours.weekdays}<br />
                  {CLINIC_INFO.hours.time}
                </p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs mb-8">Connect</h4>
            <div className="space-y-6">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Concierge Phone</p>
                <Link href={`tel:${CLINIC_INFO.contact.phone.replace(/\s/g, '')}`} className="text-lg font-bold text-brand-purple hover:underline transition-all">{CLINIC_INFO.contact.phone}</Link>
              </div>
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 hover:bg-brand-purple hover:text-white transition-all cursor-pointer">
                  <span className="text-[10px] font-bold">FB</span>
                </div>
                <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 hover:bg-brand-purple hover:text-white transition-all cursor-pointer">
                  <span className="text-[10px] font-bold">IG</span>
                </div>
                <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 hover:bg-brand-purple hover:text-white transition-all cursor-pointer">
                  <span className="text-[10px] font-bold">LI</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] text-gray-400 uppercase tracking-widest">
            © {new Date().getFullYear()} {CLINIC_INFO.name}. All Rights Reserved.
          </p>
          <div className="flex flex-col md:flex-row gap-4 md:gap-8 text-[10px] text-gray-400 uppercase tracking-widest text-center">
            <span className="px-2">{CLINIC_INFO.location.address}</span>
            <span className="px-2">Microscopic Dentistry Excellence</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
