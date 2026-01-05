
import React, { useEffect } from 'react';
import type { TripAnalysis, TrafficLightConfig } from '../types';
import {
    NinetyNineIcon, InDriveIcon, StarIcon, UberIcon, SolidWarningIcon as WarningIcon
} from './icons';

interface PlatformLogoProps {
    platform: 'Uber' | '99' | 'inDrive' | 'Desconhecido';
    theme?: 'claro' | 'escuro' | 'verde';
}

const PlatformLogo: React.FC<PlatformLogoProps> = ({ platform, theme }) => {
    const isClaro = theme === 'claro';
    return (
        <div className={`w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-sm border ${isClaro ? 'bg-black/5 border-black/10' : 'bg-white/10 border-white/10'
            }`}>
            {platform === 'Uber' && <UberIcon className={`w-5 h-5 ${isClaro ? 'text-black' : 'text-white'}`} />}
            {platform === '99' && <NinetyNineIcon className="w-5 h-5" />}
            {platform === 'inDrive' && <InDriveIcon className="w-5 h-5" />}
            {platform === 'Desconhecido' && <WarningIcon className="w-5 h-5 text-yellow-500" />}
        </div>
    );
};

interface ResultCardProps {
    analysis: TripAnalysis;
    onReset: () => void;
    config?: TrafficLightConfig;
}

export const ResultCard: React.FC<ResultCardProps> = ({ analysis, onReset, config }) => {
    const rPerKm = analysis.totalDistance > 0 ? analysis.fare / analysis.totalDistance : 0;
    const rPerHour = analysis.tripTime > 0 ? (analysis.fare / analysis.tripTime) * 60 : 0;

    // Thresholds and Verdict Calculation
    const kmThresholds = config?.km || [1.4, 3.3];
    const hourThresholds = config?.hour || [30, 75];
    const ratingThresholds = config?.rating || [4.22, 4.9];

    const getMetricVerdict = (val: number, thresholds: [number, number]) => {
        if (val >= thresholds[1]) return 'Boa';
        if (val >= thresholds[0]) return 'Média';
        return 'Ruim';
    };

    const kmVerdict = getMetricVerdict(rPerKm, kmThresholds);
    const hourVerdict = getMetricVerdict(rPerHour, hourThresholds);
    const ratingVerdict = getMetricVerdict(analysis.passengerRating, ratingThresholds);

    // Overall verdict
    const overallVerdict = analysis.verdict;

    // Theme Colors
    const theme = config?.theme || 'escuro';
    const isClaro = theme === 'claro';
    const isVerde = theme === 'verde';

    const NEON_GREEN = '#00FF94';
    const NEON_YELLOW = '#E0FF00';
    const NEON_RED = '#FF0055';
    const NEON_BLUE = '#00BFFF';

    const getVerdictColor = (verdict: 'Boa' | 'Média' | 'Ruim') => {
        if (verdict === 'Boa') return config?.colorBlindMode ? NEON_BLUE : NEON_GREEN;
        if (verdict === 'Média') return NEON_YELLOW;
        return config?.colorBlindMode ? '#F97316' : NEON_RED;
    };

    const themeColor = getVerdictColor(overallVerdict);

    // Visual Settings
    const opacity = config?.opacity ? config.opacity / 100 : 1;

    // Sanitize fontSize
    let currentFontSize = config?.fontSize || 3;
    if (currentFontSize > 5) currentFontSize = 3;

    const fontScale = 0.8 + (currentFontSize * 0.1);
    const duration = config?.duration || 15;
    const orientation = config?.orientation || 'horizontal';
    const isVertical = orientation === 'vertical';

    // Auto-close Timer
    useEffect(() => {
        if (duration && duration > 0) {
            const timer = setTimeout(() => {
                onReset();
            }, duration * 1000);
            return () => clearTimeout(timer);
        }
    }, [duration, onReset]);

    const getPlatformColor = (platform: string) => {
        switch (platform) {
            case 'Uber': return '#00BFFF';
            case '99': return '#FF8800';
            case 'inDrive': return '#C6FF00';
            default: return themeColor;
        }
    };

    const platformColor = getPlatformColor(analysis.platform);
    const cardBg = isClaro ? 'bg-white' : isVerde ? 'bg-[#1A9D4E]' : 'bg-[#0A0A0A]/95';
    const textColor = isClaro ? 'text-gray-900' : 'text-white';
    const labelColor = isClaro ? 'text-gray-500' : 'text-white';
    const borderColor = isVerde ? '#3DD580' : platformColor;

    const [canClose, setCanClose] = React.useState(false);
    useEffect(() => {
        const timer = setTimeout(() => setCanClose(true), 500);
        return () => clearTimeout(timer);
    }, []);

    // VERTICAL LAYOUT - Clean minimal cards like the reference image
    if (isVertical) {
        return (
            <div
                className="relative w-full max-w-[120px] mx-auto"
                style={{
                    opacity: opacity,
                    transform: `scale(${fontScale})`,
                    transformOrigin: 'top center'
                }}
            >
                <div
                    onClick={() => canClose && config?.closeOnTouch !== false && onReset()}
                    className={`${cardBg} backdrop-blur-2xl rounded-2xl p-4 cursor-pointer transition-all duration-200 shadow-2xl border-l-4`}
                    style={{
                        borderLeftColor: borderColor,
                        boxShadow: `0 0 30px ${borderColor}20, 0 10px 40px rgba(0,0,0,0.4)`
                    }}
                >
                    {/* R$/Km */}
                    <div className="mb-4">
                        <span className="text-3xl font-black tracking-tight leading-none" style={{ color: getVerdictColor(kmVerdict) }}>
                            {rPerKm.toFixed(2)}
                        </span>
                        <span className={`text-[10px] font-bold ${labelColor} uppercase ml-1.5 tracking-widest`}>/KM</span>
                    </div>

                    {/* R$/Hour */}
                    <div className="mb-4">
                        <span className="text-3xl font-black tracking-tight leading-none" style={{ color: getVerdictColor(hourVerdict) }}>
                            {rPerHour.toFixed(0)}
                        </span>
                        <span className={`text-[10px] font-bold ${labelColor} uppercase ml-1.5 tracking-widest`}>/HR</span>
                    </div>

                    {/* Rating */}
                    <div className="flex items-center gap-1">
                        <StarIcon className="w-3.5 h-3.5" style={{ color: getVerdictColor(ratingVerdict) }} />
                        <span className="text-2xl font-black tracking-tight leading-none" style={{ color: getVerdictColor(ratingVerdict) }}>
                            {analysis.passengerRating.toFixed(2)}
                        </span>
                    </div>
                </div>
            </div>
        );
    }

    // HORIZONTAL LAYOUT - Original pill-style card
    return (
        <div className="relative w-full max-w-[380px] mx-auto group">
            <div
                onClick={() => canClose && config?.closeOnTouch !== false && onReset()}
                className={`w-full ${cardBg} backdrop-blur-2xl rounded-full px-6 py-3 cursor-pointer transition-all duration-200 relative z-20 flex flex-col justify-center shadow-[0_20px_50px_rgba(0,0,0,0.5)]`}
                style={{
                    borderWidth: '2px',
                    borderColor: borderColor,
                    boxShadow: `0 0 15px ${borderColor}40`,
                    opacity: opacity,
                    transform: `scale(${fontScale})`,
                    transformOrigin: 'top center'
                }}
            >
                {/* Zone Tag */}
                {analysis.profitZone && (
                    <div className="absolute -top-3 left-0 right-0 flex justify-center z-30 pointer-events-none">
                        <div
                            className="px-3 py-0.5 rounded-full flex items-center gap-1.5 shadow-lg backdrop-blur-md"
                            style={{
                                backgroundColor: `${analysis.profitZone.color}40`,
                                border: `1px solid ${analysis.profitZone.color}60`
                            }}
                        >
                            <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: analysis.profitZone.color }}></div>
                            <span className="text-[9px] font-black uppercase tracking-widest" style={{ color: analysis.profitZone.color }}>
                                {analysis.profitZone.name}
                            </span>
                        </div>
                    </div>
                )}

                {/* Metrics Row */}
                <div className={`flex justify-between items-center ${analysis.profitZone ? 'mt-2' : ''}`}>
                    {/* R$/Km */}
                    <div className="flex flex-col items-center flex-1">
                        <span className={`${labelColor} text-[8px] font-black mb-0.5 tracking-widest uppercase ${isClaro ? 'opacity-60' : 'opacity-70'}`}>R$/Km</span>
                        <span className={`text-3xl font-black tracking-tighter leading-none`} style={{ color: getVerdictColor(kmVerdict) }}>
                            {rPerKm.toFixed(2)}
                        </span>
                    </div>

                    {/* Divider 1 */}
                    <div className={`w-[2px] h-10 rounded-full ${isClaro ? 'bg-black/15' : 'bg-white/20'}`}></div>

                    {/* R$/Hora */}
                    <div className="flex flex-col items-center flex-1">
                        <span className={`${labelColor} text-[8px] font-black mb-0.5 tracking-widest uppercase ${isClaro ? 'opacity-60' : 'opacity-70'}`}>R$/Hora</span>
                        <span className={`text-3xl font-black tracking-tighter leading-none`} style={{ color: getVerdictColor(hourVerdict) }}>
                            {rPerHour.toFixed(2)}
                        </span>
                    </div>

                    {/* Divider 2 */}
                    <div className={`w-[2px] h-10 rounded-full ${isClaro ? 'bg-black/15' : 'bg-white/20'}`}></div>

                    {/* Nota */}
                    <div className="flex flex-col items-center flex-1">
                        <div className="flex items-center gap-1 mb-0.5">
                            <span className={`${labelColor} text-[8px] font-black tracking-widest uppercase ${isClaro ? 'opacity-60' : 'opacity-70'}`}>Nota</span>
                            <StarIcon className="w-2 h-2" style={{ color: getVerdictColor(ratingVerdict) }} />
                        </div>
                        <span className={`text-3xl font-black tracking-tighter leading-none`} style={{ color: getVerdictColor(ratingVerdict) }}>
                            {analysis.passengerRating.toFixed(2)}
                        </span>
                    </div>
                </div>

                {/* Horizontal Divider */}
                <div className={`h-[1px] ${isClaro ? 'bg-black/5' : 'bg-white/5'} mx-10 my-2`}></div>

                {/* Bottom Row: Logo & Trip Details */}
                <div className="flex items-center justify-center gap-4">
                    <div className="scale-75 opacity-80">
                        <PlatformLogo platform={analysis.platform} theme={theme} />
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="flex items-baseline gap-0.5">
                            <span className={`text-base font-black ${textColor} tracking-tight`}>{analysis.tripTime}</span>
                            <span className={`text-[9px] font-bold ${labelColor} uppercase opacity-40`}>min</span>
                        </div>
                        <span className={`${isClaro ? 'text-gray-300' : 'text-white/10'} font-black text-xs`}>•</span>
                        <div className="flex items-baseline gap-0.5">
                            <span className={`text-base font-black ${textColor} tracking-tight`}>{analysis.tripDistance.toFixed(2)}</span>
                            <span className={`text-[9px] font-bold ${labelColor} uppercase opacity-40`}>km</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
