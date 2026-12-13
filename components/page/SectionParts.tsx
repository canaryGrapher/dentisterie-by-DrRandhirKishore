import Link from 'next/link';
import { Card, Step } from '@/data/content/types';

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-gray-600 leading-relaxed">
          <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-brand-gold shrink-0" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function StepList({ steps }: { steps: Step[] }) {
  return (
    <ol className="grid gap-6 md:grid-cols-2">
      {steps.map((step, i) => (
        <li key={step.title} className="bg-brand-cream rounded-3xl p-6 border border-brand-stone/30">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-purple">Step {i + 1}</span>
          <h3 className="text-xl font-bold text-brand-dark mt-2 mb-2">{step.title}</h3>
          <p className="text-gray-600 leading-relaxed">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function CardGrid({ cards }: { cards: Card[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {cards.map((card) => {
        const body = (
          <>
            <h3 className="text-xl font-bold text-brand-dark mb-2 group-hover:text-brand-purple transition-colors">{card.title}</h3>
            <p className="text-gray-600 leading-relaxed">{card.text}</p>
            {card.href && (
              <span className="mt-4 inline-block text-[10px] font-bold uppercase tracking-[0.3em] text-brand-purple">Learn more</span>
            )}
          </>
        );
        const className = 'group block bg-white rounded-3xl p-6 border border-brand-stone/40 hover:shadow-xl transition-shadow';
        return card.href ? (
          <Link key={card.title} href={card.href} className={className}>{body}</Link>
        ) : (
          <div key={card.title} className={className}>{body}</div>
        );
      })}
    </div>
  );
}
