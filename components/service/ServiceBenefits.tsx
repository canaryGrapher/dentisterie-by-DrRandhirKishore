import { CheckCircledIcon } from '@radix-ui/react-icons';

export default function ServiceBenefits({ name, benefits }: { name: string; benefits: string[] }) {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-5xl font-serif-elegant italic text-brand-dark text-center mb-12">
          Why choose our <span className="not-italic font-bold text-brand-purple">{name}</span>
        </h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit) => (
            <li key={benefit} className="bg-brand-cream p-8 rounded-[32px] border border-brand-stone/20">
              <CheckCircledIcon className="w-7 h-7 text-brand-purple mb-4" aria-hidden="true" />
              <p className="text-lg font-medium text-brand-dark leading-relaxed">{benefit}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
