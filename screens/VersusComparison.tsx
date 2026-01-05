import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { DonutChart, BarChart, LineChart } from '../components/Charts';
import type { TripAnalysis } from '../types';

// Types for statistics
interface PlatformStats {
    total: number;
    good: number;
    bad: number;
    medium: number;
    avgProfit: number;
    avgDistance: number;
    totalProfit: number;
}

// Vertical Bar Chart Component
const VerticalBar: React.FC<{
    value: number;
    maxValue: number;
    color: 'good' | 'bad';
    label: string;
    showValue?: boolean;
}> = ({ value, maxValue, color, label, showValue = true }) => {
    const heightPercent = maxValue > 0 ? Math.max((value / maxValue) * 100, 8) : 8;

    const colors = {
        good: {
            bg: 'from-[#00E676] to-[#00C853]',
            shadow: 'shadow-[0_0_20px_rgba(0,230,118,0.3)]',
            text: 'text-[#00E676]'
        },
        bad: {
            bg: 'from-[#FF5252] to-[#D32F2F]',
            shadow: 'shadow-[0_0_20px_rgba(255,82,82,0.3)]',
            text: 'text-[#FF5252]'
        }
    };

    return (
        <div className="flex flex-col items-center gap-2 flex-1">
            <div className="relative h-28 w-10 flex flex-col justify-end">
                <div
                    className={`w-full rounded-t-xl rounded-b-lg bg-gradient-to-t ${colors[color].bg} ${colors[color].shadow} transition-all duration-700 ease-out relative overflow-hidden`}
                    style={{ height: `${heightPercent}%` }}
                >
                    <div className="absolute inset-0 bg-gradient-to-t from-transparent via-white/20 to-transparent animate-pulse" />
                    {showValue && value > 0 && (
                        <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-black/80 backdrop-blur-md px-2 py-0.5 rounded-md text-[10px] font-black text-white border border-white/10 whitespace-nowrap">
                            {value}
                        </div>
                    )}
                </div>
            </div>
            <span className={`text-[9px] font-black uppercase tracking-widest ${colors[color].text}`}>
                {label}
            </span>
        </div>
    );
};

// Trip History Item Component - Design matching reference image
const TripHistoryItem: React.FC<{
    trip: TripAnalysis;
    index: number;
    onDelete?: (id: string) => void;
}> = ({ trip, index, onDelete }) => {
    const platformConfig: Record<string, { bg: string; textColor: string; logo: string }> = {
        'Uber': { bg: 'bg-black', textColor: 'text-white', logo: 'UBER' },
        '99': { bg: 'bg-[#FF8800]', textColor: 'text-white', logo: '99' },
        'inDrive': { bg: 'bg-[#C6FF00]', textColor: 'text-black', logo: 'iD' },
        'Desconhecido': { bg: 'bg-gray-600', textColor: 'text-white', logo: '?' }
    };

    const platform = platformConfig[trip.platform] || platformConfig['Desconhecido'];

    // Format date - for demo we use current time
    const formatDate = () => {
        const now = new Date();
        const days = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
        const day = days[now.getDay()];
        const hours = now.getHours();
        const minutes = now.getMinutes().toString().padStart(2, '0');
        const period = hours >= 12 ? 'pm' : 'am';
        const hour12 = hours % 12 || 12;
        return `${day} · ${hour12}:${minutes}${period}`;
    };

    // Calculate metrics
    const perKm = trip.totalDistance > 0 ? (trip.fare / trip.totalDistance).toFixed(2).replace('.', ',') : '0,00';
    const perHour = trip.tripTime > 0 ? ((trip.fare / trip.tripTime) * 60).toFixed(2).replace('.', ',') : '0,00';
    const rating = trip.passengerRating.toFixed(2).replace('.', ',');

    return (
        <div
            className="bg-[#161b18] border border-white/5 rounded-2xl overflow-hidden transition-all duration-300 hover:border-white/10"
            style={{ animationDelay: `${index * 50}ms` }}
        >
            {/* Header Row: Platform + Date + Delete */}
            <div className="flex items-center justify-between px-4 pt-4 pb-3 border-b border-white/5">
                <div className="flex items-center gap-3">
                    {/* Platform Logo */}
                    <div className={`w-12 h-8 ${platform.bg} rounded-lg flex items-center justify-center shadow-md`}>
                        <span className={`${platform.textColor} text-[10px] font-black tracking-tight`}>{platform.logo}</span>
                    </div>
                    <div>
                        <p className="text-white/60 text-xs font-medium">{formatDate()}</p>
                        <p className="text-white/30 text-[10px] font-bold">{trip.platform}</p>
                    </div>
                </div>
                {/* Delete Button */}
                {onDelete && (
                    <button
                        onClick={() => onDelete(trip.id || '')}
                        className="w-8 h-8 bg-[#FF5252]/10 rounded-lg flex items-center justify-center hover:bg-[#FF5252]/20 transition-colors"
                    >
                        <span className="material-symbols-outlined text-[#FF5252] text-[18px]">delete</span>
                    </button>
                )}
            </div>

            {/* Main Content: Value + Metrics */}
            <div className="px-4 py-4">
                <div className="flex items-start justify-between mb-4">
                    {/* Fare Value */}
                    <div>
                        <span className="text-[#00E676] text-2xl font-black tracking-tight">
                            R$ {trip.fare.toFixed(2).replace('.', ',')}
                        </span>
                    </div>

                    {/* Metrics Grid */}
                    <div className="flex gap-4">
                        <div className="text-center">
                            <p className="text-[9px] text-white/30 font-bold uppercase mb-0.5">R$/km</p>
                            <p className="text-sm font-black text-white">{perKm}</p>
                        </div>
                        <div className="text-center">
                            <p className="text-[9px] text-white/30 font-bold uppercase mb-0.5">R$/Hora</p>
                            <p className="text-sm font-black text-white">{perHour}</p>
                        </div>
                        <div className="text-center">
                            <p className="text-[9px] text-white/30 font-bold uppercase mb-0.5">Nota</p>
                            <p className="text-sm font-black text-white">{rating}</p>
                        </div>
                    </div>
                </div>

                {/* Distance + Time */}
                <div className="flex items-center gap-3 mb-4 py-2 px-3 bg-white/5 rounded-xl">
                    <div className="flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-[#00E676] text-[16px]">route</span>
                        <span className="text-white font-bold text-sm">{trip.totalDistance.toFixed(2)} km</span>
                    </div>
                    <div className="w-1 h-1 rounded-full bg-white/20" />
                    <div className="flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-[#FFB300] text-[16px]">schedule</span>
                        <span className="text-white font-bold text-sm">{trip.tripTime} min</span>
                    </div>
                </div>

                {/* Origin & Destination */}
                <div className="space-y-2.5">
                    {/* Origin */}
                    <div className="flex items-start gap-3">
                        <div className="flex flex-col items-center pt-1">
                            <div className="w-2.5 h-2.5 rounded-full bg-[#00E676] shadow-[0_0_8px_rgba(0,230,118,0.5)]" />
                            <div className="w-px h-4 bg-white/10 my-1" />
                        </div>
                        <div className="flex-1">
                            <p className="text-white/80 text-xs font-medium leading-relaxed">
                                {trip.origin || 'Origem da corrida'}
                            </p>
                        </div>
                    </div>

                    {/* Destination */}
                    <div className="flex items-start gap-3">
                        <div className="flex flex-col items-center pt-1">
                            <div className="w-2.5 h-2.5 rounded-sm bg-white/60" />
                        </div>
                        <div className="flex-1">
                            <p className="text-white/80 text-xs font-medium leading-relaxed">
                                {trip.destination || 'Destino da corrida'}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};


// Platform Card Component
const PlatformCard: React.FC<{
    name: string;
    bgColor: string;
    stats: PlatformStats;
    isLeading?: boolean;
    accentColor: string;
}> = ({ name, bgColor, stats, isLeading, accentColor }) => (
    <div className={`relative bg-[#161b18] rounded-[28px] p-5 border transition-all duration-300 overflow-hidden group ${isLeading ? 'border-[#00E676]/30 shadow-[0_0_40px_rgba(0,230,118,0.1)]' : 'border-white/5'
        }`}>
        {isLeading && (
            <div className="absolute top-0 right-0 bg-gradient-to-r from-[#00E676] to-[#00C853] text-black text-[8px] font-black px-3 py-1.5 rounded-bl-xl uppercase tracking-wider flex items-center gap-1">
                <span className="material-symbols-outlined text-[12px]">trending_up</span>
                LIDERANDO
            </div>
        )}

        <div className={`absolute -top-10 -right-10 w-32 h-32 rounded-full blur-3xl opacity-20 pointer-events-none`} style={{ backgroundColor: accentColor }} />

        <div className="flex items-center gap-3 mb-5">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg relative overflow-hidden`} style={{ backgroundColor: bgColor }}>
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent" />
                <span className="text-white font-black text-sm relative z-10">{name}</span>
            </div>
            <div>
                <h3 className="text-white font-black text-lg tracking-tight">{name}</h3>
                <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Plataforma</p>
            </div>
        </div>

        <div className="flex justify-center gap-4 mb-6 py-2">
            <VerticalBar value={stats.good} maxValue={Math.max(stats.good, stats.bad) * 1.2 || 10} color="good" label="Boas" />
            <VerticalBar value={stats.bad} maxValue={Math.max(stats.good, stats.bad) * 1.2 || 10} color="bad" label="Ruins" />
        </div>

        <div className="grid grid-cols-2 gap-3">
            <div className="bg-black/40 rounded-2xl p-3 border border-white/5">
                <span className="text-[9px] font-bold text-white/30 uppercase tracking-widest block mb-1">Total</span>
                <span className="text-xl font-black text-white">{stats.total}</span>
            </div>
            <div className="bg-black/40 rounded-2xl p-3 border border-white/5">
                <span className="text-[9px] font-bold text-white/30 uppercase tracking-widest block mb-1">Lucro Médio</span>
                <div className="flex items-baseline gap-1">
                    <span className="text-[10px] text-[#00E676] font-bold">R$</span>
                    <span className="text-xl font-black text-[#00E676]">{stats.avgProfit.toFixed(2).replace('.', ',')}</span>
                </div>
            </div>
        </div>
    </div>
);

// Comparison Section Component
const ComparisonSection: React.FC<{
    title: string;
    icon: string;
    iconColor: string;
    uberData: { good: number; bad: number };
    nnData: { good: number; bad: number };
}> = ({ title, icon, iconColor, uberData, nnData }) => {
    const maxVal = Math.max(uberData.good, uberData.bad, nnData.good, nnData.bad) * 1.2 || 10;

    return (
        <div className="mb-8">
            <div className="flex items-center gap-2 mb-5 px-1">
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center border border-white/5`} style={{ backgroundColor: `${iconColor}15` }}>
                    <span className="material-symbols-outlined text-[16px]" style={{ color: iconColor }}>{icon}</span>
                </div>
                <h2 className="text-sm font-black text-white uppercase tracking-wider">{title}</h2>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#161b18]/60 backdrop-blur-xl rounded-[24px] p-5 border border-white/5 relative overflow-hidden">
                    <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                    <div className="flex items-center justify-center gap-2 mb-4">
                        <div className="w-7 h-7 bg-black rounded-lg flex items-center justify-center shadow-md">
                            <span className="text-white text-[8px] font-black">UBER</span>
                        </div>
                    </div>
                    <div className="flex justify-center gap-3">
                        <VerticalBar value={uberData.good} maxValue={maxVal} color="good" label="Boa" />
                        <VerticalBar value={uberData.bad} maxValue={maxVal} color="bad" label="Ruim" />
                    </div>
                </div>

                <div className="bg-[#161b18]/60 backdrop-blur-xl rounded-[24px] p-5 border border-white/5 relative overflow-hidden">
                    <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#FF8800]/20 to-transparent" />
                    <div className="flex items-center justify-center gap-2 mb-4">
                        <div className="w-7 h-7 bg-[#FF8800] rounded-lg flex items-center justify-center shadow-md shadow-orange-900/20">
                            <span className="text-white text-[10px] font-black">99</span>
                        </div>
                    </div>
                    <div className="flex justify-center gap-3">
                        <VerticalBar value={nnData.good} maxValue={maxVal} color="good" label="Boa" />
                        <VerticalBar value={nnData.bad} maxValue={maxVal} color="bad" label="Ruim" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export const VersusComparison = () => {
    const navigate = useNavigate();
    const { activeAnalyses } = useAppContext();
    const [viewType, setViewType] = useState<'overview' | 'history'>('overview');
    const [statsMode, setStatsMode] = useState<'offers' | 'accepted'>('accepted');

    // Calculate real stats from activeAnalyses
    const platformStats = useMemo(() => {
        const uberAnalyses = activeAnalyses.filter(a => a.platform === 'Uber');
        const nnAnalyses = activeAnalyses.filter(a => a.platform === '99');

        const calcStats = (analyses: typeof activeAnalyses): PlatformStats => {
            if (analyses.length === 0) {
                return { total: 0, good: 0, bad: 0, medium: 0, avgProfit: 0, avgDistance: 0, totalProfit: 0 };
            }
            const good = analyses.filter(a => a.verdict === 'Boa').length;
            const bad = analyses.filter(a => a.verdict === 'Ruim').length;
            const medium = analyses.filter(a => a.verdict === 'Média').length;
            const totalProfit = analyses.reduce((sum, a) => sum + a.netProfit, 0);
            const avgProfit = totalProfit / analyses.length;
            const avgDistance = analyses.reduce((sum, a) => sum + a.totalDistance, 0) / analyses.length;
            return { total: analyses.length, good, bad, medium, avgProfit, avgDistance, totalProfit };
        };

        return {
            uber: calcStats(uberAnalyses),
            ninetyNine: calcStats(nnAnalyses)
        };
    }, [activeAnalyses]);

    // Demo data if no real data
    const hasData = activeAnalyses.length > 0;
    const demoStats = {
        uber: { total: 12, good: 8, bad: 4, medium: 0, avgProfit: 6.20, avgDistance: 8.5, totalProfit: 74.40 },
        ninetyNine: { total: 18, good: 15, bad: 3, medium: 0, avgProfit: 7.85, avgDistance: 6.2, totalProfit: 141.30 }
    };

    const stats = hasData ? platformStats : demoStats;
    const leadingPlatform = stats.ninetyNine.avgProfit > stats.uber.avgProfit ? '99' : 'uber';

    // Calculate percentage difference
    const profitDiff = stats.uber.avgProfit > 0
        ? ((stats.ninetyNine.avgProfit - stats.uber.avgProfit) / stats.uber.avgProfit * 100).toFixed(0)
        : '0';

    // Chart data for overview
    const barChartData = [
        { label: 'Uber Boas', value: stats.uber.good, color: '#00E676' },
        { label: 'Uber Ruins', value: stats.uber.bad, color: '#FF5252' },
        { label: '99 Boas', value: stats.ninetyNine.good, color: '#00E676' },
        { label: '99 Ruins', value: stats.ninetyNine.bad, color: '#FF5252' },
    ];

    const lineChartData = useMemo(() => {
        if (!hasData) {
            return [
                { label: 'Seg', value: 45 },
                { label: 'Ter', value: 52 },
                { label: 'Qua', value: 38 },
                { label: 'Qui', value: 65 },
                { label: 'Sex', value: 72 },
                { label: 'Sáb', value: 88 },
                { label: 'Dom', value: 55 },
            ];
        }
        // Group by order for real data
        return activeAnalyses.slice(0, 7).map((a, i) => ({
            label: `#${i + 1}`,
            value: a.netProfit
        }));
    }, [activeAnalyses, hasData]);

    const totalTrips = stats.uber.total + stats.ninetyNine.total;
    const totalGood = stats.uber.good + stats.ninetyNine.good;
    const successRate = totalTrips > 0 ? Math.round((totalGood / totalTrips) * 100) : 0;

    return (
        <div className="bg-[#0B120D] text-white min-h-screen flex flex-col font-display overflow-hidden relative selection:bg-[#00E676] selection:text-black">
            {/* Background Effects */}
            <div className="fixed top-[-30%] left-[-20%] w-[80%] h-[60%] bg-[#00E676]/5 blur-[100px] pointer-events-none z-0" />
            <div className="fixed bottom-[-20%] right-[-20%] w-[70%] h-[50%] bg-[#FF8800]/5 blur-[100px] pointer-events-none z-0" />

            {/* Header */}
            <header className="shrink-0 relative z-10 px-5 pt-8 pb-4">
                <div className="flex items-center justify-between mb-6">
                    <button
                        onClick={() => navigate('/dashboard')}
                        className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center hover:bg-white/10 transition-all active:scale-95"
                    >
                        <span className="material-symbols-outlined text-white text-[20px]">arrow_back</span>
                    </button>
                    <div className="flex flex-col items-center">
                        <h1 className="text-sm font-black text-white/50 uppercase tracking-[0.2em]">Comparativo</h1>
                        <div className="flex items-center gap-1.5 mt-0.5">
                            <div className="w-1.5 h-1.5 rounded-full bg-[#00E676] animate-pulse" />
                            <span className="text-[10px] text-[#00E676] font-black uppercase tracking-widest">
                                {hasData ? `${activeAnalyses.length} Análises` : 'Modo Demo'}
                            </span>
                        </div>
                    </div>
                    <button className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center hover:bg-white/10 transition-all">
                        <span className="material-symbols-outlined text-white text-[20px]">tune</span>
                    </button>
                </div>

                {/* VS Battle Header */}
                <div className="relative py-6">
                    <div className="flex justify-between items-center gap-3">
                        <div className="flex-1 flex flex-col items-center">
                            <div className="w-14 h-14 bg-black rounded-2xl flex items-center justify-center shadow-lg border border-white/10 mb-3 relative overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent" />
                                <span className="text-white font-black text-xs relative z-10">UBER</span>
                            </div>
                            <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-gradient-to-r from-white/60 to-white rounded-full transition-all duration-1000"
                                    style={{ width: `${Math.min(100, (stats.uber.good / (stats.uber.total || 1)) * 100)}%` }}
                                />
                            </div>
                            <span className="text-[10px] font-bold text-white/40 mt-2">{stats.uber.good}/{stats.uber.total} boas</span>
                        </div>

                        <div className="relative z-20 shrink-0 -mt-4">
                            <div className="w-16 h-16 rounded-full bg-[#0B120D] p-1 shadow-2xl">
                                <div className="w-full h-full bg-gradient-to-br from-red-600 to-red-800 rounded-full flex items-center justify-center border-2 border-red-500/30 shadow-[0_0_30px_rgba(239,68,68,0.4)] animate-pulse">
                                    <span className="text-white font-black italic text-xl drop-shadow-lg">VS</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex-1 flex flex-col items-center">
                            <div className="w-14 h-14 bg-[#FF8800] rounded-2xl flex items-center justify-center shadow-lg shadow-orange-900/30 border border-orange-400/20 mb-3 relative overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent" />
                                <span className="text-white font-black text-lg relative z-10">99</span>
                            </div>
                            <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-gradient-to-r from-[#FF8800] to-yellow-400 rounded-full transition-all duration-1000"
                                    style={{ width: `${Math.min(100, (stats.ninetyNine.good / (stats.ninetyNine.total || 1)) * 100)}%` }}
                                />
                            </div>
                            <span className="text-[10px] font-bold text-white/40 mt-2">{stats.ninetyNine.good}/{stats.ninetyNine.total} boas</span>
                        </div>
                    </div>

                    {parseInt(profitDiff) !== 0 && (
                        <div className="absolute left-1/2 -translate-x-1/2 -bottom-2 bg-[#00E676] text-black px-3 py-1 rounded-full text-[10px] font-black shadow-lg shadow-[#00E676]/30">
                            {parseInt(profitDiff) > 0 ? '+' : ''}{profitDiff}% {leadingPlatform === '99' ? '99' : 'UBER'}
                        </div>
                    )}
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto px-5 pb-32 z-10 no-scrollbar">
                {/* Demo Mode Banner */}
                {!hasData && (
                    <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-2xl p-4 mb-6 flex items-center gap-3">
                        <span className="material-symbols-outlined text-yellow-500">info</span>
                        <div>
                            <p className="text-yellow-500 text-xs font-bold">Modo Demonstração</p>
                            <p className="text-yellow-500/60 text-[10px]">Analise corridas para ver dados reais</p>
                        </div>
                    </div>
                )}

                {/* OVERVIEW VIEW */}
                {viewType === 'overview' && (
                    <div className="animate-fade-in">
                        {/* Stats Summary Cards */}
                        <div className="grid grid-cols-3 gap-3 mb-8">
                            <div className="bg-[#161b18] rounded-2xl p-4 border border-white/5 text-center">
                                <span className="material-symbols-outlined text-[#00E676] text-[24px] mb-2">analytics</span>
                                <p className="text-2xl font-black text-white">{totalTrips}</p>
                                <p className="text-[9px] text-white/40 font-bold uppercase tracking-widest">Corridas</p>
                            </div>
                            <div className="bg-[#161b18] rounded-2xl p-4 border border-white/5 text-center">
                                <span className="material-symbols-outlined text-[#FFB300] text-[24px] mb-2">payments</span>
                                <p className="text-2xl font-black text-[#00E676]">
                                    {(stats.uber.totalProfit + stats.ninetyNine.totalProfit).toFixed(0)}
                                </p>
                                <p className="text-[9px] text-white/40 font-bold uppercase tracking-widest">Lucro Total</p>
                            </div>
                            <div className="bg-[#161b18] rounded-2xl p-4 border border-white/5 text-center">
                                <span className="material-symbols-outlined text-[#d946ef] text-[24px] mb-2">check_circle</span>
                                <p className="text-2xl font-black text-white">{successRate}%</p>
                                <p className="text-[9px] text-white/40 font-bold uppercase tracking-widest">Sucesso</p>
                            </div>
                        </div>

                        {/* Donut Chart Section */}
                        <div className="bg-[#161b18] rounded-[28px] p-6 border border-white/5 mb-8">
                            <h3 className="text-sm font-black text-white/50 uppercase tracking-wider mb-6 flex items-center gap-2">
                                <span className="material-symbols-outlined text-[16px]">pie_chart</span>
                                Taxa de Aprovação
                            </h3>
                            <div className="flex justify-center">
                                <DonutChart
                                    value={successRate}
                                    maxValue={100}
                                    size={180}
                                    strokeWidth={16}
                                    colors={['#00E676', '#00C853', '#00E676']}
                                    centerContent={
                                        <div className="flex flex-col items-center">
                                            <span className="text-4xl font-black text-white">{successRate}%</span>
                                            <span className="text-[10px] text-white/40 font-bold uppercase">Boas</span>
                                        </div>
                                    }
                                />
                            </div>
                            <div className="flex justify-center gap-6 mt-6">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full bg-[#00E676]" />
                                    <span className="text-xs text-white/60 font-bold">Boas ({totalGood})</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full bg-[#FF5252]" />
                                    <span className="text-xs text-white/60 font-bold">Ruins ({stats.uber.bad + stats.ninetyNine.bad})</span>
                                </div>
                            </div>
                        </div>

                        {/* Line Chart Section */}
                        <div className="bg-[#161b18] rounded-[28px] p-6 border border-white/5 mb-8">
                            <h3 className="text-sm font-black text-white/50 uppercase tracking-wider mb-6 flex items-center gap-2">
                                <span className="material-symbols-outlined text-[16px]">show_chart</span>
                                Evolução dos Lucros
                            </h3>
                            <LineChart
                                data={lineChartData}
                                height={100}
                                color="#00E676"
                                secondaryColor="#FF8800"
                            />
                        </div>

                        {/* Comparison Charts */}
                        <ComparisonSection
                            title="Ofertas Recebidas"
                            icon="analytics"
                            iconColor="#00E676"
                            uberData={{ good: stats.uber.good, bad: stats.uber.bad }}
                            nnData={{ good: stats.ninetyNine.good, bad: stats.ninetyNine.bad }}
                        />

                        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent my-6" />

                        {/* Detailed Stats Section */}
                        <div className="mb-8">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-sm font-black text-white/50 uppercase tracking-wider flex items-center gap-2">
                                    <span className="material-symbols-outlined text-[16px]">bar_chart</span>
                                    Estatísticas Detalhadas
                                </h2>
                            </div>

                            <div className="space-y-4">
                                <PlatformCard
                                    name="UBER"
                                    bgColor="#000000"
                                    accentColor="#FFFFFF"
                                    stats={stats.uber}
                                    isLeading={leadingPlatform === 'uber'}
                                />
                                <PlatformCard
                                    name="99"
                                    bgColor="#FF8800"
                                    accentColor="#FF8800"
                                    stats={stats.ninetyNine}
                                    isLeading={leadingPlatform === '99'}
                                />
                            </div>
                        </div>

                        {/* AI Insight Card */}
                        <div className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 rounded-[28px] p-5 relative overflow-hidden mb-6">
                            <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-500/10 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none" />

                            <div className="flex gap-4 relative z-10">
                                <div className="shrink-0">
                                    <div className="w-14 h-14 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg relative">
                                        <span className="material-symbols-outlined text-white text-[28px]">psychology</span>
                                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-[#0B120D]" />
                                    </div>
                                </div>

                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-2">
                                        <h3 className="text-xs font-black text-indigo-400 uppercase tracking-widest">Copiloto IA</h3>
                                        <span className="flex h-2 w-2 relative">
                                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75" />
                                            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500" />
                                        </span>
                                    </div>

                                    <p className="text-sm text-white/80 leading-relaxed">
                                        {leadingPlatform === '99'
                                            ? `🚀 A 99 está entregando ${Math.abs(parseInt(profitDiff))}% mais lucro! Foque nela durante horários de pico.`
                                            : `💰 O Uber está com melhor desempenho. Continue priorizando corridas de maior valor.`
                                        }
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* HISTORY VIEW */}
                {viewType === 'history' && (
                    <div className="animate-fade-in">
                        {/* History Header - Following reference image design */}
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h2 className="text-lg font-black text-white tracking-tight flex items-center gap-2">
                                    <span className="material-symbols-outlined text-[20px] text-[#00E676]">history</span>
                                    Histórico de Corridas
                                </h2>
                                <p className="text-[11px] text-white/40 font-bold mt-0.5">
                                    {activeAnalyses.length}/{activeAnalyses.length} registros
                                </p>
                            </div>
                            <div className="flex items-center gap-2">
                                {/* Filter Button */}
                                <button className="w-9 h-9 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center hover:bg-white/10 transition-all active:scale-95">
                                    <span className="material-symbols-outlined text-white/60 text-[18px]">tune</span>
                                </button>
                                {/* Reload Button */}
                                <button className="w-9 h-9 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center hover:bg-white/10 transition-all active:scale-95">
                                    <span className="material-symbols-outlined text-white/60 text-[18px]">refresh</span>
                                </button>
                            </div>
                        </div>


                        {/* Empty State */}
                        {activeAnalyses.length === 0 && (
                            <div className="flex flex-col items-center justify-center py-16 text-center">
                                <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-4">
                                    <span className="material-symbols-outlined text-white/20 text-[40px]">directions_car</span>
                                </div>
                                <h3 className="text-lg font-bold text-white/60 mb-2">Nenhuma corrida analisada</h3>
                                <p className="text-sm text-white/30 max-w-[280px]">
                                    As corridas que você analisar através do app aparecerão aqui.
                                </p>
                            </div>
                        )}

                        {/* Trip List */}
                        <div className="space-y-4">
                            {activeAnalyses.map((trip, index) => (
                                <TripHistoryItem
                                    key={trip.id || index}
                                    trip={trip}
                                    index={index}
                                />
                            ))}
                        </div>

                        {/* Summary Card at Bottom */}
                        {activeAnalyses.length > 0 && (
                            <div className="mt-8 bg-[#161b18] rounded-[28px] p-5 border border-white/5">
                                <h3 className="text-sm font-black text-white/50 uppercase tracking-wider mb-4">Resumo</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-black/30 rounded-xl p-3">
                                        <span className="text-[9px] text-white/40 font-bold uppercase block mb-1">Total Ganho</span>
                                        <span className="text-xl font-black text-[#00E676]">
                                            R$ {activeAnalyses.reduce((sum, t) => sum + t.fare, 0).toFixed(2).replace('.', ',')}
                                        </span>
                                    </div>
                                    <div className="bg-black/30 rounded-xl p-3">
                                        <span className="text-[9px] text-white/40 font-bold uppercase block mb-1">Lucro Líquido</span>
                                        <span className="text-xl font-black text-[#00E676]">
                                            R$ {activeAnalyses.reduce((sum, t) => sum + t.netProfit, 0).toFixed(2).replace('.', ',')}
                                        </span>
                                    </div>
                                    <div className="bg-black/30 rounded-xl p-3">
                                        <span className="text-[9px] text-white/40 font-bold uppercase block mb-1">Km Rodados</span>
                                        <span className="text-xl font-black text-white">
                                            {activeAnalyses.reduce((sum, t) => sum + t.totalDistance, 0).toFixed(1)} km
                                        </span>
                                    </div>
                                    <div className="bg-black/30 rounded-xl p-3">
                                        <span className="text-[9px] text-white/40 font-bold uppercase block mb-1">Tempo Total</span>
                                        <span className="text-xl font-black text-white">
                                            {activeAnalyses.reduce((sum, t) => sum + t.tripTime, 0)} min
                                        </span>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </main>

            {/* Bottom Navigation */}
            <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-[340px]">
                <div className="bg-[#161b18]/90 backdrop-blur-xl rounded-full p-1.5 flex shadow-2xl border border-white/10">
                    <button
                        onClick={() => setViewType('overview')}
                        className={`flex-1 py-3.5 rounded-full font-black text-[10px] transition-all flex items-center justify-center gap-2 ${viewType === 'overview'
                            ? 'bg-[#00E676] text-black shadow-[0_0_25px_rgba(0,230,118,0.4)]'
                            : 'text-white/40 hover:text-white/60'
                            }`}
                    >
                        <span className="material-symbols-outlined text-[16px]">visibility</span>
                        VISÃO GERAL
                    </button>
                    <button
                        onClick={() => setViewType('history')}
                        className={`flex-1 py-3.5 rounded-full font-black text-[10px] transition-all flex items-center justify-center gap-2 ${viewType === 'history'
                            ? 'bg-[#00E676] text-black shadow-[0_0_25px_rgba(0,230,118,0.4)]'
                            : 'text-white/40 hover:text-white/60'
                            }`}
                    >
                        <span className="material-symbols-outlined text-[16px]">history</span>
                        HISTÓRICO
                    </button>
                </div>
            </div>
        </div>
    );
};
