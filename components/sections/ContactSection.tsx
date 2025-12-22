'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Crosshair1Icon,
  HomeIcon,
  ChatBubbleIcon,
  ClockIcon,
  CheckCircledIcon,
  ArrowRightIcon,
  StarIcon
} from '@radix-ui/react-icons';
import { CLINIC_INFO } from '@/data/clinic';

const ContactSection: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const contactData = CLINIC_INFO.contactSection;

  // Detect screen size
  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 1024); // lg breakpoint
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setIsSubmitted(true);
    }, contactData.form.button.loadingTimeout);
  };

  const inputClasses = "w-full bg-brand-cream border-none rounded-xl px-5 py-4 focus:ring-2 focus:ring-brand-purple/10 text-sm transition-all outline-none h-[54px]";
  const labelClasses = "text-[9px] uppercase tracking-[0.2em] font-bold text-gray-400 block mb-2";

  return (
    <section id={isMobile ? "contact-section" : "contact"} className="py-24 md:py-32 bg-brand-cream relative overflow-hidden scroll-mt-24">
      {/* Decorative architectural elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full checkered-pattern opacity-[0.2] -z-10"></div>
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-brand-purple/5 rounded-full blur-[120px] -z-10"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-20 items-start">

          {/* Left Column: Text Content Only */}
          <div className="lg:w-1/2 space-y-8">
            <div className="inline-flex items-center gap-2 bg-brand-purple/5 px-4 py-2 rounded-full border border-brand-purple/10">
              <StarIcon className="w-3 h-3 text-brand-purple fill-current" />
              <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-brand-purple">{contactData.badge.text}</span>
            </div>
            <div className="space-y-4">
              <h2 className="text-5xl md:text-7xl font-serif-elegant italic text-brand-dark leading-[0.9]">
                {contactData.heading.line1} <br />
                <span className="not-italic font-bold uppercase tracking-tighter text-brand-purple">{contactData.heading.line2}</span>
              </h2>
              <div className="w-24 h-1 bg-brand-gold rounded-full"></div>
            </div>
            <p className="text-gray-500 leading-relaxed text-xl max-w-lg font-light" id={isMobile ? "contact" : undefined}>
              {contactData.description}
            </p>
          </div>

          {/* Right Column: Form and Info Cards */}
          <div className="lg:w-1/2 w-full space-y-8">

            {/* Info Cards Grid (2x2 Layout) */}
            <div className="grid grid-cols-2 gap-4" id="contact-cards">
              {/* WhatsApp Card */}
              <Link
                href={`https://wa.me/${CLINIC_INFO.contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white p-6 rounded-[32px] border border-transparent hover:border-brand-whatsapp/20 shadow-sm hover:shadow-xl transition-all duration-500 group flex flex-col justify-between h-48"
              >
                <div className="w-12 h-12 rounded-2xl bg-brand-whatsapp/5 flex items-center justify-center text-brand-whatsapp group-hover:bg-brand-whatsapp group-hover:text-white transition-all">
                  <ChatBubbleIcon className="w-[22px] h-[22px]" />
                </div>
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">{CLINIC_INFO.contact.whatsappCardTitle}</h4>
                  <p className="text-md md:text-lg font-bold text-brand-dark">{CLINIC_INFO.contact.whatsappCardSubtitle}</p>
                  <span className="text-[9px] md:text-sm text-brand-whatsapp font-bold uppercase tracking-widest mt-2 block opacity-0 group-hover:opacity-100 transition-opacity">{CLINIC_INFO.contact.whatsappHoverText}</span>
                </div>
              </Link>

              {/* Phone Card */}
              <Link
                href={`tel:${CLINIC_INFO.contact.phone.replace(/\s/g, '')}`}
                className="bg-white p-6 rounded-[32px] border border-transparent hover:border-brand-purple/20 shadow-sm hover:shadow-xl transition-all duration-500 group flex flex-col justify-between h-48"
              >
                <div className="w-12 h-12 rounded-2xl bg-brand-purple/5 flex items-center justify-center text-brand-purple group-hover:bg-brand-purple group-hover:text-white transition-all">
                  <HomeIcon className="w-[22px] h-[22px]" />
                </div>
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">{CLINIC_INFO.contact.phoneCardTitle}</h4>
                  <p className="text-md md:text-lg font-bold text-brand-purple">{CLINIC_INFO.contact.phone}</p>
                  <span className="text-[9px] md:text-sm text-brand-purple font-bold uppercase tracking-widest mt-2 block opacity-0 group-hover:opacity-100 transition-opacity">{CLINIC_INFO.contact.phoneHoverText}</span>
                </div>
              </Link>

              {/* Hours Card */}
              <div className="bg-white p-6 rounded-[32px] border border-transparent shadow-sm hover:shadow-xl transition-all duration-500 group flex flex-col justify-between h-48">
                <div className="w-12 h-12 rounded-2xl bg-brand-purple/5 flex items-center justify-center text-brand-purple group-hover:bg-brand-purple group-hover:text-white transition-all">
                  <ClockIcon className="w-[22px] h-[22px]" />
                </div>
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">{CLINIC_INFO.hours.cardTitle}</h4>
                  <p className="text-sm font-bold text-brand-dark">{CLINIC_INFO.hours.weekdays}</p>
                  <p className="text-[11px] text-brand-purple font-medium">{CLINIC_INFO.hours.time}</p>
                </div>
              </div>

              {/* Location Card */}
              <Link
                href={CLINIC_INFO.location.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white p-6 rounded-[32px] border border-transparent hover:border-brand-purple/20 shadow-sm hover:shadow-xl transition-all duration-500 group flex flex-col justify-between h-48"
              >
                <div className="w-12 h-12 rounded-2xl bg-brand-purple/5 flex items-center justify-center text-brand-purple group-hover:bg-brand-purple group-hover:text-white transition-all">
                  <Crosshair1Icon className="w-[22px] h-[22px]" />
                </div>
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">{CLINIC_INFO.location.cardTitle}</h4>
                  <p className="text-sm font-medium text-brand-dark">{CLINIC_INFO.location.address}</p>
                  <span className="text-[9px] text-brand-purple font-bold uppercase tracking-widest mt-2 block opacity-0 group-hover:opacity-100 transition-opacity">{CLINIC_INFO.location.hoverText}</span>
                </div>
              </Link>


            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

