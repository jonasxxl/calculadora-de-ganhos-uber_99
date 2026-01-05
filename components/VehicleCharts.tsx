import React, { useState } from 'react';
import { 
    ArrowLeftIcon, GasPumpSolidIcon, WalletSolidIcon, 
    TrendingUpSolidIcon, TrendingDownIcon, RouteIcon, 
    CostPerMileIcon, CalendarIcon, GaugeSolidIcon, 
    DollarSignIcon, FuelDropIcon
} from './icons';

interface VehicleChartsProps {
    onBack: () => void;
}

// Helper para Gráfico de Barras Simples
const BarChart = ({ data, colorClass, activeIndex, height = "h-32" }: { data: number[], colorClass: string, activeIndex?: number, height?: string }) => {
    const max = Math.max(...data);
    return (
        <div className={`flex items-end justify-between gap-2 ${height} w-full mt-4`}>
            {data.map((val, idx) => {
                const percentage = (val / max) * 100;
                return (
                    <div key={idx} className="flex-1 flex flex-col items-center group relative">
                        {/* Tooltip */}
                        <div className="absolute -top-8 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-800 text-white text-[10px] px-2 py-1 rounded mb-1 whitespace-nowrap z-10">
                            {val}
                        </div>
                        <div 
                            className={`w-full rounded-t-sm transition-all duration-500 relative ${
                                idx === activeIndex ? colorClass : 'bg-gray-200 dark:bg-gray-800'
                            }`}
                            style={{ height: `${percentage}%` }}
                        ></div>
                    </div>
                )
            })}
        </div>
    );
};

// Helper para Card de Métrica
const MetricCard = ({ icon, label, value, subtext, trend }: { icon: React.ReactNode, label: string, value: string, subtext?: string, trend?: 'up' | 'down' }) => (
    <div className="bg-brand-card p-4 rounded-2xl border border-brand-border shadow-sm flex flex-col justify-between h-full">
        <div className="flex justify-between items-start mb-2">
            <div className="p-2 bg-brand-bg rounded-xl text-brand-secondary-text">
                {icon}
            </div>
            {trend && (
                <div className={`flex items-center text-xs font-bold ${trend === 'up' ? 'text-red-500' : 'text-green-500'}`}>
                    {trend === 'up' ? <TrendingUpSolidIcon className="w-4 h-4" /> : <TrendingDownIcon className="w-4 h-4" />}
                </div>
            )}
        </div>
        <div>
            <p className="text-xs text-brand-secondary-text uppercase font-bold tracking-wider mb-1">{label}</p>
            <h3 className="text-xl font-bold text-brand-primary-text">{value}</h3>
            {subtext && <p className="text-[10px] text-gray-400 mt-1">{subtext}</p>}
        </div>
    </div>
);

export const VehicleCharts: React.FC<VehicleChartsProps> = ({ onBack }) => {
    const [period, setPeriod] = useState<'7d' | '30d' | 'ano'>('30d');

    // Mock Data
    const monthlyCosts = [450, 520, 480, 600, 550, 580]; // Last 6 months
    const consumptionData = [9.8, 9.5, 10.2, 10.0, 9.9, 10.5]; // Km/L
    const fuelPriceData = [5.49, 5.59, 5.55, 5.89, 5.79, 5.65]; // R$/L

    const months = ['Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul'];

    return (
        <div className="bg-brand-bg min-h-screen font-sans text-brand-primary-text animate-fade-in pb-10">
            {/* Header */}
            <header className="sticky top-0 z-30 bg-brand-bg/95 backdrop-blur-xl px-6 pt-6 pb-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <button onClick={onBack} className="p-3 bg-brand-card rounded-full shadow-sm hover:bg-brand-bg transition-colors text-brand-primary-text border border-brand-border group">
                            <ArrowLeftIcon className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                        </button>
                        <div>
                            <h1 className="text-2xl font-bold tracking-tight text-brand-primary-text">Análise do Veículo</h1>
                            <p className="text-xs text-brand-secondary-text">Ford Fusion • Julho 2025</p>
                        </div>
                    </div>
                </div>
                
                {/* Period Selector */}
                <div className="flex bg-brand-card p-1 rounded-xl mt-4 border border-brand-border">
                    {['7 Dias', '30 Dias', 'Este Ano'].map((label, idx) => {
                        const key = ['7d', '30d', 'ano'][idx] as any;
                        const isActive = period === key;
                        return (
                            <button
                                key={key}
                                onClick={() => setPeriod(key)}
                                className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                                    isActive 
                                    ? 'bg-brand-primary-text text-brand-bg shadow-md' 
                                    : 'text-brand-secondary-text hover:text-brand-primary-text'
                                }`}
                            >
                                {label}
                            </button>
                        )
                    })}
                </div>
            </header>

            <main className="px-6 py-6 space-y-6">
                
                {/* 1. Main Stats Grid */}
                <div className="grid grid-cols-2 gap-4">
                    <MetricCard 
                        icon={<RouteIcon className="w-5 h-5" />}
                        label="Odômetro Total"
                        value="63.971 km"
                        subtext="Atualizado hoje"
                    />
                    <MetricCard 
                        icon={<CostPerMileIcon className="w-5 h-5" />}
                        label="Custo por KM"
                        value="R$ 0,58"
                        subtext="-0.02 vs mês anterior"
                        trend="down"
                    />
                </div>

                {/* 2. Monthly Costs Chart */}
                <div className="bg-brand-card p-6 rounded-[32px] border border-brand-border shadow-sm">
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <h3 className="text-lg font-bold text-brand-primary-text flex items-center gap-2">
                                <WalletSolidIcon className="w-5 h-5 text-brand-accent" />
                                Custos Mensais
                            </h3>
                            <p className="text-xs text-brand-secondary-text">Total em abastecimentos</p>
                        </div>
                        <div className="text-right">
                            <p className="text-2xl font-bold text-brand-primary-text">R$ 580</p>
                            <p className="text-xs text-brand-secondary-text">Julho</p>
                        </div>
                    </div>
                    
                    <BarChart 
                        data={monthlyCosts} 
                        colorClass="bg-brand-accent" 
                        activeIndex={5} 
                    />
                    <div className="flex justify-between mt-3 text-xs font-bold text-brand-secondary-text uppercase">
                        {months.map(m => <span key={m}>{m}</span>)}
                    </div>
                </div>

                {/* 3. Fuel Consumption & Price Row */}
                <div className="space-y-6">
                    {/* Consumption */}
                    <div className="bg-brand-card p-6 rounded-[32px] border border-brand-border shadow-sm">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-bold text-brand-primary-text flex items-center gap-2">
                                <GaugeSolidIcon className="w-5 h-5 text-blue-500" />
                                Consumo (Km/L)
                            </h3>
                            <span className="text-lg font-bold text-blue-500">10.5 km/l</span>
                        </div>
                        <BarChart 
                            data={consumptionData} 
                            colorClass="bg-blue-500" 
                            activeIndex={5} 
                            height="h-24"
                        />
                        <div className="flex justify-between mt-2 text-[10px] font-bold text-brand-secondary-text uppercase">
                            {months.map(m => <span key={m}>{m}</span>)}
                        </div>
                    </div>

                    {/* Fuel Price History */}
                    <div className="bg-brand-card p-6 rounded-[32px] border border-brand-border shadow-sm">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-bold text-brand-primary-text flex items-center gap-2">
                                <DollarSignIcon className="w-5 h-5 text-green-500" />
                                Preço Combustível
                            </h3>
                            <span className="text-lg font-bold text-green-500">R$ 5,65</span>
                        </div>
                         <BarChart 
                            data={fuelPriceData} 
                            colorClass="bg-green-500" 
                            activeIndex={5} 
                            height="h-24"
                        />
                         <div className="flex justify-between mt-2 text-[10px] font-bold text-brand-secondary-text uppercase">
                            {months.map(m => <span key={m}>{m}</span>)}
                        </div>
                    </div>
                </div>

                {/* 4. Secondary Metrics Grid */}
                <div className="grid grid-cols-2 gap-4">
                     <MetricCard 
                        icon={<FuelDropIcon className="w-5 h-5" />}
                        label="Distância Mensal"
                        value="1.240 km"
                        subtext="Média diária: 41km"
                    />
                    <MetricCard 
                        icon={<GasPumpSolidIcon className="w-5 h-5" />}
                        label="Custo Abastecimento"
                        value="R$ 208,10"
                        subtext="Último registro"
                    />
                </div>

            </main>
        </div>
    );
};