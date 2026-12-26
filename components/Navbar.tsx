'use client';

import { useState } from 'react';
import Link from 'next/link';
import { HamburgerMenuIcon, Cross2Icon } from '@radix-ui/react-icons';
import Logo from './Logo';
import { BOOK_LINK, MAIN_NAV } from '@/data/navigation';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4 md:px-6">
      <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full bg-brand-purple px-4 py-2.5 shadow-[0_18px_40px_-14px_rgba(115,56,149,0.62),0_8px_18px_-10px_rgba(17,17,17,0.28)] sm:px-6 sm:py-3 md:px-8">
        <Link
          href="/"
          className="rounded-full transition-transform hover:scale-[1.02] active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
        >
          <Logo tone="inverse" className="origin-left scale-[0.58] sm:scale-[0.64] md:scale-[0.7]" />
        </Link>

        <div className="hidden xl:flex items-center gap-5 2xl:gap-7">
          {MAIN_NAV.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="relative whitespace-nowrap text-[10px] font-bold tracking-[0.18em] uppercase text-white/90 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 h-[1.5px] w-0 bg-brand-gold transition-all group-hover:w-full"></span>
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href={BOOK_LINK.href}
            className="hidden sm:inline-flex items-center whitespace-nowrap rounded-full bg-white px-5 py-2.5 text-[10px] font-bold tracking-widest uppercase text-brand-dark shadow-[0_8px_16px_-8px_rgba(17,17,17,0.35)] transition-transform hover:scale-105 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:px-6 md:py-3"
          >
            Book Appointment
          </Link>
          <button
            className="xl:hidden rounded-full p-2.5 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <Cross2Icon className="h-5 w-5" /> : <HamburgerMenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="xl:hidden fixed inset-0 z-[100] flex flex-col items-center justify-center space-y-6 bg-brand-purple px-6 animate-in fade-in duration-500">
          <button
            onClick={() => setIsOpen(false)}
            aria-label="Close menu"
            className="absolute top-8 right-8 rounded-full p-3 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
          >
            <Cross2Icon className="h-8 w-8" />
          </button>
          <Link href="/" className="text-3xl font-serif-elegant italic text-white" onClick={() => setIsOpen(false)}>
            Home
          </Link>
          {MAIN_NAV.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-3xl font-serif-elegant italic text-white"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <Link
            href={BOOK_LINK.href}
            className="mt-4 rounded-full bg-white px-12 py-5 text-xs font-bold tracking-widest uppercase text-brand-dark shadow-[0_12px_24px_-10px_rgba(17,17,17,0.4)]"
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
