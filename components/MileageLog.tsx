
import React, { useState, useMemo } from 'react';
import type { MileageLogEntry } from '../types';
import { NewRefuelPopup } from './NewRefuelPopup';
import {
    MenuIcon, ChevronDownIcon,
    FuelDropIcon, TrendingUpSolidIcon, TrendingDownSolidIcon,
    WalletSolidIcon, GaugeSolidIcon, RouteIcon,
    GasPumpSolidIcon, DocumentIcon, DollarSignIcon
} from './icons';

interface MileageLogProps {
  onBack: () => void;
  mileageLogData: MileageLogEntry[];
  onSave: (data: any) => void;
  vehicle: { name: string; odometer: number; image: string };
}

type TabType = 'abastecimentos' | 'despesas' | 'distancia';

const StatCard = ({ 
    title, 
    value, 
    subValue, 
    subLabel, 
    icon, 
    trend, 
    trendValue, 
    trendLabel
}: { 
    title: string, 
    value: string | number, 
    subValue?: string, 
    subLabel?: string, 
    icon?: React.ReactNode, 
    trend?: 'up' | 'down',
    trendValue?: string,
    trendLabel?: string
}) => (
    <div className="bg-[#111111] p-5 rounded-[24px] border border-white/5 flex flex-col justify-between h-full relative overflow-hidden group hover:border-[#FFB020]/30 transition-colors">
        <div className="flex justify-between items-start mb-3 relative z-10">
            <div className="bg-[#1A1A1A] p-2 rounded-xl text-[#FFB020]">
                {icon}
            </div>
            {trendValue && (
                 <div className={`flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-full ${trend === 'up' ? 'bg-red-500/10 text-red-500' : 'bg-green-500/10 text-green-500'}`}>
                     {trend === 'up' ? <TrendingUpSolidIcon className="w-3 h-3" /> : <TrendingDownSolidIcon className="w-3 h-3" />}
                     <span>{trendValue}</span>
                 </div>
             )}
        </div>
        
        <div className="relative z-10">
            <p className="text-gray-500 text-[10px] font-bold uppercase tracking-wider mb-1">{title}</p>
            <h3 className="text-2xl font-bold tracking-tight text-white">{value}</h3>
            
            {(subValue) && (
                 <div className="flex items-center gap-2 text-xs mt-2 pt-2 border-t border-white/5">
                     <span className="text-gray-300 font-mono font-medium">{subValue}</span>
                     {subLabel && <span className="text-gray-600">{subLabel}</span>}
                 </div>
            )}
        </div>
    </div>
);

// Minimalist Header Metric instead of Cartoon
const HeroMetric = ({ label, value, unit, icon }: { label: string, value: string, unit?: string, icon: React.ReactNode }) => (
    <div className="bg-gradient-to-br from-[#111111] to-[#0A0A0A] rounded-[32px] p-8 mb-6 relative overflow-hidden border border-white/5 shadow-2xl">
        {/* Glow Effect */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#FFB020]/10 rounded-full blur-[60px] pointer-events-none"></div>
        
        <div className="relative z-10 flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-[#1A1A1A] border border-white/5 flex items-center justify-center mb-4 shadow-lg text-[#FFB020]">
                {React.cloneElement(icon as React.ReactElement, { className: "w-8 h-8" })}
            </div>
            <p className="text-gray-500 text-xs font-bold uppercase tracking-[0.2em] mb-2">{label}</p>
            <h2 className="text-5xl font-black text-white tracking-tighter">
                {value}<span className="text-lg text-gray-500 font-medium ml-1">{unit}</span>
            </h2>
        </div>
    </div>
);

export const MileageLog: React.FC<MileageLogProps> = ({ onBack, mileageLogData, onSave, vehicle }) => {
    const [activeTab, setActiveTab] = useState<TabType>('abastecimentos');
    const [isPopupOpen, setIsPopupOpen] = useState(false);

    // Calculate Stats
    const stats = useMemo(() => {
        const totalEntries = mileageLogData.length;
        const totalCost = mileageLogData.reduce((acc, curr) => acc + curr.cost, 0);
        const totalLiters = mileageLogData.reduce((acc, curr) => acc + curr.fuel.amount, 0);
        
        // Mileage
        const sortedLogs = [...mileageLogData].sort((a, b) => b.mileage - a.mileage);
        const maxOdometer = sortedLogs.length > 0 ? sortedLogs[0].mileage : 0;
        const totalDistance = sortedLogs.reduce((acc, curr) => acc + curr.distanceSinceLast, 0); // Sum of diffs
        const trackedDistance = totalDistance; 

        // Consumption
        const validEfficiencies = mileageLogData.filter(l => l.efficiency);
        const avgKmpl = validEfficiencies.reduce((acc, curr) => acc + (curr.efficiency?.kmpl || 0), 0) / (validEfficiencies.length || 1);
        const bestKmpl = Math.max(...validEfficiencies.map(e => e.efficiency?.kmpl || 0));
        const worstKmpl = Math.min(...validEfficiencies.map(e => e.efficiency?.kmpl || 999));

        // Fuel Price
        const prices = mileageLogData.map(l => l.fuel.pricePerLiter);
        const maxPrice = Math.max(...prices, 0);
        const minPrice = Math.min(...prices, 999);

        // Fill-ups
        const maxFill = Math.max(...mileageLogData.map(l => l.fuel.amount), 0);
        const minFill = Math.min(...mileageLogData.map(l => l.fuel.amount), 999);

        return {
            totalEntries,
            totalCost,
            totalLiters,
            maxOdometer,
            trackedDistance,
            avgKmpl,
            bestKmpl: bestKmpl === -Infinity ? 0 : bestKmpl,
            worstKmpl: worstKmpl === Infinity ? 0 : worstKmpl,
            maxPrice,
            minPrice: minPrice === 999 ? 0 : minPrice,
            maxFill,
            minFill: minFill === 999 ? 0 : minFill,
            avgDistancePerMonth: trackedDistance / 12, 
            avgDistancePerDay: trackedDistance / 365, 
            avgCostPerMonth: totalCost / 12,
            avgCostPerDay: totalCost / 365,
            avgCostPerKm: totalDistance > 0 ? totalCost / totalDistance : 0
        };
    }, [mileageLogData]);

    const handleSaveFromLog = (data: any) => {
        onSave(data);
        setIsPopupOpen(false);
    }

    return (
        <div className="bg-brand-bg min-h-screen font-sans text-brand-primary-text animate-fade-in flex flex-col">
            
            {/* Minimalist Header */}
            <header className="sticky top-0 z-30 bg-brand-bg/95 backdrop-blur-xl px-6 pt-6 pb-2 border-b border-white/5">
                <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-3">
                        <button onClick={onBack} className="p-3 bg-[#111] rounded-full shadow-sm hover:bg-[#1A1A1A] transition-colors border border-white/5 group">
                            <ChevronDownIcon className="w-5 h-5 text-gray-400 group-hover:text-white rotate-90" />
                        </button>
                        <div>
                            <h1 className="text-xl font-bold tracking-tight text-white">{vehicle.name}</h1>
                            <p className="text-xs text-gray-500 font-medium">Estatísticas Completas</p>
                        </div>
                    </div>
                    {/* Action Icon */}
                    <button className="p-3 bg-[#111] rounded-full shadow-sm border border-white/5 text-[#FFB020]">
                        <DocumentIcon className="w-5 h-5" />
                    </button>
                </div>

                {/* Modern Pill Tabs */}
                <div className="flex bg-[#111] p-1.5 rounded-2xl mb-2 border border-white/5">
                    <button 
                        onClick={() => setActiveTab('abastecimentos')}
                        className={`flex-1 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${activeTab === 'abastecimentos' ? 'bg-[#FFB020] text-black shadow-lg' : 'text-gray-500 hover:text-white'}`}
                    >
                        Gasolina
                    </button>
                    <button 
                        onClick={() => setActiveTab('despesas')}
                        className={`flex-1 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${activeTab === 'despesas' ? 'bg-[#FFB020] text-black shadow-lg' : 'text-gray-500 hover:text-white'}`}
                    >
                        Custos
                    </button>
                    <button 
                        onClick={() => setActiveTab('distancia')}
                        className={`flex-1 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${activeTab === 'distancia' ? 'bg-[#FFB020] text-black shadow-lg' : 'text-gray-500 hover:text-white'}`}
                    >
                        KM
                    </button>
                </div>
            </header>
            
            <main className="flex-1 px-6 py-6 pb-24 overflow-y-auto">
                
                {/* ABASTECIMENTOS VIEW */}
                {activeTab === 'abastecimentos' && (
                    <div className="animate-slide-up">
                        <HeroMetric 
                            label="Consumo Médio" 
                            value={stats.avgKmpl.toFixed(2)} 
                            unit="km/l"
                            icon={<GaugeSolidIcon />}
                        />
                        
                        <div className="grid grid-cols-2 gap-4 mb-4">
                            <StatCard 
                                title="Abastecimentos"
                                value={stats.totalEntries}
                                subValue="Este ano"
                                icon={<GasPumpSolidIcon className="w-5 h-5" />}
                            />
                            <StatCard 
                                title="Volume Total"
                                value={`${stats.totalLiters.toFixed(0)} L`}
                                subValue="Gasolina"
                                icon={<FuelDropIcon className="w-5 h-5" />}
                            />
                        </div>

                        <div className="bg-[#111] p-6 rounded-[32px] border border-white/5 space-y-6">
                             <div>
                                 <div className="flex justify-between items-end mb-2">
                                     <span className="text-xs font-bold text-gray-500 uppercase">Melhor Consumo</span>
                                     <span className="text-xl font-bold text-green-500">{stats.bestKmpl.toFixed(2)} km/l</span>
                                 </div>
                                 <div className="w-full bg-[#1A1A1A] h-2 rounded-full overflow-hidden">
                                     <div className="bg-green-500 h-full rounded-full" style={{ width: '80%' }}></div>
                                 </div>
                             </div>
                             <div>
                                 <div className="flex justify-between items-end mb-2">
                                     <span className="text-xs font-bold text-gray-500 uppercase">Pior Consumo</span>
                                     <span className="text-xl font-bold text-red-500">{stats.worstKmpl.toFixed(2)} km/l</span>
                                 </div>
                                 <div className="w-full bg-[#1A1A1A] h-2 rounded-full overflow-hidden">
                                     <div className="bg-red-500 h-full rounded-full" style={{ width: '40%' }}></div>
                                 </div>
                             </div>
                        </div>
                    </div>
                )}

                {/* DESPESAS VIEW */}
                {activeTab === 'despesas' && (
                    <div className="animate-slide-up">
                        <HeroMetric 
                            label="Custo por KM" 
                            value={stats.avgCostPerKm.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })} 
                            icon={<DollarSignIcon />}
                        />

                        <div className="grid grid-cols-2 gap-4 mb-4">
                            <StatCard 
                                title="Total Gasto"
                                value={stats.totalCost.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })}
                                icon={<WalletSolidIcon className="w-5 h-5" />}
                                trend="up" trendValue="+12%"
                            />
                            <StatCard 
                                title="Média Mensal"
                                value={stats.avgCostPerMonth.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })}
                                icon={<DocumentIcon className="w-5 h-5" />}
                            />
                        </div>

                         <div className="bg-[#111] p-6 rounded-[32px] border border-white/5">
                             <div className="flex items-center justify-between mb-6">
                                 <h3 className="text-sm font-bold text-white">Variação de Preço</h3>
                                 <span className="text-[10px] bg-[#1A1A1A] px-2 py-1 rounded text-gray-400">Últimos 30 dias</span>
                             </div>
                             
                             <div className="flex justify-between items-center relative py-4">
                                 <div className="text-center">
                                     <p className="text-[10px] text-gray-500 font-bold uppercase mb-1">Mínimo</p>
                                     <p className="text-xl font-bold text-green-500">{stats.minPrice.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>
                                 </div>
                                 <div className="h-8 w-px bg-white/10"></div>
                                 <div className="text-center">
                                     <p className="text-[10px] text-gray-500 font-bold uppercase mb-1">Máximo</p>
                                     <p className="text-xl font-bold text-red-500">{stats.maxPrice.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>
                                 </div>
                             </div>
                        </div>
                    </div>
                )}

                {/* DISTANCIA VIEW */}
                {activeTab === 'distancia' && (
                    <div className="animate-slide-up">
                         <HeroMetric 
                            label="Total Percorrido" 
                            value={stats.trackedDistance.toLocaleString('pt-BR')} 
                            unit="km"
                            icon={<RouteIcon />}
                        />

                        <div className="bg-[#111] p-6 rounded-[32px] border border-white/5 mb-4 relative overflow-hidden">
                             <div className="relative z-10 flex justify-between items-center">
                                 <div>
                                     <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-1">Odômetro Atual</p>
                                     <h3 className="text-3xl font-bold text-white">{stats.maxOdometer.toLocaleString('pt-BR')} km</h3>
                                 </div>
                                 <div className="bg-[#1A1A1A] p-3 rounded-full text-[#FFB020]">
                                     <RouteIcon className="w-6 h-6" />
                                 </div>
                             </div>
                        </div>

                         <div className="grid grid-cols-2 gap-4">
                            <StatCard 
                                title="Média Diária"
                                value={`${stats.avgDistancePerDay.toFixed(1)} km`}
                                icon={<GaugeSolidIcon className="w-5 h-5" />}
                            />
                             <StatCard 
                                title="Média Mensal"
                                value={`${stats.avgDistancePerMonth.toFixed(0)} km`}
                                icon={<DocumentIcon className="w-5 h-5" />}
                            />
                        </div>
                    </div>
                )}
            </main>

            <NewRefuelPopup 
                isOpen={isPopupOpen}
                onClose={() => setIsPopupOpen(false)}
                onSave={handleSaveFromLog}
            />
        </div>
    );
};
