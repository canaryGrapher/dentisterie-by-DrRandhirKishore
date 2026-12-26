'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ChevronDownIcon, Cross2Icon, HamburgerMenuIcon } from '@radix-ui/react-icons';
import Logo from './Logo';
import { BOOK_LINK, MAIN_NAV } from '@/data/navigation';

const linkClass =
  'relative whitespace-nowrap text-[10px] font-bold tracking-[0.18em] uppercase text-white/90 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold group';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [treatmentsOpen, setTreatmentsOpen] = useState(false);
  const [mobileTreatmentsOpen, setMobileTreatmentsOpen] = useState(false);
  const treatmentsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (!treatmentsRef.current?.contains(event.target as Node)) {
        setTreatmentsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setTreatmentsOpen(false);
        setIsOpen(false);
        setMobileTreatmentsOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const closeMenus = () => {
    setIsOpen(false);
    setTreatmentsOpen(false);
    setMobileTreatmentsOpen(false);
  };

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
          {MAIN_NAV.map((link) =>
            link.children ? (
              <div
                key={link.name}
                ref={treatmentsRef}
                className="relative"
              >
                <button
                  type="button"
                  className={`${linkClass} inline-flex items-center gap-1`}
                  aria-expanded={treatmentsOpen}
                  aria-haspopup="true"
                  onClick={() => setTreatmentsOpen((open) => !open)}
                >
                  {link.name}
                  <ChevronDownIcon className={`h-3.5 w-3.5 transition-transform ${treatmentsOpen ? 'rotate-180' : ''}`} />
                  <span className="absolute -bottom-1 left-0 h-[1.5px] w-0 bg-brand-gold transition-all group-hover:w-full"></span>
                </button>
                {treatmentsOpen && (
                  <div className="absolute left-1/2 top-full z-50 mt-4 w-64 -translate-x-1/2 rounded-3xl bg-white p-3 shadow-[0_18px_40px_-16px_rgba(17,17,17,0.28),0_8px_18px_-12px_rgba(115,56,149,0.35)]">
                    <Link
                      href={link.href}
                      className="block rounded-2xl px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-purple hover:bg-brand-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-purple"
                      onClick={closeMenus}
                    >
                      All treatments
                    </Link>
                    <div className="my-2 h-px bg-brand-stone/70"></div>
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block rounded-2xl px-4 py-2.5 text-sm text-brand-dark hover:bg-brand-cream hover:text-brand-purple focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-purple"
                        onClick={closeMenus}
                      >
                        {child.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link key={link.name} href={link.href} className={linkClass}>
                {link.name}
                <span className="absolute -bottom-1 left-0 h-[1.5px] w-0 bg-brand-gold transition-all group-hover:w-full"></span>
              </Link>
            )
          )}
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
        <div className="xl:hidden fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-y-auto bg-brand-purple px-6 py-24 animate-in fade-in duration-500">
          <button
            onClick={closeMenus}
            aria-label="Close menu"
            className="absolute top-8 right-8 rounded-full p-3 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
          >
            <Cross2Icon className="h-8 w-8" />
          </button>
          <div className="flex w-full max-w-sm flex-col items-center space-y-5">
            <Link href="/" className="text-3xl font-serif-elegant italic text-white" onClick={closeMenus}>
              Home
            </Link>
            {MAIN_NAV.map((link) =>
              link.children ? (
                <div key={link.name} className="flex w-full flex-col items-center">
                  <button
                    type="button"
                    className="inline-flex items-center gap-2 text-3xl font-serif-elegant italic text-white"
                    aria-expanded={mobileTreatmentsOpen}
                    onClick={() => setMobileTreatmentsOpen((open) => !open)}
                  >
                    {link.name}
                    <ChevronDownIcon className={`h-5 w-5 transition-transform ${mobileTreatmentsOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {mobileTreatmentsOpen && (
                    <div className="mt-4 flex w-full flex-col items-center space-y-3">
                      <Link href={link.href} className="text-lg text-brand-glow" onClick={closeMenus}>
                        All treatments
                      </Link>
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="text-lg text-white/90"
                          onClick={closeMenus}
                        >
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-3xl font-serif-elegant italic text-white"
                  onClick={closeMenus}
                >
                  {link.name}
                </Link>
              )
            )}
            <Link
              href={BOOK_LINK.href}
              className="mt-4 rounded-full bg-white px-12 py-5 text-xs font-bold tracking-widest uppercase text-brand-dark shadow-[0_12px_24px_-10px_rgba(17,17,17,0.4)]"
              onClick={closeMenus}
            >
              Book Appointment
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
