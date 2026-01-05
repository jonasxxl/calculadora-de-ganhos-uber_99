import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { KaduLogo } from '../components/icons';

import { motion } from 'framer-motion';

export const History = () => {
    const navigate = useNavigate();
    const { refuelHistory, setRefuelHistory } = useAppContext();

    const clearHistory = () => {
        if (window.confirm('Deseja realmente limpar todo o histórico?')) {
            setRefuelHistory([]);
        }
    };

    // Helper to parse currency string to number
    const parseCurrency = (val: string) => {
        if (!val) return 0;
        return parseFloat(val.replace(/\./g, '').replace(',', '.'));
    };

    // Group history by month
    const groupedHistory = (refuelHistory || []).reduce((groups: { [key: string]: any[] }, item) => {
        if (!item.date) return groups;
        // Assuming item.date is in format "DD/MM/YYYY, HH:mm:ss" or similar
        const dateParts = item.date.split(',')[0].split('/');
        if (dateParts.length < 3) return groups;

        const monthNames = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
        const monthIndex = parseInt(dateParts[1]) - 1;
        const month = monthNames[monthIndex] || "Desconhecido";
        const year = dateParts[2];
        const monthYear = `${month} ${year}`;

        if (!groups[monthYear]) {
            groups[monthYear] = [];
        }
        groups[monthYear].push(item);
        return groups;
    }, {});

    // Calculate total for current month
    const currentMonthName = new Intl.DateTimeFormat('pt-BR', { month: 'long' }).format(new Date());
    const capitalizedMonth = currentMonthName.charAt(0).toUpperCase() + currentMonthName.slice(1);
    const currentYear = new Date().getFullYear();
    const currentMonthKey = `${capitalizedMonth} ${currentYear}`;

    const totalCurrentMonth = (groupedHistory[currentMonthKey] || []).reduce((acc, curr) => {
        return acc + parseCurrency(curr.totalValue);
    }, 0);

    // Calculate Km/L for each item
    const sortedHistory = [...(refuelHistory || [])].sort((a, b) => parseInt(b.odometer) - parseInt(a.odometer));

    const getKmL = (item: any, index: number) => {
        const nextItem = sortedHistory[index + 1];
        if (!nextItem) return '--';
        const kmTraveled = parseInt(item.odometer) - parseInt(nextItem.odometer);
        const liters = parseCurrency(item.liters);
        if (liters === 0 || isNaN(kmTraveled)) return '--';
        return (kmTraveled / liters).toFixed(1).replace('.', ',');
    };

    return (
        <div className="bg-[#09090b] text-[#e4e4e7] font-sans antialiased min-h-screen pb-32 selection:bg-[#22c55e] selection:text-white">
            {/* Header */}
            <header className="sticky top-0 z-30 bg-[#09090b]/80 backdrop-blur-xl border-b border-[#27272a] transition-all duration-300">
                <div className="max-w-md mx-auto px-4 py-4">
                    <div className="flex items-center justify-between mb-6">
                        <button
                            onClick={() => navigate(-1)}
                            className="w-10 h-10 flex items-center justify-center rounded-full bg-[#18181b] border border-[#27272a] text-[#e4e4e7] hover:bg-[#27272a] transition active:scale-95"
                        >
                            <span className="material-icons-round">arrow_back</span>
                        </button>
                        <h1 className="text-lg font-bold tracking-wide">Histórico</h1>
                        <button
                            onClick={clearHistory}
                            className="w-10 h-10 flex items-center justify-center rounded-full bg-[#18181b] border border-[#27272a] text-[#e4e4e7] hover:bg-[#27272a] transition active:scale-95"
                        >
                            <span className="material-icons-round">delete_sweep</span>
                        </button>
                    </div>

                    {/* Summary Card */}
                    <div className="bg-gradient-to-br from-[#18181b] to-[#1c1c20] rounded-2xl p-5 border border-[#27272a] shadow-lg relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-[#22c55e]/10 blur-3xl rounded-full -mr-10 -mt-10 pointer-events-none"></div>
                        <div className="flex justify-between items-end relative z-10">
                            <div>
                                <p className="text-xs font-semibold text-[#a1a1aa] uppercase tracking-wider mb-1">Total em {capitalizedMonth}</p>
                                <h2 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
                                    R$ {totalCurrentMonth.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                                </h2>
                            </div>
                            <div className="flex flex-col items-end">
                                <div className="flex items-center gap-1 bg-[#22c55e]/10 border border-[#22c55e]/20 px-2 py-1 rounded-lg mb-1">
                                    <span className="material-icons-round text-[#22c55e] text-sm">trending_up</span>
                                    <span className="text-xs font-bold text-[#22c55e]">+12%</span>
                                </div>
                                <span className="text-[10px] text-[#a1a1aa]">vs. mês anterior</span>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            <main className="max-w-md mx-auto px-4 py-2 space-y-8">
                {Object.keys(groupedHistory).length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-32 opacity-20">
                        <div className="w-24 h-24 rounded-full bg-[#18181b] flex items-center justify-center mb-6 border border-[#27272a]">
                            <span className="material-icons-round text-5xl">history</span>
                        </div>
                        <p className="font-bold text-lg">Nenhum registro</p>
                        <p className="text-sm">Seus abastecimentos aparecerão aqui</p>
                    </div>
                ) : (
                    (Object.entries(groupedHistory) as [string, any[]][]).map(([monthYear, items]) => (
                        <section key={monthYear}>
                            <div className="flex items-center gap-3 mb-4 pl-1">
                                <div className="w-2 h-2 rounded-full bg-[#22c55e] shadow-[0_0_10px_rgba(34,197,94,0.5)]"></div>
                                <h3 className="text-sm font-bold text-[#a1a1aa] uppercase tracking-wider">{monthYear}</h3>
                                <div className="h-px bg-gradient-to-r from-[#27272a] to-transparent flex-1"></div>
                            </div>

                            <div className="space-y-4">
                                {items.map((item) => {
                                    const kmL = getKmL(item, sortedHistory.findIndex(s => s.id === item.id));
                                    return (
                                        <article key={item.id} className="group relative bg-[#18181b] rounded-2xl p-0 border border-[#27272a] shadow-md hover:border-[#22c55e]/30 transition-all duration-300 active:scale-[0.98]">
                                            <div className="absolute left-0 top-4 bottom-4 w-1 bg-gradient-to-b from-[#22c55e] to-[#10b981] rounded-r-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                            <div className="p-5">
                                                <div className="flex justify-between items-start mb-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-10 h-10 rounded-xl bg-[#22c55e]/10 flex items-center justify-center text-[#22c55e] border border-[#22c55e]/10">
                                                            <span className="material-symbols-outlined">local_gas_station</span>
                                                        </div>
                                                        <div>
                                                            <p className="text-sm font-bold text-white">{item.date.split(',')[0]}</p>
                                                            <div className="flex items-center gap-1 text-xs text-[#a1a1aa] mt-0.5">
                                                                <span className="material-icons-round text-[14px]">place</span>
                                                                <span className="truncate max-w-[150px]">{item.stationName}</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="text-right">
                                                        <p className="text-xl font-bold text-white tracking-tight">R$ {item.totalValue}</p>
                                                    </div>
                                                </div>

                                                <div className="grid grid-cols-4 gap-2 pt-4 border-t border-[#27272a]/50">
                                                    <div className="flex flex-col">
                                                        <span className="text-[10px] text-[#a1a1aa] uppercase tracking-wider font-medium mb-1">Litros</span>
                                                        <span className="text-sm font-semibold text-gray-300">{item.liters}</span>
                                                    </div>
                                                    <div className="flex flex-col">
                                                        <span className="text-[10px] text-[#a1a1aa] uppercase tracking-wider font-medium mb-1">R$/L</span>
                                                        <span className="text-sm font-semibold text-gray-300">{item.pricePerLiter}</span>
                                                    </div>
                                                    <div className="flex flex-col">
                                                        <span className="text-[10px] text-[#a1a1aa] uppercase tracking-wider font-medium mb-1">KM</span>
                                                        <span className="text-sm font-semibold text-gray-300">{parseInt(item.odometer || '0').toLocaleString('pt-BR')}</span>
                                                    </div>
                                                    <div className="flex flex-col relative">
                                                        <span className="text-[10px] text-[#a1a1aa] uppercase tracking-wider font-medium mb-1">Km/L</span>
                                                        <span className={`text-sm font-bold ${kmL !== '--' ? 'text-[#22c55e]' : 'text-[#a1a1aa]'}`}>{kmL}</span>
                                                        {kmL !== '--' && (
                                                            <div className="absolute -right-1 top-2 w-1.5 h-1.5 rounded-full bg-[#22c55e] animate-pulse"></div>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </article>
                                    );
                                })}
                            </div>
                        </section>
                    ))
                )}
            </main>

            {/* FAB */}
            <div className="fixed bottom-28 right-6 z-40">
                <motion.button
                    whileHover={{ scale: 1.1, shadow: '0 0 25px rgba(56, 247, 4, 0.4)' }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => navigate('/nearby-stations')}
                    className="w-16 h-16 rounded-full bg-black border border-[#38F704]/30 text-[#38F704] shadow-[0_0_20px_rgba(56,247,4,0.2)] flex items-center justify-center transition-all duration-300 group"
                >
                    <div className="w-10 h-10 group-hover:scale-110 transition-transform duration-300">
                        <KaduLogo />
                    </div>
                </motion.button>
            </div>
        </div>
    );
};
