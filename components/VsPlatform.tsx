
import React, { useState } from 'react';
import { VetorWatermarkIcon, ArrowLeftIcon, CheckCircleIcon, SearchIcon, UberIcon, NinetyNineIcon } from './icons';

interface VsPlatformProps {
    onBack?: () => void;
}

const VerticalBar: React.FC<{
    value: number,
    max: number,
    color: string,
    label?: string,
    glow?: boolean
}> = ({ value, max, color, label, glow }) => {
    // Ensure bar has at least a little height if value > 0 for visibility
    const heightPercent = value === 0 ? 0 : Math.max((value / max) * 100, 5);

    return (
        <div className="flex flex-col items-center h-full w-12 group relative">
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs font-bold text-brand-primary-text opacity-0 group-hover:opacity-100 transition-opacity transition-transform transform translate-y-2 group-hover:translate-y-0 z-20 bg-brand-card shadow-lg border border-brand-border px-2 py-1 rounded pointer-events-none whitespace-nowrap">
                {value}
            </div>

            {/* Track */}
            <div className="w-full flex-1 bg-gray-200 dark:bg-gray-800 rounded-full relative overflow-hidden flex flex-col justify-end min-h-0 border border-transparent dark:border-white/5">
                <div
                    style={{
                        height: `${heightPercent}%`,
                        backgroundColor: color,
                        boxShadow: glow ? `0 0 15px ${color}80` : 'none'
                    }}
                    className="w-full transition-all duration-1000 rounded-full relative"
                >
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-white/20"></div>
                </div>
            </div>

            {label && (
                <span className="text-[9px] font-bold text-brand-secondary-text mt-2 uppercase tracking-wider shrink-0">{label}</span>
            )}
        </div>
    );
};

const ComparisonChart: React.FC<{
    title: string;
    icon: React.ReactNode;
    data: { uber: { good: number, bad: number }, ninetyNine: { good: number, bad: number } };
}> = ({ title, icon, data }) => {
    const maxVal = Math.max(data.uber.good, data.uber.bad, data.ninetyNine.good, data.ninetyNine.bad) * 1.2 || 10;

    return (
        <div className="mb-6">
            <div className="flex items-center gap-2 mb-3 px-2 opacity-80">
                {icon}
                <h2 className="text-xs font-bold uppercase tracking-widest text-brand-primary-text">{title}</h2>
            </div>

            <div className="grid grid-cols-2 gap-4">
                {/* UBER CARD */}
                <div className="bg-brand-card rounded-2xl p-4 border border-brand-border shadow-sm relative overflow-hidden">
                    <div className="flex items-center justify-center gap-2 mb-4">
                        <div className="w-6 h-6 rounded-full bg-black flex items-center justify-center overflow-hidden shadow-sm">
                            <img src="/assets/logos/uber-logo.png" alt="Uber" className="w-full h-full object-cover scale-105" />
                        </div>
                        <span className="text-[10px] font-bold text-brand-primary-text tracking-widest">UBER</span>
                    </div>
                    <div className="flex justify-center items-end gap-3 h-[120px]">
                        <VerticalBar value={data.uber.good} max={maxVal} color="#10B981" label="BOA" glow />
                        <VerticalBar value={data.uber.bad} max={maxVal} color="#EF4444" label="RUIM" />
                    </div>
                </div>

                {/* 99 CARD */}
                <div className="bg-brand-card rounded-2xl p-4 border border-brand-border shadow-sm relative overflow-hidden">
                    <div className="flex items-center justify-center gap-2 mb-4">
                        <div className="w-6 h-6 rounded-full bg-[#F97316] flex items-center justify-center overflow-hidden shadow-sm">
                            <img src="/assets/logos/99-logo.png" alt="99" className="w-full h-full object-cover scale-[1.35]" />
                        </div>
                        <span className="text-[10px] font-bold text-brand-primary-text tracking-widest">99</span>
                    </div>
                    <div className="flex justify-center items-end gap-3 h-[120px]">
                        <VerticalBar value={data.ninetyNine.good} max={maxVal} color="#10B981" label="BOA" glow />
                        <VerticalBar value={data.ninetyNine.bad} max={maxVal} color="#EF4444" label="RUIM" />
                    </div>
                </div>
            </div>
        </div>
    );
}

const VersusHeader: React.FC<{
    uberScore: number,
    ninetyNineScore: number,
    onBack?: () => void
}> = ({ uberScore, ninetyNineScore, onBack }) => {
    // Determine bar width percentage
    const uberHealth = Math.min(100, Math.max(20, uberScore));
    const nnHealth = Math.min(100, Math.max(20, ninetyNineScore));

    return (
        <div className="relative pt-6 pb-2 px-4 mb-2">
            {/* Back Button */}
            {onBack && (
                <button
                    onClick={onBack}
                    className="absolute top-6 left-4 z-30 text-brand-secondary-text hover:text-brand-primary-text transition-colors bg-brand-card/50 p-2 rounded-full backdrop-blur-sm border border-brand-border"
                >
                    <ArrowLeftIcon className="w-5 h-5" />
                </button>
            )}

            <div className="flex justify-between items-center gap-4 pt-8">
                {/* Player 1: Uber */}
                <div className="flex-1 flex flex-col items-end relative">
                    <div className="flex items-center gap-2 mb-2 w-full justify-end">
                        <span className="text-xs font-bold text-brand-primary-text uppercase tracking-widest">UBER</span>
                        <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center shadow-lg z-10 overflow-hidden">
                            <img src="/assets/logos/uber-logo.png" alt="Uber" className="w-full h-full object-cover scale-105" />
                        </div>
                    </div>
                    {/* Health Bar L */}
                    <div className="w-[88%] h-3 bg-gray-200 dark:bg-gray-800 rounded-l-full transform skew-x-[-15deg] overflow-hidden border border-gray-300 dark:border-gray-700 relative shadow-inner">
                        <div
                            className="h-full bg-gradient-to-r from-green-600 to-green-400 absolute right-0 top-0 bottom-0 transition-all duration-1000"
                            style={{ width: `${uberHealth}%` }}
                        ></div>
                        <div className="h-full bg-white/20 absolute right-0 w-full animate-pulse"></div>
                    </div>
                </div>

                {/* VS Badge */}
                <div className="relative z-20 shrink-0 -mt-2">
                    <div className="w-12 h-12 bg-gradient-to-br from-red-600 to-red-800 rounded-full flex items-center justify-center border-4 border-brand-bg shadow-[0_0_20px_rgba(220,38,38,0.6)] animate-pulse-slow">
                        <span className="text-white font-black italic text-lg shadow-black drop-shadow-md">VS</span>
                    </div>
                </div>

                {/* Player 2: 99 */}
                <div className="flex-1 flex flex-col items-start relative">
                    <div className="flex items-center gap-2 mb-2 w-full justify-start">
                        <div className="w-10 h-10 bg-[#F97316] rounded-full flex items-center justify-center shadow-lg z-10 text-white overflow-hidden">
                            <img src="/assets/logos/99-logo.png" alt="99" className="w-full h-full object-cover scale-[1.35]" />
                        </div>
                        <span className="text-xs font-bold text-brand-primary-text uppercase tracking-widest">99</span>
                    </div>
                    {/* Health Bar R */}
                    <div className="w-[88%] h-3 bg-gray-200 dark:bg-gray-800 rounded-r-full transform skew-x-[15deg] overflow-hidden border border-gray-300 dark:border-gray-700 relative shadow-inner">
                        <div
                            className="h-full bg-gradient-to-l from-orange-500 to-yellow-400 absolute left-0 top-0 bottom-0 transition-all duration-1000"
                            style={{ width: `${nnHealth}%` }}
                        ></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export const VsPlatform: React.FC<VsPlatformProps> = ({ onBack }) => {
    const [statsMode, setStatsMode] = useState<'offers' | 'accepted'>('accepted');

    // Mock Data - Offers (All analyzed)
    const offersData = {
        uber: { total: 12, bad: 10, good: 2, avgProfit: 4.50 },
        ninetyNine: { total: 11, bad: 5, good: 6, avgProfit: 5.80 }
    };

    // Mock Data - Accepted (Only accepted trips)
    const acceptedData = {
        uber: { total: 3, bad: 1, good: 2, avgProfit: 6.20 },
        ninetyNine: { total: 6, bad: 0, good: 6, avgProfit: 6.50 }
    };

    const currentStats = statsMode === 'offers' ? offersData : acceptedData;

    // Calculate "Health Score" for the fighting header (0-100 based on good trips ratio)
    const uberScore = currentStats.uber.total > 0 ? (currentStats.uber.good / currentStats.uber.total) * 100 : 50;
    const nnScore = currentStats.ninetyNine.total > 0 ? (currentStats.ninetyNine.good / currentStats.ninetyNine.total) * 100 : 50;

    return (
        <div className="min-h-screen bg-brand-bg font-sans text-brand-primary-text relative overflow-hidden flex flex-col animate-fade-in transition-colors duration-300">
            {/* Watermark Background */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03] text-brand-primary-text">
                <VetorWatermarkIcon className="w-[150%] h-[150%]" />
            </div>

            {/* Fighting Game Header */}
            <VersusHeader
                uberScore={uberScore}
                ninetyNineScore={nnScore}
                onBack={onBack}
            />

            {/* Main Content */}
            <main className="flex-grow flex flex-col px-5 z-10 w-full pt-2 pb-24 overflow-y-auto no-scrollbar">

                {/* Graph 1: Offers */}
                <ComparisonChart
                    title="Ofertas Recebidas"
                    icon={<SearchIcon className="w-4 h-4 text-brand-secondary-text" />}
                    data={offersData}
                />

                {/* Graph 2: Accepted */}
                <ComparisonChart
                    title="Corridas Aceitas"
                    icon={<CheckCircleIcon className="w-4 h-4 text-brand-good" />}
                    data={acceptedData}
                />

                {/* Divider */}
                <div className="h-px w-full bg-gradient-to-r from-transparent via-brand-border to-transparent my-4"></div>

                {/* Stats Cards Section */}
                <div className="mb-2">
                    <div className="flex justify-between items-center mb-4 px-1">
                        <h3 className="text-xs font-bold text-brand-secondary-text uppercase tracking-widest">Estatísticas Detalhadas</h3>
                        <div className="flex bg-brand-card border border-brand-border rounded-lg p-0.5">
                            <button
                                onClick={() => setStatsMode('offers')}
                                className={`px-3 py-1 rounded-md text-[10px] font-bold uppercase transition-all ${statsMode === 'offers' ? 'bg-brand-accent text-brand-text-on-accent shadow-sm' : 'text-brand-secondary-text hover:text-brand-primary-text'}`}
                            >
                                Ofertas
                            </button>
                            <button
                                onClick={() => setStatsMode('accepted')}
                                className={`px-3 py-1 rounded-md text-[10px] font-bold uppercase transition-all ${statsMode === 'accepted' ? 'bg-brand-good text-white shadow-sm' : 'text-brand-secondary-text hover:text-brand-primary-text'}`}
                            >
                                Aceitas
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        {/* Uber Stats */}
                        <div className="bg-brand-card p-4 rounded-2xl border border-brand-border flex flex-col gap-3 shadow-card">
                            <div className="flex justify-between items-center">
                                <span className="text-[10px] font-bold text-brand-primary-text tracking-widest">UBER</span>
                                <span className="text-xs font-bold text-brand-secondary-text">{currentStats.uber.total} Total</span>
                            </div>

                            <div className="space-y-1.5">
                                <div className="flex justify-between text-[10px]">
                                    <span className="text-brand-secondary-text">Boas</span>
                                    <span className="font-bold text-[#10B981]">{currentStats.uber.good}</span>
                                </div>
                                <div className="flex justify-between text-[10px]">
                                    <span className="text-brand-secondary-text">Ruins</span>
                                    <span className="font-bold text-[#EF4444]">{currentStats.uber.bad}</span>
                                </div>
                            </div>

                            <div className="mt-1 pt-2 border-t border-brand-border/50 flex justify-between items-center">
                                <span className="text-[10px] text-brand-secondary-text font-bold uppercase">Lucro Médio</span>
                                <span className="text-xs font-bold text-brand-primary-text">
                                    {currentStats.uber.avgProfit.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                                </span>
                            </div>
                        </div>

                        {/* 99 Stats */}
                        <div className="bg-brand-card p-4 rounded-2xl border border-brand-border flex flex-col gap-3 shadow-card">
                            <div className="flex justify-between items-center">
                                <span className="text-[10px] font-bold text-brand-primary-text tracking-widest">99</span>
                                <span className="text-xs font-bold text-brand-secondary-text">{currentStats.ninetyNine.total} Total</span>
                            </div>

                            <div className="space-y-1.5">
                                <div className="flex justify-between text-[10px]">
                                    <span className="text-brand-secondary-text">Boas</span>
                                    <span className="font-bold text-[#10B981]">{currentStats.ninetyNine.good}</span>
                                </div>
                                <div className="flex justify-between text-[10px]">
                                    <span className="text-brand-secondary-text">Ruins</span>
                                    <span className="font-bold text-[#EF4444]">{currentStats.ninetyNine.bad}</span>
                                </div>
                            </div>

                            <div className="mt-1 pt-2 border-t border-brand-border/50 flex justify-between items-center">
                                <span className="text-[10px] text-brand-secondary-text font-bold uppercase">Lucro Médio</span>
                                <span className="text-xs font-bold text-brand-primary-text">
                                    {currentStats.ninetyNine.avgProfit.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Copiloto Sincero Card (AI Insight) */}
                <div className="mt-4 mb-6 transform hover:scale-[1.01] transition-transform duration-300">
                    <div className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 rounded-[24px] p-5 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>

                        <div className="flex gap-4 relative z-10">
                            {/* Avatar: Sarcastic Human Driver Cartoon */}
                            <div className="shrink-0 relative">
                                <div className="w-16 h-16 bg-[#e0ddff] rounded-2xl border-2 border-indigo-200 dark:border-indigo-900 flex items-center justify-center shadow-lg overflow-hidden">
                                    <img
                                        src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&top=hat&hairColor=brown&facialHair=beardLight&clothing=graphicShirt&eyes=eyeRoll&eyebrows=upDown&mouth=smirk&skinColor=light"
                                        alt="Copiloto Sarcástico"
                                        className="w-14 h-14 translate-y-1"
                                    />
                                </div>
                                <div className="absolute -bottom-1 -right-1 bg-green-500 w-4 h-4 rounded-full border-2 border-white dark:border-[#111111]"></div>
                            </div>

                            <div>
                                <div className="flex items-center gap-2 mb-1">
                                    <h3 className="text-xs font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">Copiloto Sincero</h3>
                                    <span className="flex h-2 w-2 relative">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                                    </span>
                                </div>

                                {/* Comic Bubble Style */}
                                <div className="relative bg-white dark:bg-[#1A1A1A] p-3 rounded-tr-xl rounded-b-xl rounded-tl-sm border border-indigo-100 dark:border-indigo-900/50 shadow-sm text-xs text-brand-primary-text italic leading-relaxed">
                                    " 🤪 Analisando seus dados... Você recusou 10 bombas da Uber 💣, parabéns pelo livramento! 🙌 E veja só, a 99 entregou 100% de aproveitamento nas corridas aceitas 🚀. Parece que alguém achou a mina de ouro 💰 ... ou foi pura sorte? 🧐 "
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </main>
        </div>
    );
};
