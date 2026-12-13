'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { HamburgerMenuIcon, Cross2Icon } from '@radix-ui/react-icons';
import Logo from './Logo';
import { BOOK_LINK, MAIN_NAV } from '@/data/navigation';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-700 ${scrolled ? 'pt-6 px-6' : 'pt-0 px-0'}`}>
      <div 
        className={`mx-auto flex justify-between items-center transition-all duration-700 ease-in-out ${
          scrolled 
          ? 'max-w-7xl bg-white/70 backdrop-blur-md rounded-full px-8 py-3 border border-white/20 shadow-2xl' 
          : 'max-w-full bg-white/95 backdrop-blur-sm px-12 py-5 border-b border-gray-100 shadow-none'
        }`}
      >
        <Link href="/" aria-label="Dentisterie home" className="transition-transform hover:scale-[1.02] active:scale-95">
          <Logo className={`transition-all duration-700 origin-left ${scrolled ? 'scale-[0.6] md:scale-70' : 'scale-[0.7] md:scale-90'}`} />
        </Link>

        <div className="hidden lg:flex items-center space-x-6 xl:space-x-8">
          {MAIN_NAV.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-[10px] font-bold tracking-[0.3em] uppercase text-gray-500 hover:text-brand-purple transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-brand-purple transition-all group-hover:w-full"></span>
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <Link
            href={BOOK_LINK.href}
            className={`hidden sm:block text-white rounded-full text-[10px] font-bold tracking-widest uppercase transition-all duration-500 transform hover:scale-105 active:scale-95 ${
              scrolled ? 'bg-brand-purple px-6 py-3 shadow-lg' : 'bg-brand-dark px-8 py-4'
            }`}
          >
            Book Appointment
          </Link>
          <button className="lg:hidden p-2 text-brand-dark" aria-label={isOpen ? 'Close menu' : 'Open menu'} aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <Cross2Icon className="w-5 h-5" /> : <HamburgerMenuIcon className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white/98 backdrop-blur-2xl fixed inset-0 z-[100] flex flex-col justify-center items-center space-y-6 animate-in fade-in duration-500">
          <button onClick={() => setIsOpen(false)} aria-label="Close menu" className="absolute top-10 right-10 p-4">
            <Cross2Icon className="w-8 h-8 text-brand-dark" />
          </button>
          <Link href="/" className="text-3xl font-serif-elegant italic text-brand-dark" onClick={() => setIsOpen(false)}>Home</Link>
          {MAIN_NAV.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-3xl font-serif-elegant italic text-brand-dark"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <Link
            href={BOOK_LINK.href}
            className="bg-brand-purple text-white px-12 py-5 rounded-full text-xs font-bold tracking-widest uppercase mt-4 shadow-xl"
            onClick={() => setIsOpen(false)}
          >
            Book Appointment
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
