import React from 'react';

const Logo: React.FC<{ className?: string; tone?: 'default' | 'inverse' }> = ({
  className = '',
  tone = 'default',
}) => {
  const titleClass = tone === 'inverse' ? 'text-white' : 'text-brand-purple';
  const subtitleClass = tone === 'inverse' ? 'text-brand-glow' : 'text-brand-teal';

  return (
    <div className={`flex flex-col items-start leading-tight ${className}`}>
      <div className="flex flex-col">
        <span className={`text-3xl md:text-4xl font-sans font-bold ${titleClass}`}>
          Dentisteriè
        </span>
        <div className="relative h-2 w-full mt-[-4px]">
          <svg viewBox="0 0 100 20" className="w-full h-full fill-none stroke-brand-gold" strokeWidth="4" strokeLinecap="round">
            <path d="M10,5 Q50,20 90,5" />
          </svg>
        </div>
        <span className={`text-[10px] md:text-[12px] font-serif-elegant tracking-widest uppercase mt-1 self-center font-medium italic ${subtitleClass}`}>
          Dr. Randhir Kishore
        </span>
      </div>
    </div>
  );
};

export default Logo;
