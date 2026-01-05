import React from 'react';

export const ZeDoPneu: React.FC<{ className?: string }> = ({ className }) => (
    <svg
        viewBox="0 0 100 100"
        className={className}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
    >
        {/* Simple Tire Body */}
        <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="8" />
        <circle cx="50" cy="50" r="25" stroke="currentColor" strokeWidth="4" strokeDasharray="4 4" />

        {/* Eyes */}
        <circle cx="40" cy="45" r="4" fill="currentColor" />
        <circle cx="60" cy="45" r="4" fill="currentColor" />

        {/* Smile */}
        <path d="M40 60C40 60 45 65 50 65C55 65 60 60 60 60" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />

        {/* Cap/Hat (Optional but adds character) */}
        <path d="M30 35L70 35L65 25L35 25Z" fill="currentColor" opacity="0.8" />
    </svg>
);
