import Link from 'next/link';
import { ACTIVE_SOCIAL_LINKS } from '@/data/social';

export default function SocialIcons() {
  if (ACTIVE_SOCIAL_LINKS.length === 0) return null;
  return (
    <ul className="flex gap-4">
      {ACTIVE_SOCIAL_LINKS.map((link) => (
        <li key={link.name}>
          <Link
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Dentisterie on ${link.name}`}
            className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-brand-purple hover:text-white transition-all"
          >
            <span className="text-[10px] font-bold" aria-hidden="true">{link.short}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
