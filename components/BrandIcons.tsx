import React from 'react';

export const UberIcon = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
    </svg>
);

export const NineNineIcon = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
    </svg>
);

export const AIIcon = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
        {/* Sparkles (Brilhos) - Preenchidos */}
        <path d="M5 2L6.5 5L9.5 6.5L6.5 8L5 11L3.5 8L0.5 6.5L3.5 5L5 2Z" fill="currentColor" />
        <path d="M20 2L20.5 3.5L22 4L20.5 4.5L20 6L19.5 4.5L18 4L19.5 3.5L20 2Z" fill="currentColor" opacity="0.7" />

        {/* Box (Quadrado) com abertura */}
        <path d="M8 4H18C20.2 4 22 5.8 22 8V18C22 20.2 20.2 22 18 22H6C3.8 22 2 20.2 2 18V12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

        {/* Letra A */}
        <path d="M9 17L12 8L15 17" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10 14.5H14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />

        {/* Letra I */}
        <path d="M18 8V17" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
);

export const BrandCircle = ({ name, imageSrc, onClick }: { name: string, imageSrc: string, onClick: () => void }) => (
    <div onClick={onClick} className="flex flex-col items-center gap-2 cursor-pointer group">
        <div className="w-14 h-14 rounded-full shadow-lg group-hover:scale-110 transition-transform duration-300 flex items-center justify-center overflow-hidden">
            <img src={imageSrc} alt={name} className="w-full h-full object-cover scale-110" />
        </div>
        <span className="text-xs font-medium text-brand-secondary-text group-hover:text-brand-primary-text transition-colors">{name}</span>
    </div>
);
