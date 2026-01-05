
import React from 'react';

// Helper para ícones consistentes
// Helper para ícones consistentes
const IconWrapper = ({ className, children, strokeWidth = 1.5, fill = "none", style }: { className?: string, children?: React.ReactNode, strokeWidth?: number, fill?: string, style?: React.CSSProperties }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        className={className || "w-6 h-6"}
        fill={fill}
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        style={style}
    >
        {children}
    </svg>
);

export const UploadIcon = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
    <IconWrapper className={className} style={style}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
    </IconWrapper>
);

export const CheckCircleIcon = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
    <IconWrapper className={className} style={style}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </IconWrapper>
);

export const XCircleIcon = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
    <IconWrapper className={className} style={style}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </IconWrapper>
);

export const SolidCheckCircleIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className || "w-6 h-6"} viewBox="0 0 24 24" fill="currentColor">
        <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" />
    </svg>
);

export const SolidXCircleIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className || "w-6 h-6"} viewBox="0 0 24 24" fill="currentColor">
        <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm-1.72 6.97a.75.75 0 10-1.06 1.06L10.94 12l-1.72 1.72a.75.75 0 101.06 1.06L12 13.06l1.72 1.72a.75.75 0 101.06-1.06L13.06 12l1.72-1.72a.75.75 0 10-1.06-1.06L12 10.94l-1.72-1.72z" clipRule="evenodd" />
    </svg>
);

export const SolidWarningIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className || "w-6 h-6"} viewBox="0 0 24 24" fill="currentColor">
        <path fillRule="evenodd" d="M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z" clipRule="evenodd" />
    </svg>
);

export const RoadIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className || "w-6 h-6"} viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z" />
    </svg>
);

export const PersonIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className || "w-6 h-6"} viewBox="0 0 24 24" fill="currentColor">
        <path fillRule="evenodd" d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z" clipRule="evenodd" />
    </svg>
);

export const SunIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.25l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
    </IconWrapper>
);

export const SteeringWheelIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10 10z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15a3 3 0 100-6 3 3 0 000 6z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 2v4m0 12v4M4 12h4m8 0h4" />
    </IconWrapper>
);

export const UserIcon = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
    <IconWrapper className={className} style={style}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </IconWrapper>
);

export const SettingsIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </IconWrapper>
);

export const RocketIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.82m5.84-2.56a6 6 0 01-7.38 5.84m2.56-5.84a6 6 0 01-5.84-7.38m5.84 2.56a6 6 0 017.38-5.84m-2.56 5.84a6 6 0 015.84 7.38m-5.84-2.56a6 6 0 01-7.38-5.84m12.56 0A9 9 0 114.93 4.93 9 9 0 0117.5 12z" />
    </IconWrapper>
);

export const DollarSignIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01M12 6v-1.667a1.667 1.667 0 011.667-1.667h0a1.667 1.667 0 011.667 1.667v1.667m-3.334 0h3.334m-3.334 10v1.667a1.667 1.667 0 001.667 1.667h0a1.667 1.667 0 001.667-1.667v-1.667m-3.334 0h3.334" />
    </IconWrapper>
);

export const CameraIcon = ({ className, strokeWidth }: { className?: string, strokeWidth?: number }) => (
    <IconWrapper className={className} strokeWidth={strokeWidth}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
    </IconWrapper>
);

export const HelpIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
    </IconWrapper>
);

export const PlayIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </IconWrapper>
);

export const ArrowLeftIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
    </IconWrapper>
);

export const StarIcon = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
    <IconWrapper className={className} style={style}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.563.045.8.77.36 1.108l-4.133 3.175a.563.563 0 00-.197.607l1.24 5.378c.154.67-.58.965-1.026.438l-4.707-3.9a.562.562 0 00-.73 0l-4.707 3.9c-.445.527-1.18.232-1.026-.438l1.24-5.378a.563.563 0 00-.197-.607L2.003 10.505c-.44-.338-.203-1.063.36-1.108l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
    </IconWrapper>
);

export const ChatBubbleIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
    </IconWrapper>
);

// OFFICIAL BRAND LOGOS

export const UberIcon = ({ className }: { className?: string }) => (
    <svg className={className || "w-full h-full"} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M11.7 8.1v7.8h-1.9V13h-4v2.9H3.9V8.1h1.9v2.9h4V8.1h1.9zm8.4 0v7.8h-1.9v-1h-.1c-.3.7-1 1.2-1.9 1.2-1.4 0-2.3-1.1-2.3-2.9v-2.1c0-1.8 1-2.9 2.3-2.9.9 0 1.6.4 1.9 1.1h.1V8.1h1.9zm-1.9 5.2v-2.3c0-.9-.5-1.4-1.2-1.4-.7 0-1.3.5-1.3 1.4v2.3c0 .8.5 1.4 1.3 1.4.7 0 1.2-.5 1.2-1.4z" />
    </svg>
);

export const UberEatsIcon = ({ className }: { className?: string }) => (
    <svg className={className || "w-full h-full"} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
        <text x="12" y="14" fontSize="5" textAnchor="middle" fontWeight="bold" fill="currentColor">Eats</text>
    </svg>
);

export const NinetyNineIcon = ({ className }: { className?: string }) => (
    <svg className={className || "w-full h-full"} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M9.8 10.3c0-.9.7-1.6 1.6-1.6.9 0 1.6.7 1.6 1.6s-.7 1.6-1.6 1.6c-.9 0-1.6-.7-1.6-1.6zm-2.8 0c0 2.4 2 4.4 4.4 4.4.7 0 1.4-.2 2-.5v2.3h2.6V10.3c0-2.4-2-4.4-4.4-4.4-2.4 0-4.4 2-4.4 4.4h-.2zM5.3 10.3c0-.9.7-1.6 1.6-1.6.9 0 1.6.7 1.6 1.6s-.7 1.6-1.6 1.6c-.9 0-1.6-.7-1.6-1.6zm-2.8 0c0 2.4 2 4.4 4.4 4.4.7 0 1.4-.2 2-.5v2.3h2.6V10.3c0-2.4-2-4.4-4.4-4.4-2.4 0-4.4 2-4.4 4.4H2.5z" />
    </svg>
);

export const InDriveIcon = ({ className }: { className?: string }) => (
    <svg className={className || "w-full h-full"} viewBox="0 0 100 30" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
        <text x="50" y="24" fontFamily="Arial, sans-serif" fontSize="28" textAnchor="middle" fontWeight="900" letterSpacing="-1">inDrive</text>
        <circle cx="20" cy="8" r="3" fill="#61D668" />
    </svg>
);

export const IFoodIcon = ({ className }: { className?: string }) => (
    <svg className={className || "w-full h-full"} viewBox="0 0 100 50" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
        <text x="50" y="35" fontFamily="Arial, sans-serif" fontSize="35" textAnchor="middle" fontWeight="900" letterSpacing="-1.5">iFood</text>
        <path d="M25 15 Q 50 5 75 15" stroke="currentColor" strokeWidth="3" fill="none" />
    </svg>
);

export const BellIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
    </IconWrapper>
);

export const SystemAlertIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </IconWrapper>
);

export const BatteryIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </IconWrapper>
);

export const MicrophoneIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
    </IconWrapper>
);

export const DriveContaLogo = ({ className }: { className?: string }) => (
    <svg className={className || "w-12 h-12"} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="24" cy="24" r="24" fill="#1F2937" />
        <path d="M24 42C15.1634 42 8 34.8366 8 26C8 17.1634 15.1634 10 24 10C32.8366 10 40 17.1634 40 26C40 34.8366 32.8366 42 24 42Z" fill="white" />
        <path d="M17 26H14" stroke="black" strokeWidth="2" strokeLinecap="round" />
        <path d="M34 26H31" stroke="black" strokeWidth="2" strokeLinecap="round" />
        <path d="M20.5 17.5L18.5 19.5" stroke="white" strokeWidth="2" strokeLinecap="round" />
        <path d="M29.5 19.5L27.5 17.5" stroke="white" strokeWidth="2" strokeLinecap="round" />
        <path d="M22 35L20 20L31 27.5L24 28L22 35Z" fill="#EF4444" />
    </svg>
);

export const GasPumpIllustration = ({ className }: { className?: string }) => (
    <svg className={className || "w-64 h-64"} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="70" y="80" width="60" height="90" rx="8" fill="#3B82F6" />
        <rect x="75" y="110" width="50" height="25" fill="#1F2937" />
        <rect x="75" y="88" width="50" height="15" rx="3" fill="#E5E7EB" />
        <line x1="100" y1="140" x2="100" y2="155" stroke="white" strokeWidth="2" />
        <circle cx="85" cy="148" r="2" fill="white" />
        <circle cx="115" cy="148" r="2" fill="white" />
        <path d="M130 90H140C145.523 90 150 94.4772 150 100V120C150 125.523 145.523 130 140 130H130" stroke="#1F2937" strokeWidth="6" />
        <path d="M147 130L165 140V155L150 160H140L135 150L147 130Z" fill="#1F2937" />
        <path d="M70 50C70 44.4772 65.5228 40 60 40H50C44.4772 40 40 44.4772 40 50V90H70V50Z" fill="#EF4444" />
        <circle cx="55" cy="90" r="20" fill="#F1C40F" />
        <path d="M55 78V90H67" stroke="#1F2937" strokeWidth="4" strokeLinecap="round" />
        <rect x="40" y="90" width="30" height="60" fill="#E5E7EB" />
        <path d="M40 150H70" stroke="#1F2937" strokeWidth="4" />
        <rect x="35" y="150" width="40" height="10" rx="3" fill="#1F2937" />
        <ellipse cx="55" cy="55" rx="10" ry="15" fill="#F5F6FA" />
        <path d="M55 50C57.7614 50 60 52.2386 60 55C60 57.7614 57.7614 60 55 60" fill="#1F2937" />
        <rect x="45" y="60" width="20" height="10" fill="#1F2937" />
    </svg>
);

export const MenuIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
    </IconWrapper>
);

export const FuelioLogo = ({ className }: { className?: string }) => (
    <svg className={className || "w-8 h-8"} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="24" height="24" rx="6" fill="#10B981" />
        <path d="M7.5 7.5h4a2 2 0 012 2v6a2 2 0 01-2 2h-4a2 2 0 01-2-2v-6a2 2 0 012-2z" stroke="white" strokeWidth="1.5" />
        <path d="M13.5 11.5l2-2v6l-2-2" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="9" y="9" width="3" height="2" rx="0.5" fill="white" />
        <path d="M8 5h3" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M9.5 5v2.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
);

export const GasPumpNavIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 6.5V19a2 2 0 002 2h6a2 2 0 002-2V6.5a2 2 0 00-2-2H9a2 2 0 00-2 2z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 8h4" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 7v6a2 2 0 01-2 2h-1" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.5 4.5h7" />
    </IconWrapper>
);

export const NotificationBellIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
    </IconWrapper>
);

export const NotificationBellSolidIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className || "w-6 h-6"}>
        <path fillRule="evenodd" d="M5.25 9a6.75 6.75 0 0113.5 0v.75c0 2.123.8 4.057 2.118 5.52a.75.75 0 01-.297 1.206c-1.544.57-3.16.99-4.831 1.243a3.75 3.75 0 11-7.48 0 24.585 24.585 0 01-4.831-1.244.75.75 0 01-.298-1.205A8.217 8.217 0 005.25 9.75V9zm4.502 8.9a2.25 2.25 0 104.496 0 25.057 25.057 0 01-4.496 0z" clipRule="evenodd" />
    </svg>
);

export const ChevronDownIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </IconWrapper>
);

export const LocationPinIcon = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
    <IconWrapper className={className} style={style}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </IconWrapper>
);

export const ThreeDotsIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h.01M12 12h.01M19 12h.01M5 12a1 1 0 110-2 1 1 0 010 2zm7 0a1 1 0 110-2 1 1 0 010 2zm7 0a1 1 0 110-2 1 1 0 010 2z" />
    </IconWrapper>
);

// Logos mantidos como SVG original pois têm cores de marca
export const CostcoLogoIcon = ({ className }: { className?: string }) => (
    <svg className={className || "w-12 h-12"} viewBox="0 0 100 50" xmlns="http://www.w3.org/2000/svg">
        <text x="50" y="35" fontFamily="Impact, sans-serif" fontSize="35" fill="#E31837" textAnchor="middle">
            <tspan>COST</tspan><tspan fill="#005DAA">CO</tspan>
        </text>
    </svg>
);
export const ArcoLogoIcon = ({ className }: { className?: string }) => (
    <svg className={className || "w-12 h-12"} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="32" cy="32" r="30" fill="#005DAA" />
        <path d="M32 6L32 58" stroke="white" strokeWidth="4" />
        <path d="M6 32L58 32" stroke="white" strokeWidth="4" />
        <path d="M20 20L44 44" stroke="white" strokeWidth="4" />
        <path d="M44 20L20 44" stroke="white" strokeWidth="4" />
        <path d="M32 14L14 32L32 50L50 32L32 14Z" fill="#E31837" stroke="white" strokeWidth="2" />
    </svg>
);
export const ChevronLogoIcon = ({ className }: { className?: string }) => (
    <svg className={className || "w-12 h-12"} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 24L32 40L56 24L32 8L8 24Z" fill="#E31837" />
        <path d="M8 40L32 56L56 40L32 24L8 40Z" fill="#005DAA" />
    </svg>
);
export const ShellLogoIcon = ({ className }: { className?: string }) => (
    <svg className={className || "w-12 h-12"} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <path d="M50,10 C80,10 90,30 90,50 C90,70 80,90 50,90 C20,90 10,70 10,50 C10,30 20,10 50,10 Z" fill="#FFD500" />
        <path d="M50,10 C20,10 10,30 10,50 C10,51 10,52 10,52 L90,52 C90,52 90,51 90,50 C90,30 80,10 50,10 Z" fill="#DA0000" />
        <path d="M20,52 L80,52 M22,58 L78,58 M25,64 L75,64 M29,70 L71,70 M34,76 L66,76 M40,82 L60,82" stroke="#DA0000" strokeWidth="4" strokeLinecap="round" />
    </svg>
);
export const IpirangaLogoIcon = ({ className }: { className?: string }) => (
    <svg className={className || "w-12 h-12"} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <rect width="100" height="100" fill="#0033A0" />
        <path d="M20,50 L50,20 L80,50 L50,80 Z" fill="#FFC72C" />
        <text x="50" y="60" fontFamily="Arial, sans-serif" fontSize="40" fill="white" textAnchor="middle" fontWeight="bold">I</text>
    </svg>
);
export const PetrobrasLogoIcon = ({ className }: { className?: string }) => (
    <svg className={className || "w-12 h-12"} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <rect width="100" height="100" fill="#00A859" />
        <rect x="15" y="15" width="70" height="70" fill="#FFC72C" />
        <text x="50" y="65" fontFamily="Arial, sans-serif" fontSize="50" fill="white" textAnchor="middle" fontWeight="bold">BR</text>
    </svg>
);
export const Union76LogoIcon = ({ className }: { className?: string }) => (
    <svg className={className || "w-12 h-12"} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="32" cy="32" r="30" fill="#E3293A" />
        <text x="32" y="44" fontFamily="Arial, sans-serif" fontSize="40" fill="white" textAnchor="middle" fontWeight="bold">76</text>
    </svg>
);

export const ThumbsUpIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 18.234V6.234L12.438 1h.562c.646 0 1.22.333 1.544.86l.644 1.288a5 5 0 004.28 2.852z" />
    </IconWrapper>
);

export const TrendingUpIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </IconWrapper>
);

export const TrendingUpSolidIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className || "w-6 h-6"}>
        <path fillRule="evenodd" d="M15.22 6.268a.75.75 0 01.968-.432l5.942 2.28a.75.75 0 01.431.97l-2.28 5.941a.75.75 0 11-1.4-.537l1.63-4.251-1.086.483a6 6 0 00-2.742 2.743l-5.71 11.423A.75.75 0 0110.5 25a.75.75 0 01-.668-.432l-5.71-11.423a6 6 0 00-2.742 2.743l-1.086-.484 1.63 4.251a.75.75 0 11-1.4.537l-2.28-5.94a.75.75 0 01.431-.971l5.941-2.28a.75.75 0 01.537 1.4l-4.25 1.631c.42-.196.86-.356 1.312-.475l5.711-11.423a.75.75 0 011.336 0l5.71 11.423c.453.12.892.28 1.312.475l-4.25-1.631a.75.75 0 01-.432-.968z" clipRule="evenodd" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
    </svg>
);

export const TrendingDownSolidIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className || "w-6 h-6"}>
        <path fillRule="evenodd" d="M12 2.25a.75.75 0 01.75.75v11.69l3.22-3.22a.75.75 0 111.06 1.06l-4.5 4.5a.75.75 0 01-1.06 0l-4.5-4.5a.75.75 0 111.06-1.06l3.22 3.22V3a.75.75 0 01.75-.75z" clipRule="evenodd" />
    </svg>
);

export const TrendingDownIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 17h8m0 0v-8m0 8l-8-8-4 4-6-6" />
    </IconWrapper>
);

export const GasCanIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 17l4 4 4-4m-4-11v11" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 6h18M5 6a2 2 0 012-2h10a2 2 0 012 2v0a2 2 0 01-2 2H7a2 2 0 01-2-2v0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 10v10a2 2 0 002 2h10a2 2 0 002-2V10" />
    </IconWrapper>
);

// Solid Gas Pump for "Registrar"
export const GasPumpSolidIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className || "w-6 h-6"}>
        <path fillRule="evenodd" d="M4.5 3.75a3 3 0 00-3 3v10.5a3 3 0 003 3h4.125a.75.75 0 00.529-.247l3.295-3.662a2.25 2.25 0 10-3.322-3.003l-1.003 1.115V6a3 3 0 00-3-3H4.5zM13.5 6a1.5 1.5 0 011.5-1.5h3a1.5 1.5 0 011.5 1.5v4.5a1.5 1.5 0 01-1.5 1.5h-3A1.5 1.5 0 0113.5 10.5V6zM6 15.75a1.5 1.5 0 100 3 1.5 1.5 0 000-3z" clipRule="evenodd" />
    </svg>
);

export const CostsIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01M12 6v-1.667a1.667 1.667 0 011.667-1.667h0a1.667 1.667 0 011.667 1.667v1.667m-3.334 0h3.334m-3.334 10v1.667a1.667 1.667 0 001.667 1.667h0a1.667 1.667 0 001.667-1.667v-1.667m-3.334 0h3.334" />
    </IconWrapper>
);

export const PlusIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
    </IconWrapper>
);

export const MinusIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 12h12" />
    </IconWrapper>
);

export const HomeIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </IconWrapper>
);

export const ChartIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </IconWrapper>
);

export const PieChartIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6a7.5 7.5 0 107.5 7.5h-7.5V6z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 10.5H21A7.5 7.5 0 0013.5 3v7.5z" />
    </IconWrapper>
);

export const StatsIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 15l4-4 4 4 4-4" />
    </IconWrapper>
);

// Gauge Icon for Avg Consumption
export const GaugeSolidIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className || "w-6 h-6"}>
        <path fillRule="evenodd" d="M2.25 13.5a8.25 8.25 0 018.25-8.25.75.75 0 01.75.75v6.75H18a.75.75 0 01.75.75 8.25 8.25 0 01-16.5 0zm9 2.25a.75.75 0 01.75-.75h5.5a.75.75 0 010 1.5h-5.5a.75.75 0 01-.75-.75z" clipRule="evenodd" />
        <path d="M12 2.25a10.5 10.5 0 00-10.494 10.419 1.5 1.5 0 01.522.081l3.5 1.5a1.5 1.5 0 01.794 1.836l-1.5 3.5a1.5 1.5 0 01-2.776 0l-1.5-3.5a1.5 1.5 0 01.794-1.836l3.5-1.5a1.5 1.5 0 01.628-.086A10.505 10.505 0 0112 2.25z" />
    </svg>
);

export const DollarNavIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12" />
        <circle cx="12" cy="12" r="10" />
    </IconWrapper>
);

export const RouteIcon = ({ className }: { className?: string }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        className={className || "w-6 h-6"}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
    >
        <circle cx="6" cy="6" r="2" fill="currentColor" stroke="none" />
        <circle cx="18" cy="18" r="2" fill="currentColor" stroke="none" />
        <path d="M6 6c6 0 6 12 12 12" />
    </svg>
);

export const GeoFilterIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 14a2 2 0 100-4 2 2 0 000 4z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4V2M12 22v-2M20 12h2M2 12h2" />
    </IconWrapper>
);

export const ReceiptIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
    </IconWrapper>
);

// Solid List/History for "Histórico"
export const ListBulletSolidIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className || "w-6 h-6"}>
        <path fillRule="evenodd" d="M2.625 6.75a1.125 1.125 0 112.25 0 1.125 1.125 0 01-2.25 0zm4.875 0A.75.75 0 018.25 6h12a.75.75 0 010 1.5h-12a.75.75 0 01-.75-.75zM2.625 12a1.125 1.125 0 112.25 0 1.125 1.125 0 01-2.25 0zM7.5 12a.75.75 0 01.75-.75h12a.75.75 0 010 1.5h-12A.75.75 0 017.5 12zm-4.875 5.25a1.125 1.125 0 112.25 0 1.125 1.125 0 01-2.25 0zm4.875 0a.75.75 0 01.75-.75h12a.75.75 0 010 1.5h-12a.75.75 0 01-.75-.75z" clipRule="evenodd" />
    </svg>
);

export const RobotIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <rect x="4" y="8" width="16" height="12" rx="2" strokeLinecap="round" strokeLinejoin="round" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M2 14h2" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M20 14h2" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 13v2" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 13v2" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8V5" />
        <circle cx="12" cy="3" r="1" fill="currentColor" />
    </IconWrapper>
);

export const GlobeIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
    </IconWrapper>
);

export const LogoutIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
    </IconWrapper>
);

export const SearchIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </IconWrapper>
);

export const FuelDropIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 7.5A6.75 6.75 0 0112 1a6.75 6.75 0 014.5 6.5c0 3.75-2.25 7.625-4.5 9.75-2.25-2.125-4.5-6-4.5-9.75z" />
    </IconWrapper>
);

export const DropSolidIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className || "w-6 h-6"}>
        <path fillRule="evenodd" d="M12 2.25a.75.75 0 01.75.75v11.69l3.22-3.22a.75.75 0 111.06 1.06l-4.5 4.5a.75.75 0 01-1.06 0l-4.5-4.5a.75.75 0 111.06-1.06l3.22 3.22V3a.75.75 0 01.75-.75zm-9 13.5a.75.75 0 01.75.75v2.25a1.5 1.5 0 001.5 1.5h13.5a1.5 1.5 0 001.5-1.5V16.5a.75.75 0 011.5 0v2.25a3 3 0 01-3 3H5.25a3 3 0 01-3-3V16.5a.75.75 0 01.75-.75z" clipRule="evenodd" />
    </svg>
);

export const DocumentIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </IconWrapper>
);

export const MoonIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
    </IconWrapper>
);

export const WindIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8V4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.55 5.55a.5.5 0 01.45.69A5 5 0 0112 14a5 5 0 01-4-2 .5.5 0 01.45-.69 4 4 0 006.2-4.11zM3 12h.01" />
    </IconWrapper>
);

export const ClockIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </IconWrapper>
);

export const HumidityIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75c2.48-2.125 4.5-6 4.5-9.75A6.75 6.75 0 0012 1a6.75 6.75 0 00-4.5 6.5c0 3.75 2.02 7.625 4.5 9.75z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 14.25c.34 0 .67-.04 1-.11.66-.14 1.25-.45 1.75-.89.5-.44.89-1.03.89-1.75 0-1.4-1.4-2.5-3.14-2.5-1.74 0-3.14 1.1-3.14 2.5 0 .72.39 1.31.89 1.75.5.44 1.09.75 1.75.89.33.07.66.11 1 .11z" />
    </IconWrapper>
);

export const CostPerMileIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <circle cx="12" cy="12" r="8"></circle>
        <path d="M12 16V8"></path>
        <path d="M14 10c0-1.1-.9-2-2-2s-2 .9-2 2 .9 2 2 2 2 .9 2 2-.9 2-2 2-2-.9-2-2"></path>
    </IconWrapper>
);

export const MapIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.636-.88-.922-1.326-.477L15.908 7.332a.56.56 0 01-.191.137l-5.26 2.63a.56.56 0 01-.417 0l-5.26-2.63a.56.56 0 01-.191-.137L.823 4.342C.377 3.898-.503 4.184-.503 4.82v10.185c0 .426.24.816.622 1.006l4.875 2.437a.56.56 0 01.191.137l3.815 3.013Z" />
    </IconWrapper>
);

export const PencilIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L15.232 5.232z" />
    </IconWrapper>
);

export const TrashIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </IconWrapper>
);

// New Icons for Dark Menu - Updated to match reference style
export const WalletIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
    </IconWrapper>
);

// Solid Wallet for Expenses Header
export const WalletSolidIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className || "w-6 h-6"}>
        <path d="M2.25 12.75V12A2.25 2.25 0 014.5 9.75h15A2.25 2.25 0 0121.75 12v.75m-8.69-6.44l-2.12-2.12a1.5 1.5 0 00-1.061-.44H4.5A2.25 2.25 0 002.25 6v12a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9a2.25 2.25 0 00-2.25-2.25h-5.379a1.5 1.5 0 01-1.06-.44z" />
    </svg>
);

export const ExchangeArrowsIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
    </IconWrapper>
);

export const HexagonShape = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21l-9-5.25V5.25L12 0l9 5.25v10.5L12 21z" />
    </IconWrapper>
);

export const PhoneIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
    </IconWrapper>
);

export const SdCardIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 2H18C19.1046 2 20 2.89543 20 4V20C20 21.1046 19.1046 22 18 22H6C4.89543 22 4 21.1046 4 20V4C4 2.89543 4.89543 2 6 2ZM7 2V6M10 2V6M13 2V6" />
    </IconWrapper>
);

export const VideoIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </IconWrapper>
);

export const EyeOffIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
    </IconWrapper>
);

export const FrameIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
    </IconWrapper>
);

export const TextSizeIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12" />
    </IconWrapper>
);

export const PaletteIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.098 19.902a3.75 3.75 0 005.304 0l6.401-6.402M6.75 21A3.75 3.75 0 013 17.25V4.125C3 3.504 3.504 3 4.125 3h5.25c.621 0 1.125.504 1.125 1.125v4.072M6.75 21a3.75 3.75 0 003.75-3.75V8.197M6.75 21h13.125c.621 0 1.125-.504 1.125-1.125v-5.25c0-.621-.504-1.125-1.125-1.125h-4.072M10.5 8.197l2.88-2.88c.438-.439 1.15-.439 1.59 0l3.712 3.713c.44.44.44 1.152 0 1.59l-2.879 2.88M6.75 17.25h.008v.008H6.75v-.008z" />
    </IconWrapper>
);

export const VetorWatermarkIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
    </IconWrapper>
);

export const CalendarIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
    </IconWrapper>
);

export const SpeedometerIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
    </IconWrapper>
);

export const DropIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className || "w-6 h-6"}>
        <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM12.75 9a.75.75 0 00-1.5 0v2.25H9a.75.75 0 000 1.5h2.25V15a.75.75 0 001.5 0v-2.25H15a.75.75 0 000-1.5h-2.25V9z" clipRule="evenodd" />
    </svg>
);

export const CalculatorIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 15.75l-2.489-2.489m0 0a3.375 3.375 0 10-4.773-4.773 3.375 3.375 0 004.774 4.774zM21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </IconWrapper>
);

export const EstrategiaLogo = ({ className }: { className?: string }) => (
    <svg viewBox="80 340 230 230" fill="none" xmlns="http://www.w3.org/2000/svg" className={className || "w-full h-full"}>
        <path
            d="M224.445 535.936C229.437 548.792 223.032 563.574 209.383 565.543C193.757 567.798 177.729 566.677 162.406 562.135C139.044 555.209 118.643 540.722 104.405 520.948C90.1664 501.175 82.8965 477.233 83.7362 452.88C84.576 428.528 93.4778 405.144 109.045 386.398C124.611 367.651 145.962 354.605 169.745 349.305C193.529 344.005 218.399 346.752 240.452 357.115C262.506 367.477 280.494 384.869 291.594 406.561C298.875 420.789 302.922 436.337 303.576 452.111C304.148 465.891 290.795 474.902 277.24 472.358V472.358C263.686 469.813 255.291 456.392 252.144 442.965C251.041 438.257 249.366 433.671 247.135 429.312C241.075 417.469 231.253 407.973 219.213 402.315C207.172 396.657 193.593 395.157 180.608 398.051C167.623 400.945 155.966 408.068 147.466 418.303C138.967 428.538 134.107 441.305 133.649 454.601C133.19 467.897 137.159 480.969 144.933 491.765C152.707 502.562 163.846 510.471 176.601 514.252C181.296 515.644 186.112 516.448 190.942 516.667C204.719 517.294 219.454 523.08 224.445 535.936V535.936Z"
            fill="currentColor"
        />
        <path
            d="M234.459 473.893C227 472.17 220.435 479.084 222.576 486.409L241.584 551.428C243.749 558.83 253.162 561.095 258.481 555.493L305.687 505.771C311.006 500.169 308.214 490.931 300.675 489.189L234.459 473.893ZM236.688 495.687C232.571 491.219 236.64 484.18 242.073 486.368C245.366 487.695 246.813 491.895 245.036 494.969C243.259 498.044 239.182 498.394 236.688 495.687Z"
            fill="currentColor"
        />
    </svg>
);

export const KaduLogo = ({ className }: { className?: string }) => (
    <img src="/assets/kadu.png" alt="Kadu Logo" className={className || "w-full h-full object-contain"} />
);
