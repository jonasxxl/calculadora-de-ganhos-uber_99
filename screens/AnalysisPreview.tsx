import React, { useEffect, useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { generateReportFromData, generateSampleReport } from '../utils/pdfGenerator';
import { PDFConfirmationPopup } from '../components/PDFConfirmationPopup';
import { generateAIStrategicReport } from '../services/geminiService';

export const AnalysisPreview = () => {
    const navigate = useNavigate();
    const { userName, userPhoto, carModel, tripHistory, refuelHistory, expenses } = useAppContext();

    const [aiReport, setAiReport] = useState<string>('');
    const [isLoadingReport, setIsLoadingReport] = useState(false);

    useEffect(() => {
        const fetchReport = async () => {
            if (tripHistory.length === 0) return;
            setIsLoadingReport(true);
            try {
                const report = await generateAIStrategicReport(userName, tripHistory, refuelHistory);
                setAiReport(report);
            } catch (error) {
                console.error("AI Report Error:", error);
            } finally {
                setIsLoadingReport(false);
            }
        };
        fetchReport();
    }, [tripHistory, refuelHistory, userName]);

    const stats = useMemo(() => {
        const grossEarnings = tripHistory.reduce((acc, trip) => acc + (trip.fare || 0), 0);

        // Sum of all refuel costs
        const fuelCosts = (refuelHistory || []).reduce((acc, fuel) => acc + (fuel.cost || 0), 0);

        // Sum of other expenses (if any)
        const otherExpensesTotal = (expenses || []).reduce((acc, exp) => acc + (exp.amount || 0), 0);

        const totalOperationalCost = fuelCosts + otherExpensesTotal;
        const netProfit = grossEarnings - totalOperationalCost;

        const totalKm = tripHistory.reduce((acc, trip) => acc + (trip.totalDistance || 0), 0);
        const rentabilityPerKm = totalKm > 0 ? grossEarnings / totalKm : 0;

        // Breakdown by platform
        const platformBreakdown = tripHistory.reduce((acc, trip) => {
            const p = trip.platform || 'Desconhecido';
            if (!acc[p]) acc[p] = { value: 0, count: 0 };
            acc[p].value += (trip.fare || 0);
            acc[p].count += 1;
            return acc;
        }, {} as Record<string, { value: number, count: number }>);

        // Period calculation
        let startDate = 'N/A';
        let endDate = 'N/A';
        if (tripHistory.length > 0) {
            const dates = tripHistory.map(t => new Date(t.timestamp).getTime());
            startDate = new Date(Math.min(...dates)).toLocaleDateString('pt-BR');
            endDate = new Date(Math.max(...dates)).toLocaleDateString('pt-BR');
        } else {
            const now = new Date();
            startDate = new Date(now.getFullYear(), now.getMonth(), 1).toLocaleDateString('pt-BR');
            endDate = now.toLocaleDateString('pt-BR');
        }

        return {
            grossEarnings,
            totalOperationalCost,
            netProfit,
            totalKm,
            rentabilityPerKm,
            platformBreakdown,
            fuelCosts,
            otherExpensesTotal,
            startDate,
            endDate
        };
    }, [tripHistory, refuelHistory, expenses]);

    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const [showPopup, setShowPopup] = useState(false);
    const [isGenerating, setIsGenerating] = useState(false);

    const handleGeneratePDF = () => {
        setShowPopup(true);
        setIsGenerating(true);

        // Simulate PDF generation delay
        setTimeout(() => {
            setIsGenerating(false);
        }, 3000);
    };

    const handleConfirmShare = () => {
        const now = new Date();
        const monthName = now.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });

        if (tripHistory && tripHistory.length > 0) {
            generateReportFromData(userName, carModel, tripHistory, refuelHistory || [], monthName, aiReport);
        } else {
            generateSampleReport(userName, carModel);
        }
    };

    const handleConfirmView = () => {
        navigate('/pdf-viewer');
    };

    return (
        <div className="min-h-screen bg-[#09090b] font-display antialiased overflow-x-hidden text-white pb-24 relative selection:bg-[#c0fd3f] selection:text-black">
            {/* Background Blobs */}
            <div className="fixed top-[-20%] left-[-20%] w-[80%] h-[60%] bg-[#c0fd3f]/5 blur-[120px] pointer-events-none z-0"></div>
            <div className="fixed top-[20%] right-[-20%] w-[70%] h-[60%] bg-[#8A2BE2]/5 blur-[120px] pointer-events-none z-0"></div>

            {/* Header */}
            <div className="sticky top-0 z-50 flex items-center bg-[#09090b]/80 backdrop-blur-md p-4 pb-3 justify-between border-b border-white/5">
                <button
                    onClick={() => navigate(-1)}
                    className="text-white flex size-12 shrink-0 items-center justify-center rounded-full hover:bg-white/5 cursor-pointer transition-colors"
                >
                    <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>arrow_back</span>
                </button>
                <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">Pré-visualização do Relatório</h2>
                <div className="flex size-12 items-center justify-center rounded-full hover:bg-white/5 cursor-pointer transition-colors">
                    <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>settings</span>
                </div>
            </div>

            <div className="flex flex-col gap-6 p-4 max-w-md mx-auto w-full">
                {/* User Card */}
                <div className="flex flex-col gap-4 rounded-2xl bg-[#1A2E22] p-5 shadow-lg border border-white/5">
                    <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-4">
                            <div
                                className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-16 w-16 border-2 border-[#13ec5b]"
                                style={{ backgroundImage: `url("${userPhoto || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1780&auto=format&fit=crop'}")` }}
                            >
                            </div>
                            <div className="flex flex-col">
                                <p className="text-white text-xl font-bold leading-tight">{userName || 'Motorista'}</p>
                                <p className="text-[#92c9a4] text-xs font-medium uppercase tracking-wider mt-1">{carModel || 'Partner Driver'}</p>
                                <div className="flex items-center gap-2 mt-2">
                                    <span className="bg-white/10 px-2 py-0.5 rounded text-[10px] text-white font-mono">ABC-1234</span>
                                    <span className="text-white/40 text-[10px]">•</span>
                                    <span className="text-white/60 text-[10px]">CPF: ***.456.789-**</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col items-center gap-1">
                            <div className="bg-white p-1 rounded-lg">
                                <div
                                    className="bg-center bg-no-repeat bg-contain h-12 w-12"
                                    style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCIT-de-fpIvJiEZr1ZoHKP753JexiD5ZGldAiEau95sqRS6xHg5rrQbKOYWhbVUjf0DYsP-51cXegR4JruVavLK7d8Bh4qMpIEsYsa331gvuvfmP4iZCqkHJR3SNbTHQRIb_I2tQkpnZjzOje_wJMOzohrBI4V0cU-iqNhzJjsFPnuHE7pgG7wYMxqh98WKQgiwKv1hMHP9NUNV63eOWjYArj7guQ_RqV7sUhI3Oe8I2vjEodTovaVDbrSuqUI7vybvZOiVoSM8CA")' }}
                                >
                                </div>
                            </div>
                            <span className="text-[8px] text-[#92c9a4] font-bold uppercase tracking-widest">Verificado</span>
                        </div>
                    </div>
                    <div className="h-px w-full bg-white/10"></div>
                    <div className="flex justify-between items-center">
                        <div className="flex flex-col">
                            <span className="text-xs text-[#92c9a4]">Período</span>
                            <span className="text-sm text-white font-semibold">{stats.startDate} - {stats.endDate}</span>
                        </div>
                        <div className="flex items-center gap-1 text-[#13ec5b] bg-[#13ec5b]/10 px-2 py-1 rounded-full">
                            <span className="material-symbols-outlined text-[16px]">check_circle</span>
                            <span className="text-xs font-bold">Relatório Consolidado</span>
                        </div>
                    </div>
                </div>

                {/* Painel Indicadores */}
                <div className="flex flex-col gap-3">
                    <h3 className="text-white text-lg font-bold px-1">Painel de Indicadores</h3>
                    <div className="grid grid-cols-2 gap-3">
                        <div className="flex flex-col gap-1 rounded-xl p-4 bg-[#1c1c1e] border border-white/5 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
                                <span className="material-symbols-outlined text-4xl text-white">payments</span>
                            </div>
                            <p className="text-[#92c9a4] text-xs font-medium uppercase tracking-wide">Faturamento Bruto</p>
                            <p className="text-white text-xl font-bold tracking-tight">{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(stats.grossEarnings)}</p>
                            <div className="flex gap-2 mt-1 opacity-60">
                                <span className="text-[10px] text-white">Uber: {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(stats.platformBreakdown['Uber']?.value || 0)}</span>
                                <span className="text-[10px] text-white">|</span>
                                <span className="text-[10px] text-white">99: {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(stats.platformBreakdown['99']?.value || 0)}</span>
                            </div>
                        </div>
                        <div className="flex flex-col gap-1 rounded-xl p-4 bg-[#1c1c1e] border border-white/5 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
                                <span className="material-symbols-outlined text-4xl text-[#ef4444]">trending_down</span>
                            </div>
                            <p className="text-[#ef4444]/80 text-xs font-medium uppercase tracking-wide">Custo Operacional</p>
                            <p className="text-white text-xl font-bold tracking-tight">- {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(stats.totalOperationalCost)}</p>
                        </div>
                        <div className="col-span-2 flex flex-row items-center justify-between gap-4 rounded-xl p-5 bg-gradient-to-r from-green-900/80 to-[#1A2E22] border border-[#13ec5b]/30 shadow-[0_0_15px_rgba(19,236,91,0.1)]">
                            <div className="flex flex-col gap-1">
                                <p className="text-[#13ec5b] text-xs font-bold uppercase tracking-widest flex items-center gap-1">
                                    Lucro Líquido Real
                                    <span className="material-symbols-outlined text-[14px]">info</span>
                                </p>
                                <p className="text-white text-3xl font-extrabold tracking-tight">{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(stats.netProfit)}</p>
                            </div>
                            <div className="flex items-center justify-center size-12 rounded-full bg-[#13ec5b]/20 text-[#13ec5b]">
                                <span className="material-symbols-outlined text-2xl">account_balance_wallet</span>
                            </div>
                        </div>
                        <div className="col-span-2 flex items-center justify-between rounded-xl p-4 bg-[#1c1c1e] border border-white/5">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-white/5 rounded-lg text-[#92c9a4]">
                                    <span className="material-symbols-outlined">speed</span>
                                </div>
                                <div className="flex flex-col">
                                    <p className="text-[#92c9a4] text-xs font-medium">Rentabilidade por KM</p>
                                    <p className="text-white text-lg font-bold">{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(stats.rentabilityPerKm)} <span className="text-xs font-normal text-white/50">/ km</span></p>
                                </div>
                            </div>
                            <div className="flex items-center gap-1 text-[#13ec5b] text-sm font-medium">
                                <span className="material-symbols-outlined text-sm">arrow_upward</span>
                                <span>12%</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col gap-3">
                    <h3 className="text-white text-lg font-bold px-1 mt-2">Detalhamento de Receitas</h3>
                    <div className="bg-[#1A2E22] rounded-2xl p-1 overflow-hidden">
                        {Object.entries(stats.platformBreakdown).map(([platform, data], idx) => (
                            <div key={platform} className={`flex items-center justify-between p-4 border-b border-white/5 hover:bg-white/5 transition-colors ${idx === 0 ? 'rounded-t-xl' : ''}`}>
                                <div className="flex items-center gap-3">
                                    <div className={`size-10 rounded-lg flex items-center justify-center font-bold text-[10px] border border-white/10 ${platform.toLowerCase() === 'uber' ? 'bg-black text-white' :
                                        platform.toLowerCase() === '99' ? 'bg-yellow-400 text-black' :
                                            'bg-blue-600 text-white'
                                        }`}>
                                        {platform.toUpperCase()}
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-white font-semibold text-sm">{platform} Driver</span>
                                        <span className="text-[#92c9a4] text-xs">{(data as any).count} corridas</span>
                                    </div>
                                </div>
                                <span className="text-white font-bold">{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format((data as any).value)}</span>
                            </div>
                        ))}
                        {Object.keys(stats.platformBreakdown).length === 0 && (
                            <div className="p-8 text-center text-white/40 text-sm">Nenhum dado de corrida registrado.</div>
                        )}
                    </div>
                </div>

                {/* Detalhamento Despesas */}
                <div className="flex flex-col gap-3">
                    <h3 className="text-white text-lg font-bold px-1 mt-2 flex justify-between items-center">
                        Detalhamento de Despesas
                        <span className="text-xs font-normal text-[#ef4444] bg-[#ef4444]/10 px-2 py-1 rounded">Alta prioridade</span>
                    </h3>
                    <div className="bg-[#1A2E22] rounded-2xl p-4 flex flex-col gap-4">
                        <div className="flex flex-col gap-2">
                            <div className="flex justify-between items-center text-sm">
                                <div className="flex items-center gap-2 text-white/90">
                                    <span className="material-symbols-outlined text-[#ef4444] text-[18px]">local_gas_station</span>
                                    Combustível
                                </div>
                                <span className="font-bold text-white">{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(stats.fuelCosts)}</span>
                            </div>
                            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-[#ef4444] rounded-full transition-all duration-1000"
                                    style={{ width: stats.totalOperationalCost > 0 ? `${(stats.fuelCosts / stats.totalOperationalCost) * 100}%` : '0%' }}
                                ></div>
                            </div>
                        </div>
                        <div className="pt-2 border-t border-white/5 flex flex-col gap-3">
                            <div className="flex justify-between items-center text-xs text-[#92c9a4]">
                                <span>Manutenção e Outros</span>
                                <span>{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(stats.otherExpensesTotal)}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Insights IA */}
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#102216] to-[#064e26] border border-[#13ec5b]/20 p-5 shadow-2xl">
                    <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#13ec5b]/20 blur-3xl rounded-full pointer-events-none"></div>
                    <div className="flex items-center gap-2 mb-4">
                        <span className="material-symbols-outlined text-[#13ec5b] animate-pulse">auto_awesome</span>
                        <h3 className="text-white font-bold text-base">Insights da IA</h3>
                    </div>
                    <div className="grid grid-cols-2 gap-4 relative z-10">
                        <div className="flex flex-col gap-1 p-3 bg-white/5 rounded-xl backdrop-blur-sm border border-white/5">
                            <span className="text-[#92c9a4] text-[10px] uppercase font-bold">KM Rodado</span>
                            <span className="text-white text-lg font-bold">{stats.totalKm.toFixed(1)} km</span>
                            <span className="text-[10px] text-[#13ec5b]">Consistência Alta</span>
                        </div>
                        <div className="flex flex-col gap-1 p-3 bg-white/5 rounded-xl backdrop-blur-sm border border-white/5">
                            <span className="text-[#92c9a4] text-[10px] uppercase font-bold">Meta de Lucro</span>
                            <span className="text-white text-lg font-bold">{(stats.netProfit / (stats.grossEarnings || 1) * 100).toFixed(0)}%</span>
                            <span className="text-[10px] text-[#13ec5b]">Margem Real</span>
                        </div>
                    </div>
                    <p className="mt-4 text-xs text-white/60 leading-relaxed">
                        {stats.netProfit > 2000 ? "Sua performance está excelente! Margem de lucro muito saudável para o período." : "Dica: Tente reduzir custos com paradas desnecessárias para aumentar a margem líquida."}
                    </p>
                </div>

                {/* Driver AI Strategic Analysis */}
                <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-2 px-1">
                        <span className="material-symbols-outlined text-[#13ec5b]">psychology</span>
                        <h3 className="text-white text-lg font-bold">Análise Estratégica do Seu Mês – Por: DriverAI</h3>
                    </div>
                    <div className="rounded-2xl bg-[#1A2E22] border border-[#13ec5b]/30 shadow-[0_0_15px_rgba(19,236,91,0.05)] overflow-hidden relative">
                        <div className="bg-white/5 px-5 py-3 border-b border-white/5 flex justify-between items-center">
                            <div className="flex items-center gap-2">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#13ec5b] opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#13ec5b]"></span>
                                </span>
                                <span className="text-xs font-bold text-white tracking-wide uppercase">Relatório Inteligente</span>
                            </div>
                            <span className="text-[10px] text-white/40 bg-white/5 px-2 py-0.5 rounded border border-white/5">BETA</span>
                        </div>
                        <div className="p-5 flex flex-col gap-5">
                            {isLoadingReport ? (
                                <div className="flex flex-col items-center justify-center py-10 gap-3">
                                    <div className="size-8 rounded-full border-2 border-[#13ec5b] border-t-transparent animate-spin"></div>
                                    <p className="text-xs text-[#92c9a4] font-bold animate-pulse">Analizando seu desempenho...</p>
                                </div>
                            ) : (
                                <>
                                    <div>
                                        <p className="text-white text-base font-display leading-relaxed">
                                            {aiReport || `${userName ? userName.split(' ')[0] : 'Motorista'}, seus dados estão sendo processados pela nossa IA estrategista.`}
                                        </p>
                                    </div>
                                    <div className="bg-[#102216]/50 rounded-xl p-4 border border-white/5 flex items-center justify-between">
                                        <div>
                                            <p className="text-xs text-white/60 mb-0.5">O teu lucro líquido este período</p>
                                            <p className="text-xl font-bold text-white">{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(stats.netProfit)}</p>
                                        </div>
                                        <div className="bg-[#13ec5b]/10 p-2 rounded-lg">
                                            <span className="material-symbols-outlined text-[#13ec5b]">account_balance</span>
                                        </div>
                                    </div>
                                </>
                            )}
                            <div className="space-y-2">
                                <p className="text-sm font-bold text-white flex items-center gap-2">
                                    <span className="material-symbols-outlined text-orange-400 text-sm">warning</span>
                                    O que a DriverAI sugere
                                </p>
                                <div className="grid grid-cols-2 gap-2">
                                    <div className="bg-white/5 p-2 rounded-lg border border-white/5">
                                        <p className="text-[10px] text-[#92c9a4] uppercase font-bold mb-1">Custo KM</p>
                                        <p className="text-white text-xs">{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(stats.rentabilityPerKm)}/km</p>
                                    </div>
                                    <div className="bg-white/5 p-2 rounded-lg border border-white/5">
                                        <p className="text-[10px] text-[#92c9a4] uppercase font-bold mb-1">Destaque</p>
                                        <p className="text-white text-xs">{Object.keys(stats.platformBreakdown)[0] || 'Uber'}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-gradient-to-r from-[#13ec5b]/20 to-transparent p-4 rounded-xl border-l-4 border-[#13ec5b]">
                                <p className="text-xs text-[#13ec5b] font-bold uppercase tracking-wider mb-1">Conclusão Inteligente</p>
                                <p className="text-white font-medium text-sm">
                                    {stats.rentabilityPerKm > 2
                                        ? "Sua rentabilidade está excelente. Mantenha a estratégia de seleção de corridas."
                                        : "Tente focar em corridas com valor/km acima de R$ 2,00 para melhorar seus ganhos líquidos."}
                                </p>
                            </div>
                            <p className="text-white/60 text-xs italic text-center border-t border-white/5 pt-3">
                                "Transformandos dados em lucro real. Vamos pra cima!"
                            </p>
                        </div>
                    </div>
                </div>

                {/* Imposto de Renda */}
                <div className="bg-[#1A2E22] border border-white/5 rounded-xl p-4 flex gap-3 items-start">
                    <span className="material-symbols-outlined text-white/40 mt-0.5 shrink-0">receipt_long</span>
                    <div className="flex flex-col gap-1">
                        <h4 className="text-sm font-bold text-white">Relatório para Imposto de Renda</h4>
                        <p className="text-xs text-white/50 leading-normal">
                            Este documento apresenta uma estimativa de dedução de 40% sobre o rendimento bruto tributável, conforme legislação vigente para motoristas autônomos. Consulte um contador.
                        </p>
                    </div>
                </div>
                <div className="h-8"></div>
            </div>

            {/* Bottom Actions */}
            <div className="fixed bottom-0 left-0 w-full bg-gradient-to-t from-[#09090b] via-[#09090b] to-transparent pt-8 pb-6 px-4 z-40">
                <div className="flex gap-3 max-w-md mx-auto">
                    <button className="flex-1 bg-[#1A2E22] hover:bg-white/10 text-white font-bold py-4 rounded-2xl border border-white/10 flex items-center justify-center gap-2 transition-all active:scale-[0.98]">
                        <span className="material-symbols-outlined">share</span>
                        Compartilhar
                    </button>
                    <button
                        onClick={handleGeneratePDF}
                        className="flex-[2] bg-gradient-to-r from-[#13ec5b] to-[#0eb345] hover:brightness-110 text-[#102216] font-extrabold py-4 rounded-2xl shadow-[0_4px_20px_rgba(19,236,91,0.4)] flex items-center justify-center gap-2 transition-all active:scale-[0.98] group"
                    >
                        <span className="material-symbols-outlined">picture_as_pdf</span>
                        GERAR PDF
                        <span className="material-symbols-outlined text-lg transition-transform group-hover:translate-x-1">arrow_forward</span>
                    </button>
                </div>
            </div>
            {/* Popup */}
            <PDFConfirmationPopup
                isOpen={showPopup}
                onClose={() => setShowPopup(false)}
                onShare={handleConfirmShare}
                onView={handleConfirmView}
                isGenerating={isGenerating}
            />
        </div>
    );
};
