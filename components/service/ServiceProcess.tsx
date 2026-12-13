import Image from 'next/image';
import { ProcessStep } from '@/data/serviceDetails';

export default function ServiceProcess({ name, steps }: { name: string; steps: ProcessStep[] }) {
  return (
    <section className="py-24 bg-brand-cream">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-5xl font-serif-elegant italic text-brand-dark text-center mb-16">
          Your {name.toLowerCase()} journey
        </h2>
        <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
          {steps.map((step, i) => (
            <li key={step.label} className="space-y-6">
              <div className="relative aspect-[16/10] rounded-[40px] overflow-hidden shadow-xl">
                <Image src={step.image} fill alt={`${name}, step ${i + 1}: ${step.label}`} className="object-cover" sizes="(min-width: 768px) 50vw, 100vw" />
              </div>
              <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand-purple">Stage 0{i + 1}</p>
              <h3 className="text-3xl font-serif-elegant italic text-brand-dark">{step.label}</h3>
              <p className="text-lg text-gray-600 font-light leading-relaxed">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
