
import React, { useState, useRef, useEffect } from 'react';
import {
    ArrowLeftIcon, DollarSignIcon, StarIcon, HelpIcon,
    UberIcon, UberEatsIcon, NinetyNineIcon, InDriveIcon, IFoodIcon,
    FrameIcon, TextSizeIcon, EyeOffIcon, ClockIcon, PaletteIcon,
    ChevronDownIcon, SolidCheckCircleIcon
} from './icons';
import { BrandCircle } from './BrandIcons';
import type { TrafficLightConfig } from '../types';

interface TrafficLightSettingsProps {
    onBack: () => void;
    currentConfig?: TrafficLightConfig;
    onSave?: (config: TrafficLightConfig) => void;
}

interface DualThumbSliderProps {
    icon: React.ReactNode;
    title: string;
    unitPrefix: string;
    unitSuffix: string;
    min: number;
    max: number;
    step: number;
    values: [number, number]; // [lowThreshold, highThreshold]
    onChange: (newValues: [number, number]) => void;
}

const DualThumbSlider: React.FC<DualThumbSliderProps> = ({
    icon, title, unitPrefix, unitSuffix, min, max, step, values, onChange
}) => {
    const [low, high] = values;
    const trackRef = useRef<HTMLDivElement>(null);
    const [isDragging, setIsDragging] = useState<'low' | 'high' | null>(null);

    const getPercent = (value: number) => ((value - min) / (max - min)) * 100;
    const lowPercent = getPercent(low);
    const highPercent = getPercent(high);

    const handleMove = (clientX: number) => {
        if (!trackRef.current || !isDragging) return;
        const rect = trackRef.current.getBoundingClientRect();
        const width = rect.width;
        const offsetX = clientX - rect.left;

        let percent = (offsetX / width) * 100;
        percent = Math.max(0, Math.min(100, percent));

        const rawValue = (percent / 100) * (max - min) + min;
        const newValue = Math.round(rawValue / step) * step;

        if (isDragging === 'low') {
            const clamped = Math.min(newValue, high - step);
            if (clamped >= min) onChange([parseFloat(clamped.toFixed(2)), high]);
        } else {
            const clamped = Math.max(newValue, low + step);
            if (clamped <= max) onChange([low, parseFloat(clamped.toFixed(2))]);
        }
    };

    const handleTouchMove = (e: React.TouchEvent) => handleMove(e.touches[0].clientX);
    const handleMouseMove = (e: React.MouseEvent) => {
        if (isDragging) handleMove(e.clientX);
    };

    const handleEnd = () => setIsDragging(null);

    useEffect(() => {
        const onUp = () => setIsDragging(null);
        const onMove = (e: MouseEvent) => {
            if (isDragging) handleMove(e.clientX);
        }

        if (isDragging) {
            window.addEventListener('mouseup', onUp);
            window.addEventListener('mousemove', onMove);
        }
        return () => {
            window.removeEventListener('mouseup', onUp);
            window.removeEventListener('mousemove', onMove);
        }
    }, [isDragging, low, high]);

    return (
        <div className="mb-12 relative select-none">
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-3">
                    <div className="bg-[#7231FF]/10 p-2 rounded-xl">
                        {React.cloneElement(icon as React.ReactElement, { className: "w-6 h-6 text-[#7231FF]" })}
                    </div>
                    <span className="text-white font-bold text-lg">{title}</span>
                </div>
                <button className="flex items-center gap-1 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg px-2 py-1 transition-colors">
                    <HelpIcon className="w-4 h-4 text-white/60" />
                    <span className="text-xs font-bold text-white/60">AJUDA</span>
                </button>
            </div>

            {/* Slider Area */}
            <div
                className="relative h-12 flex items-center"
                ref={trackRef}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleEnd}
                onMouseMove={handleMouseMove}
                onMouseUp={handleEnd}
                onMouseLeave={handleEnd}
            >
                {/* Track Background */}
                <div className="absolute w-full h-2 rounded-full bg-gray-200 dark:bg-[#1A1A1A] overflow-hidden flex border border-transparent dark:border-white/5 shadow-inner">
                    {/* Red Zone */}
                    <div
                        className="h-full bg-[#EF4444]"
                        style={{ width: `${lowPercent}%` }}
                    />
                    {/* Yellow Zone */}
                    <div
                        className="h-full bg-[#EAB308]"
                        style={{ width: `${highPercent - lowPercent}%` }}
                    />
                    {/* Green Zone */}
                    <div
                        className="h-full bg-[#22C55E]"
                        style={{ width: `${100 - highPercent}%` }}
                    />
                </div>

                {/* Left Thumb (Red Threshold) */}
                <div
                    className="absolute w-8 h-8 rounded-full bg-white shadow-[0_4px_10px_rgba(0,0,0,0.2)] flex items-center justify-center cursor-grab active:cursor-grabbing z-20 border-2 border-gray-100 dark:border-[#111] transition-transform active:scale-110"
                    style={{ left: `calc(${lowPercent}% - 16px)` }}
                    onMouseDown={() => setIsDragging('low')}
                    onTouchStart={() => setIsDragging('low')}
                >
                    <div className="flex gap-0.5 opacity-50">
                        <span className="text-gray-400 font-bold text-[8px]">|||</span>
                    </div>

                    {/* Red Tooltip (Below) */}
                    <div className="absolute top-10 left-1/2 -translate-x-1/2 bg-[#EF4444] text-white px-3 py-1.5 rounded-lg shadow-lg whitespace-nowrap z-30 animate-fade-in">
                        <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-[#EF4444] transform rotate-45"></div>
                        <span className="text-sm font-bold relative z-10">{unitPrefix}{low.toFixed(2)}{unitSuffix}</span>
                    </div>
                </div>

                {/* Right Thumb (Green Threshold) */}
                <div
                    className="absolute w-8 h-8 rounded-full bg-brand-good shadow-[0_4px_10px_rgba(34,197,94,0.4)] flex items-center justify-center cursor-grab active:cursor-grabbing z-20 border-2 border-white dark:border-white transition-transform active:scale-110"
                    style={{ left: `calc(${highPercent}% - 16px)` }}
                    onMouseDown={() => setIsDragging('high')}
                    onTouchStart={() => setIsDragging('high')}
                >
                    <div className="flex gap-0.5 text-white/80">
                        <span className="font-bold text-[8px]">|||</span>
                    </div>

                    {/* Green Tooltip (Above) */}
                    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 bg-[#22C55E] text-white px-3 py-1.5 rounded-lg shadow-lg whitespace-nowrap z-30 animate-fade-in">
                        <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-[#22C55E] transform rotate-45"></div>
                        <span className="text-sm font-bold relative z-10">{unitPrefix}{high.toFixed(2)}{unitSuffix}</span>
                    </div>
                </div>
            </div>

            <div className="flex justify-between mt-8 text-xs font-bold uppercase tracking-widest">
                <span className="text-[#EF4444] bg-[#EF4444]/10 px-2 py-1 rounded">Ruim</span>
                <span className="text-[#22C55E] bg-[#22C55E]/10 px-2 py-1 rounded">Bom</span>
            </div>
        </div>
    );
};

const SingleSlider = ({
    value,
    min,
    max,
    onChange
}: {
    value: number,
    min: number,
    max: number,
    onChange: (val: number) => void
}) => {
    const percent = ((value - min) / (max - min)) * 100;

    return (
        <div className="relative w-full h-8 flex items-center">
            <div className="w-full h-1.5 bg-gray-700 rounded-full relative overflow-hidden">
                <div
                    className="absolute top-0 left-0 h-full bg-[#FF6B00] rounded-full"
                    style={{ width: `${percent}%` }}
                />
            </div>
            <input
                type="range"
                min={min}
                max={max}
                step={1}
                value={value}
                onChange={(e) => onChange(Number(e.target.value))}
                className="absolute w-full h-full opacity-0 cursor-pointer z-10"
            />
            {/* Custom Thumb */}
            <div
                className="absolute w-6 h-6 bg-[#FF6B00] rounded-full border-2 border-[#0F1523] shadow-md pointer-events-none transition-all duration-75"
                style={{ left: `calc(${percent}% - 12px)` }}
            />
        </div>
    )
}



const PositionOption = ({
    type,
    active,
    onClick
}: {
    type: 'left' | 'center' | 'right',
    active: boolean,
    onClick: () => void
}) => (
    <div onClick={onClick} className="flex flex-col items-center gap-4 cursor-pointer group">
        {/* Radio Circle */}
        <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${active
            ? 'bg-[#22C55E] border-[#22C55E] shadow-lg scale-110'
            : 'border-gray-600 bg-transparent group-hover:border-gray-400'
            }`}>
            {active && <SolidCheckCircleIcon className="w-5 h-5 text-white" />}
        </div>

        {/* Phone Frame - More Rounded like iPhone */}
        <div className={`w-20 h-32 bg-white dark:bg-[#1A1A1A] rounded-[24px] relative border-4 transition-all duration-300 ${active
            ? 'border-[#FF6B00] shadow-[0_0_20px_rgba(255,107,0,0.3)] scale-105'
            : 'border-gray-200 dark:border-white/10 opacity-60 hover:opacity-80'
            }`}>
            {/* The Orange Card - Fully Rounded Floating Capsule (No corners on sides) */}
            <div className={`absolute top-1/2 -translate-y-1/2 h-10 bg-[#FF6B00] shadow-lg transition-all duration-300 border-2 border-white/20 ${type === 'left' ? 'left-1 w-12 rounded-[20px]' :
                type === 'center' ? 'left-1/2 -translate-x-1/2 w-14 rounded-[20px]' :
                    'right-1 w-12 rounded-[20px]'
                }`}></div>
        </div>
    </div>
);

export const TrafficLightSettings: React.FC<TrafficLightSettingsProps> = ({ onBack, currentConfig, onSave }) => {
    const [kmValues, setKmValues] = useState<[number, number]>(currentConfig?.km || [1.40, 3.30]);
    const [hourValues, setHourValues] = useState<[number, number]>(currentConfig?.hour || [30, 75]);
    const [ratingValues, setRatingValues] = useState<[number, number]>(currentConfig?.rating || [4.22, 4.90]);

    // Visual Settings State - Initialize with currentConfig
    const [cardPosition, setCardPosition] = useState<'left' | 'center' | 'right'>(currentConfig?.cardPosition || 'center');
    const [fontSize, setFontSize] = useState(currentConfig?.fontSize || 15);
    const [opacity, setOpacity] = useState(currentConfig?.opacity || 100);
    const [duration, setDuration] = useState(currentConfig?.duration || 10);
    const [colorBlindMode, setColorBlindMode] = useState(currentConfig?.colorBlindMode || false);

    const [isPositionExpanded, setIsPositionExpanded] = useState(false);

    // Apps State
    const [apps, setApps] = useState({
        uber: true,
        uberDelivery: false,
        ninetyNine: true,
        ninetyNineOptions: true,
        inDrive: true,
        ifood: false
    });

    const isFirstRun = useRef(true);

    useEffect(() => {
        if (isFirstRun.current) {
            isFirstRun.current = false;
            return;
        }
        if (onSave) {
            onSave({
                km: kmValues,
                hour: hourValues,
                rating: ratingValues,
                // Include Visuals in Save
                cardPosition,
                fontSize,
                opacity,
                duration,
                colorBlindMode
            });
        }
    }, [kmValues, hourValues, ratingValues, cardPosition, fontSize, opacity, duration, colorBlindMode, onSave]);

    const toggleApp = (key: keyof typeof apps) => {
        setApps(prev => ({ ...prev, [key]: !prev[key] }));
    }

    const getPositionText = (pos: string) => {
        switch (pos) {
            case 'left': return 'Esquerda';
            case 'center': return 'Centro';
            case 'right': return 'Direita';
            default: return 'Centro';
        }
    }

    return (
        <div className="bg-brand-bg dark:bg-[#06070B] min-h-screen font-sans text-brand-primary-text animate-fade-in relative pb-10 transition-colors duration-500">
            {/* Header */}
            <header className="p-5 flex items-center gap-4 border-b border-brand-border dark:border-white/5 bg-brand-bg/90 dark:bg-[#06070B]/90 backdrop-blur-md sticky top-0 z-40 transition-colors duration-500">
                <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition-colors group">
                    <ArrowLeftIcon className="w-6 h-6 text-brand-secondary-text group-hover:text-brand-primary-text transition-colors" />
                </button>
                <h1 className="text-xl font-bold text-brand-primary-text">Cálculo de Ganhos</h1>
            </header>

            <main className="p-6 max-w-lg mx-auto">

                {/* Aplicativos Grid */}
                <div className="mb-10 mt-2">
                    <h2 className="text-lg font-bold text-brand-primary-text mb-2 px-1">Aplicativos</h2>
                    <p className="text-sm text-brand-secondary-text mb-6 leading-relaxed px-1">
                        Toque para ativar ou desativar a análise automática nas plataformas.
                    </p>

                    <div className="grid grid-cols-3 gap-y-8 gap-x-2 justify-items-center py-2">
                        <div className={`transition-all duration-300 ${apps.uber ? 'scale-105 filter-none' : 'grayscale opacity-60 scale-95'}`}>
                            <BrandCircle
                                name="Uber"
                                imageSrc="/brands/uber.png"
                                onClick={() => toggleApp('uber')}
                            />
                        </div>
                        <div className={`transition-all duration-300 ${apps.uberDelivery ? 'scale-105 filter-none' : 'grayscale opacity-60 scale-95'}`}>
                            <BrandCircle
                                name="Uber Eats"
                                imageSrc="/brands/uber-eats.png"
                                onClick={() => toggleApp('uberDelivery')}
                            />
                        </div>
                        <div className={`transition-all duration-300 ${apps.ninetyNine ? 'scale-105 filter-none' : 'grayscale opacity-60 scale-95'}`}>
                            <BrandCircle
                                name="99"
                                imageSrc="/brands/99.png"
                                onClick={() => toggleApp('ninetyNine')}
                            />
                        </div>
                        <div className={`transition-all duration-300 ${apps.ninetyNineOptions ? 'scale-105 filter-none' : 'grayscale opacity-60 scale-95'}`}>
                            <BrandCircle
                                name="99 Pop"
                                imageSrc="/brands/99-pop.png"
                                onClick={() => toggleApp('ninetyNineOptions')}
                            />
                        </div>
                        <div className={`transition-all duration-300 ${apps.inDrive ? 'scale-105 filter-none' : 'grayscale opacity-60 scale-95'}`}>
                            <BrandCircle
                                name="InDrive"
                                imageSrc="/brands/indrive.png"
                                onClick={() => toggleApp('inDrive')}
                            />
                        </div>
                        <div className={`transition-all duration-300 ${apps.ifood ? 'scale-105 filter-none' : 'grayscale opacity-60 scale-95'}`}>
                            <BrandCircle
                                name="iFood"
                                imageSrc="/brands/ifood.png"
                                onClick={() => toggleApp('ifood')}
                            />
                        </div>
                    </div>
                </div>

                {/* Removed Divider */}

                <div className="mb-8">
                    <h2 className="text-lg font-bold text-brand-primary-text mb-2 px-1">Semáforo de Valores</h2>
                    <p className="text-brand-secondary-text text-sm mb-6 leading-relaxed px-1">
                        Defina suas metas arrastando os balões para classificar a rentabilidade:
                    </p>

                    {/* Legend */}
                    <div className="grid grid-cols-1 gap-2 mb-6 bg-brand-card dark:bg-[#0F1523] p-4 rounded-xl border border-brand-border dark:border-white/5">
                        <div className="flex items-center gap-3">
                            <div className={`w-2.5 h-2.5 rounded-full ${colorBlindMode ? 'bg-[#EF4444]' : 'bg-[#EF4444]'} shadow-[0_0_8px_rgba(239,68,68,0.5)]`}></div>
                            <span className="text-xs font-medium text-brand-secondary-text"><strong className="text-brand-primary-text">Vermelho:</strong> Corridas ruins, ignorar.</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-2.5 h-2.5 rounded-full bg-[#EAB308] shadow-[0_0_8px_rgba(234,179,8,0.5)]"></div>
                            <span className="text-xs font-medium text-brand-secondary-text"><strong className="text-brand-primary-text">Amarelo:</strong> Corridas médias, avaliar.</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className={`w-2.5 h-2.5 rounded-full ${colorBlindMode ? 'bg-[#3B82F6]' : 'bg-[#22C55E]'} shadow-[0_0_8px_rgba(34,197,94,0.5)]`}></div>
                            <span className="text-xs font-medium text-brand-secondary-text"><strong className="text-brand-primary-text">Verde:</strong> Corridas ótimas, aceitar!</span>
                        </div>
                    </div>
                </div>

                <div className="space-y-2 bg-brand-card dark:bg-[#121212] p-6 rounded-[32px] border border-brand-border dark:border-white/5 shadow-card dark:shadow-2xl transition-colors duration-300">
                    <DualThumbSlider
                        icon={<DollarSignIcon />}
                        title="Ganhos por Km"
                        unitPrefix="R$ "
                        unitSuffix=" /km"
                        min={0.5}
                        max={5.0}
                        step={0.1}
                        values={kmValues}
                        onChange={setKmValues}
                    />

                    {/* Removed Divider */}

                    <DualThumbSlider
                        icon={<DollarSignIcon />}
                        title="Ganhos por Hora"
                        unitPrefix="R$ "
                        unitSuffix=" /Hr"
                        min={10}
                        max={100}
                        step={1}
                        values={hourValues}
                        onChange={setHourValues}
                    />

                    {/* Removed Divider */}

                    <DualThumbSlider
                        icon={<StarIcon />}
                        title="Nota do passageiro"
                        unitPrefix=""
                        unitSuffix=""
                        min={4.0}
                        max={5.0}
                        step={0.01}
                        values={ratingValues}
                        onChange={setRatingValues}
                    />
                </div>

                {/* Visual Settings Section */}
                <div className="mt-8 space-y-6 bg-brand-card dark:bg-[#121212] p-6 rounded-[32px] border border-brand-border dark:border-white/5 shadow-card dark:shadow-2xl">

                    {/* Position Toggle (Expandable) */}
                    <div>
                        <div
                            className="flex justify-between items-center cursor-pointer active:scale-[0.98] transition-transform"
                            onClick={() => setIsPositionExpanded(!isPositionExpanded)}
                        >
                            <div className="flex items-start gap-4">
                                <FrameIcon className="w-6 h-6 text-[#FF6B00]" />
                                <div>
                                    <h3 className="text-sm font-bold text-brand-primary-text">Posição do Cartão</h3>
                                    <p className="text-xs text-brand-secondary-text mt-1 max-w-[150px]">Defina onde aparece o cartão na tela</p>
                                </div>
                            </div>
                            <button className="text-sm font-bold text-[#FF6B00] flex items-center gap-1">
                                {getPositionText(cardPosition)}
                                <ChevronDownIcon className={`w-4 h-4 transition-transform duration-300 ${isPositionExpanded ? 'rotate-180' : ''}`} />
                            </button>
                        </div>

                        {/* Collapsible Visual Selector */}
                        <div className={`grid grid-cols-3 gap-4 pt-6 transition-all duration-500 overflow-hidden ${isPositionExpanded ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0 pt-0'}`}>
                            <PositionOption
                                type="left"
                                active={cardPosition === 'left'}
                                onClick={() => setCardPosition('left')}
                            />
                            <PositionOption
                                type="center"
                                active={cardPosition === 'center'}
                                onClick={() => setCardPosition('center')}
                            />
                            <PositionOption
                                type="right"
                                active={cardPosition === 'right'}
                                onClick={() => setCardPosition('right')}
                            />
                        </div>
                    </div>

                    {/* Removed Divider */}

                    {/* Font Size */}
                    <div>
                        <div className="flex justify-between items-center mb-3">
                            <div className="flex items-center gap-4">
                                <TextSizeIcon className="w-6 h-6 text-[#FF6B00]" />
                                <h3 className="text-sm font-bold text-brand-primary-text">Tamanho da fonte</h3>
                            </div>
                            <span className="text-sm font-bold text-[#FF6B00]">{fontSize}</span>
                        </div>
                        <div className="flex justify-between items-center text-xs font-bold text-brand-secondary-text mb-1">
                            <span>12</span>
                            <span>18</span>
                        </div>
                        <SingleSlider value={fontSize} min={12} max={18} onChange={setFontSize} />
                    </div>

                    {/* Removed Divider */}

                    {/* Opacity */}
                    <div>
                        <div className="flex justify-between items-center mb-3">
                            <div className="flex items-center gap-4">
                                <EyeOffIcon className="w-6 h-6 text-[#FF6B00]" />
                                <h3 className="text-sm font-bold text-brand-primary-text">Opacidade do cartão</h3>
                            </div>
                            <span className="text-sm font-bold text-[#FF6B00]">{opacity}%</span>
                        </div>
                        <div className="flex justify-between items-center text-xs font-bold text-brand-secondary-text mb-1">
                            <span>30%</span>
                            <span>100%</span>
                        </div>
                        <SingleSlider value={opacity} min={30} max={100} onChange={setOpacity} />
                    </div>

                    {/* Removed Divider */}

                    {/* Duration */}
                    <div>
                        <div className="flex justify-between items-center mb-3">
                            <div className="flex items-center gap-4">
                                <ClockIcon className="w-6 h-6 text-[#FF6B00]" />
                                <h3 className="text-sm font-bold text-brand-primary-text">Duração do cartão</h3>
                            </div>
                            <span className="text-sm font-bold text-[#FF6B00]">{duration} segs</span>
                        </div>
                        <div className="flex justify-between items-center text-xs font-bold text-brand-secondary-text mb-1">
                            <span>3</span>
                            <span>10</span>
                        </div>
                        <SingleSlider value={duration} min={3} max={10} onChange={setDuration} />
                    </div>

                    {/* Removed Divider */}

                    {/* Colorblind Mode */}
                    <div className="flex justify-between items-center">
                        <div className="flex items-start gap-4">
                            <PaletteIcon className="w-6 h-6 text-[#FF6B00]" />
                            <div>
                                <h3 className="text-sm font-bold text-brand-primary-text">Modo Daltônico</h3>
                                <p className="text-xs text-brand-secondary-text mt-1 max-w-[150px]">Otimiza as cores do semáforo para daltônicos</p>
                            </div>
                        </div>
                        <button
                            onClick={() => setColorBlindMode(!colorBlindMode)}
                            className={`text-sm font-bold px-3 py-1.5 rounded-lg border min-w-[90px] text-center transition-colors ${colorBlindMode
                                ? 'bg-[#FF6B00] text-black border-[#FF6B00]'
                                : 'text-[#FF6B00] bg-[#FF6B00]/10 border-[#FF6B00]/20'
                                }`}
                        >
                            {colorBlindMode ? 'Ativado' : 'Desativado'}
                        </button>
                    </div>

                </div>

            </main>
        </div>
    );
};
