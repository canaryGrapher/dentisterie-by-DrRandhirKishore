import Link from 'next/link';
import { BOOK_HREF, PHONE_HREF, WHATSAPP_HREF } from '@/lib/site';

interface CtaButtonsProps {
  /** Lead with a call button (emergency page) instead of Book */
  callFirst?: boolean;
  /** "dark" when placed on a dark background */
  tone?: 'light' | 'dark';
}

const BASE = 'px-8 py-4 rounded-full text-[11px] font-bold tracking-[0.25em] uppercase transition-colors';

export default function CtaButtons({ callFirst = false, tone = 'light' }: CtaButtonsProps) {
  const primary = callFirst
    ? { href: PHONE_HREF, label: 'Call the clinic now' }
    : { href: BOOK_HREF, label: 'Book a consultation' };
  const secondary = callFirst
    ? { href: BOOK_HREF, label: 'Book a visit' }
    : { href: PHONE_HREF, label: 'Call us' };

  const primaryClass = tone === 'dark'
    ? 'bg-brand-gold text-brand-dark hover:bg-white'
    : 'bg-brand-dark text-white hover:bg-brand-purple';
  const secondaryClass = tone === 'dark'
    ? 'border border-white text-white hover:bg-white hover:text-brand-dark'
    : 'border border-brand-dark text-brand-dark hover:bg-brand-dark hover:text-white';

  return (
    <div className="flex flex-wrap gap-4">
      <Link href={primary.href} className={`${BASE} ${primaryClass}`}>{primary.label}</Link>
      <Link
        href={WHATSAPP_HREF}
        target="_blank"
        rel="noopener noreferrer"
        className={`${BASE} bg-brand-whatsapp text-brand-dark hover:opacity-90`}
      >
        WhatsApp
      </Link>
      <Link href={secondary.href} className={`${BASE} ${secondaryClass}`}>{secondary.label}</Link>
    </div>
  );
}
