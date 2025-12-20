
import React from 'react';
import { Microscope, Activity, Sparkles, Smile, ShieldCheck, Clock, MapPin, Phone, Mail } from 'lucide-react';
import { Service, Testimonial, FAQ } from './types';

export const COLORS = {
  primary: '#733895', // Purple from logo
  secondary: '#FDB813', // Gold smile arc
  accent: '#2D5A5E', // Teal from tagline
  light: '#FDFCFB',
  dark: '#1F2937',
};

export const SERVICES: Service[] = [
  {
    id: 'rct',
    title: 'Root Canal Treatment',
    description: 'Painless, highly precise therapy using advanced microscopic techniques.',
    longDescription: 'Experience the precision of Microscopic Endodontics. Our advanced technology ensures higher success rates and faster recovery through minimally invasive procedures.',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2070&auto=format&fit=crop',
    icon: 'Microscope'
  },
  {
    id: 'implants',
    title: 'Dental Implants',
    description: 'Scientifically planned, natural-looking & long-lasting implants.',
    longDescription: 'Restore your smile with implants that look, feel, and function like natural teeth. We use world-class protocols and materials from Italy and the USA.',
    image: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?q=80&w=1974&auto=format&fit=crop',
    icon: 'Activity'
  },
  {
    id: 'cosmetic',
    title: 'Cosmetic Dentistry',
    description: 'Includes veneers, whitening, and esthetic restorations.',
    longDescription: 'Transform your esthetics with high-grade veneers and professional whitening treatments tailored to your facial symmetry.',
    image: 'https://images.unsplash.com/photo-1468493858157-0da44aaf1d13?q=80&w=2071&auto=format&fit=crop',
    icon: 'Sparkles'
  },
  {
    id: 'smile-design',
    title: 'Smile Design',
    description: 'Digital smile preview and facial analysis for custom veneers.',
    longDescription: 'We use digital imaging to preview your final look before we even start. Precision mapping ensures your new smile fits your personality and features perfectly.',
    image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=2070&auto=format&fit=crop',
    icon: 'Smile'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Anjali Sharma',
    rating: 5,
    text: "Dr. Kishore's attention to detail is remarkable. The microscopic RCT was completely painless and the facility is world-class.",
    source: 'Google Review'
  },
  {
    id: '2',
    name: 'Rahul Malhotra',
    rating: 5,
    text: "Truly a premium experience. The digital smile design gave me a clear idea of what to expect, and the results were even better.",
    source: 'Google Review'
  }
];

export const FAQS: FAQ[] = [
  {
    question: "Is microscopic dentistry better than traditional methods?",
    answer: "Yes, microscopes provide 20x magnification, allowing the doctor to see tiny details often missed by the naked eye. This leads to higher precision and better outcomes."
  },
  {
    question: "How long does a dental implant procedure take?",
    answer: "The active surgical part usually takes 60-90 minutes. However, the full process including healing and permanent crown placement typically spans 3-6 months."
  }
];
