import Link from 'next/link';

interface RelatedLinksProps {
  links: { label: string; href: string }[];
  heading?: string;
}

export default function RelatedLinks({ links, heading = 'Related pages' }: RelatedLinksProps) {
  if (links.length === 0) return null;
  return (
    <section className="py-12 bg-white border-t border-brand-stone/30">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-[11px] font-bold uppercase tracking-[0.3em] text-gray-600 mb-5">{heading}</h2>
        <ul className="flex flex-wrap gap-3">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="inline-block px-5 py-2.5 rounded-full border border-brand-stone text-sm text-brand-dark hover:border-brand-purple hover:text-brand-purple transition-colors"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
