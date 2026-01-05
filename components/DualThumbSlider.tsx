import React, { useState, useRef, useEffect, useCallback } from 'react';

interface DualThumbSliderProps {
    min: number;
    max: number;
    step: number;
    badValue: number;
    goodValue: number;
    onBadChange: (value: number) => void;
    onGoodChange: (value: number) => void;
    unit?: string;
    decimals?: number;
    symbol?: string;
}

export const DualThumbSlider: React.FC<DualThumbSliderProps> = ({
    min,
    max,
    step,
    badValue,
    goodValue,
    onBadChange,
    onGoodChange,
    unit = '',
    decimals = 2,
    symbol = 'R$'
}) => {
    const sliderRef = useRef<HTMLDivElement>(null);
    const [activeThumb, setActiveThumb] = useState<'bad' | 'good' | null>(null);

    const badPercent = ((badValue - min) / (max - min)) * 100;
    const goodPercent = ((goodValue - min) / (max - min)) * 100;

    const handleMove = useCallback((clientX: number) => {
        if (!sliderRef.current || !activeThumb) return;

        const rect = sliderRef.current.getBoundingClientRect();
        // Calculate percent based on the drag area width
        const percent = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
        const rawValue = min + (percent / 100) * (max - min);
        const steppedValue = Math.round(rawValue / step) * step;
        const value = Math.max(min, Math.min(max, steppedValue));

        if (activeThumb === 'bad') {
            if (value < goodValue - step) {
                onBadChange(parseFloat(value.toFixed(decimals)));
            }
        } else {
            if (value > badValue + step) {
                onGoodChange(parseFloat(value.toFixed(decimals)));
            }
        }
    }, [activeThumb, min, max, step, badValue, goodValue, onBadChange, onGoodChange, decimals]);

    useEffect(() => {
        const onMouseMove = (e: MouseEvent) => handleMove(e.clientX);
        const onTouchMove = (e: TouchEvent) => handleMove(e.touches[0].clientX);
        const onEnd = () => setActiveThumb(null);

        if (activeThumb) {
            window.addEventListener('mousemove', onMouseMove);
            window.addEventListener('mouseup', onEnd);
            window.addEventListener('touchmove', onTouchMove, { passive: false });
            window.addEventListener('touchend', onEnd);
        }

        return () => {
            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('mouseup', onEnd);
            window.removeEventListener('touchmove', onTouchMove);
            window.removeEventListener('touchend', onEnd);
        };
    }, [activeThumb, handleMove]);

    const formatValue = (value: number) => {
        const val = value.toLocaleString('pt-BR', {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals
        });
        if (symbol === '⭐') return `⭐ ${val}`;
        return `${symbol} ${val}${unit}`;
    };

    return (
        <div className="relative h-32 w-full select-none flex flex-col justify-center px-8 mb-4">
            {/* Track Background */}
            <div
                ref={sliderRef}
                className="relative h-1.5 w-full bg-gray-700 rounded-full flex cursor-pointer"
                onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const percent = ((e.clientX - rect.left) / rect.width) * 100;
                    if (Math.abs(percent - badPercent) < Math.abs(percent - goodPercent)) {
                        const val = min + (percent / 100) * (max - min);
                        onBadChange(parseFloat(Math.max(min, Math.min(goodValue - step, val)).toFixed(decimals)));
                    } else {
                        const val = min + (percent / 100) * (max - min);
                        onGoodChange(parseFloat(Math.max(badValue + step, Math.min(max, val)).toFixed(decimals)));
                    }
                }}
            >
                {/* Zones */}
                <div
                    className="h-full bg-red-600 rounded-l-full"
                    style={{ width: `${badPercent}%` }}
                />
                <div
                    className="h-full bg-yellow-400"
                    style={{ width: `${goodPercent - badPercent}%` }}
                />
                <div
                    className="h-full bg-green-600 rounded-r-full"
                    style={{ width: `${100 - goodPercent}%` }}
                />

                {/* Left/Right Text Labels */}
                <span className="absolute -left-6 top-1/2 -translate-y-1/2 text-[10px] font-bold text-red-500/80">Ruim</span>
                <span className="absolute -right-6 top-1/2 -translate-y-1/2 text-[10px] font-bold text-green-500/80">Bom</span>
            </div>

            {/* Bad Thumb (Red - BELOW) */}
            <div
                onMouseDown={(e) => { e.stopPropagation(); setActiveThumb('bad'); }}
                onTouchStart={(e) => { e.stopPropagation(); setActiveThumb('bad'); }}
                className={`absolute w-4.5 h-4.5 rounded-full bg-red-600 border-2 border-white shadow-lg z-30 transform -translate-x-1/2 -translate-y-1/2 cursor-grab active:cursor-grabbing transition-transform ${activeThumb === 'bad' ? 'scale-125' : 'hover:scale-110'}`}
                style={{
                    left: `calc(32px + (${badPercent}% * (100% - 64px) / 100))`,
                    top: '50%',
                    width: '18px',
                    height: '18px'
                }}
            >
                {/* Hit Area */}
                <div className="absolute inset-[-12px] rounded-full" />

                {/* Tooltip Red (BELOW) */}
                <div className="absolute top-8 left-1/2 -translate-x-1/2 bg-red-600 text-white text-[10px] font-bold py-1.5 px-3 rounded-lg whitespace-nowrap shadow-xl flex items-center gap-1 border border-white/10 z-50">
                    {formatValue(badValue)}
                    <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-red-600 rotate-45"></div>
                </div>
            </div>

            {/* Good Thumb (Green - ABOVE) */}
            <div
                onMouseDown={(e) => { e.stopPropagation(); setActiveThumb('good'); }}
                onTouchStart={(e) => { e.stopPropagation(); setActiveThumb('good'); }}
                className={`absolute w-4.5 h-4.5 rounded-full bg-green-600 border-2 border-white shadow-lg z-30 transform -translate-x-1/2 -translate-y-1/2 cursor-grab active:cursor-grabbing transition-transform ${activeThumb === 'good' ? 'scale-125' : 'hover:scale-110'}`}
                style={{
                    left: `calc(32px + (${goodPercent}% * (100% - 64px) / 100))`,
                    top: '50%',
                    width: '18px',
                    height: '18px'
                }}
            >
                {/* Hit Area */}
                <div className="absolute inset-[-12px] rounded-full" />

                {/* Tooltip Green (ABOVE) */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-green-600 text-white text-[10px] font-bold py-1.5 px-3 rounded-lg whitespace-nowrap shadow-xl flex items-center gap-1 border border-white/10 z-50">
                    {formatValue(goodValue)}
                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-green-600 rotate-45"></div>
                </div>
            </div>
        </div>
    );
};
