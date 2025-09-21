import React from 'react';

// Novo logotipo vetorial (SVG) para o PassoFirme, conceito de monograma "P" com pegada.
const LogoIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path 
        fillRule="evenodd" 
        clipRule="evenodd" 
        d="M20 10H55C77.0914 10 95 27.9086 95 50C95 72.0914 77.0914 90 55 90H20V10ZM40 65C42.7614 65 45 62.7614 45 60V45C45 42.2386 42.7614 40 40 40C37.2386 40 35 42.2386 35 45V60C35 62.7614 37.2386 65 40 65ZM60 55C62.7614 55 65 52.7614 65 50C65 47.2386 62.7614 45 60 45C57.2386 45 55 47.2386 55 50C55 52.7614 57.2386 55 60 55Z" 
        fill="currentColor"
      />
    </svg>
);

interface LogoProps {
  variant?: 'full' | 'compact';
}

const Logo: React.FC<LogoProps> = ({ variant = 'full' }) => {
  const isCompact = variant === 'compact';

  const iconClasses = isCompact ? "w-8 h-8 text-blue-600 mr-2" : "w-10 h-10 text-blue-600 mr-3";
  const textClasses = isCompact ? "text-2xl font-bold text-slate-800 tracking-tight" : "text-4xl font-bold text-slate-800 tracking-tight";
  const containerClasses = isCompact ? "flex items-center" : "flex items-center justify-center";

  return (
    <div className={containerClasses}>
      <LogoIcon className={iconClasses} />
      <h1 className={textClasses}>
        Passo<span className="text-blue-600">Firme</span>
      </h1>
    </div>
  );
};

export default Logo;