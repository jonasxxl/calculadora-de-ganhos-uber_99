import React from 'react';
import { useNavigate } from 'react-router-dom';

export const Plans: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="bg-[#09090b] text-white min-h-screen font-sans antialiased overflow-x-hidden selection:bg-[#ccff00] selection:text-black">
            <div className="relative flex h-full min-h-screen w-full flex-col max-w-md mx-auto bg-[#09090b] shadow-2xl">
                {/* Header */}
                <div className="sticky top-0 z-30 flex items-center bg-[#09090b]/80 backdrop-blur-md p-4 pb-2 justify-between">
                    <button
                        onClick={() => navigate(-1)}
                        className="text-white flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-white/10 active:scale-90 transition-all"
                    >
                        <span className="material-symbols-outlined">arrow_back</span>
                    </button>
                    <h2 className="text-white text-lg font-bold tracking-wide">Planos</h2>
                    <button className="text-[#ccff00] text-sm font-bold hover:brightness-110 active:scale-95 transition-transform px-2 py-1">Ajuda</button>
                </div>

                <main className="flex-1 flex flex-col pb-10">
                    {/* Hero Section */}
                    <div className="px-6 pt-6 pb-2">
                        <h1 className="text-white text-[32px] font-extrabold leading-[1.1] mb-3 tracking-tight">
                            Controle total com <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ccff00] to-green-400">ESTRATÉGIA</span> por apenas <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ccff00] to-green-400">R$ 1,00 ao dia</span>
                        </h1>
                        <p className="text-gray-400 text-base font-medium leading-relaxed pr-2">
                            Use ilimitado. Sem mensalidade automática. Você no controle dos seus ganhos.
                        </p>
                    </div>

                    <div className="h-px bg-white/5 mx-6 my-6"></div>

                    {/* Plans Grid */}
                    <div className="flex flex-col gap-6 px-6">
                        {/* Monthly Plan - Featured */}
                        <div className="group relative flex flex-col rounded-[2rem] bg-gradient-to-br from-violet-600 to-fuchsia-700 p-1 shadow-2xl shadow-purple-500/20 active:scale-[0.98] transition-transform duration-200">
                            <div className="relative flex flex-col h-full w-full rounded-[1.8rem] bg-gradient-to-br from-violet-600 to-fuchsia-700 p-6 overflow-hidden">
                                <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
                                <div className="flex justify-between items-start mb-4 relative z-10">
                                    <div>
                                        <span className="inline-block py-1 px-3 rounded-full bg-white/20 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest border border-white/10 mb-2">Recomendado</span>
                                        <h3 className="text-white text-2xl font-bold">Mensal</h3>
                                    </div>
                                    <div className="text-right">
                                        <div className="flex items-baseline gap-0.5 text-white">
                                            <span className="text-sm font-semibold opacity-80">R$</span>
                                            <span className="text-4xl font-extrabold tracking-tighter">30</span>
                                        </div>
                                        <p className="text-white/80 text-xs font-medium">30 dias</p>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-2 mb-6 relative z-10">
                                    <div className="flex items-center gap-3">
                                        <div className="size-5 rounded-full bg-[#ccff00]/20 flex items-center justify-center">
                                            <span className="material-symbols-outlined text-[#ccff00] text-[14px]">check</span>
                                        </div>
                                        <span className="text-white text-sm font-medium">Equivale a <span className="text-[#ccff00] font-bold">R$ 1,00/dia</span></span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="size-5 rounded-full bg-white/10 flex items-center justify-center">
                                            <span className="material-symbols-outlined text-white text-[14px]">check</span>
                                        </div>
                                        <span className="text-white/90 text-sm">Acesso completo e ilimitado</span>
                                    </div>
                                </div>
                                <button className="relative z-10 w-full h-12 rounded-xl bg-gradient-to-r from-[#bef264] to-[#84cc16] text-black font-extrabold text-base tracking-wide shadow-lg shadow-lime-900/20 active:translate-y-0.5 transition-all flex items-center justify-center gap-2 overflow-hidden">
                                    Assinar Agora
                                    <span className="material-symbols-outlined text-lg">arrow_forward</span>
                                </button>
                            </div>
                        </div>

                        {/* Weekly and Minimum Plans */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="relative flex flex-col justify-between rounded-[1.5rem] bg-gradient-to-br from-orange-500 to-red-600 p-5 shadow-lg shadow-orange-500/10 active:scale-[0.98] transition-all">
                                <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full blur-2xl translate-x-10 -translate-y-10"></div>
                                <div className="relative z-10">
                                    <h3 className="text-white text-lg font-bold mb-1">Semanal</h3>
                                    <div className="flex items-baseline gap-0.5 text-white mb-1">
                                        <span className="text-sm font-semibold opacity-80">R$</span>
                                        <span className="text-3xl font-extrabold tracking-tighter">7</span>
                                    </div>
                                    <p className="text-white/70 text-xs mb-4">7 dias de acesso</p>
                                </div>
                                <button className="relative z-10 w-full h-10 rounded-lg bg-black/20 hover:bg-black/30 backdrop-blur-sm text-white font-bold text-sm transition-colors border border-white/10">
                                    Comprar
                                </button>
                            </div>
                            <div className="relative flex flex-col justify-between rounded-[1.5rem] bg-gradient-to-br from-emerald-500 to-teal-600 p-5 shadow-lg shadow-emerald-500/10 active:scale-[0.98] transition-all">
                                <div className="absolute bottom-0 left-0 w-20 h-20 bg-black/10 rounded-full blur-xl -translate-x-5 translate-y-5"></div>
                                <div className="relative z-10">
                                    <h3 className="text-white text-lg font-bold mb-1">Mínima</h3>
                                    <div className="flex items-baseline gap-0.5 text-white mb-1">
                                        <span className="text-sm font-semibold opacity-80">R$</span>
                                        <span className="text-3xl font-extrabold tracking-tighter">5</span>
                                    </div>
                                    <p className="text-white/70 text-xs mb-4">5 dias de acesso</p>
                                </div>
                                <button className="relative z-10 w-full h-10 rounded-lg bg-black/20 hover:bg-black/30 backdrop-blur-sm text-white font-bold text-sm transition-colors border border-white/10">
                                    Comprar
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Advantages Section */}
                    <div className="mt-8">
                        <h3 className="px-6 text-lg font-bold text-white mb-4 flex items-center gap-2">
                            <span className="material-symbols-outlined text-[#ccff00]">star</span>
                            Vantagens Premium
                        </h3>
                        <div className="flex overflow-x-auto no-scrollbar gap-4 px-6 pb-6 snap-x snap-mandatory">
                            <div className="min-w-[160px] snap-center flex flex-col gap-3 rounded-2xl bg-[#18181b] border border-white/5 p-4 shadow-lg">
                                <div className="size-10 rounded-full bg-gradient-to-br from-[#ccff00] to-green-500 flex items-center justify-center text-black shadow-lg shadow-lime-500/20">
                                    <span className="material-symbols-outlined">trending_up</span>
                                </div>
                                <div>
                                    <h4 className="text-white font-bold text-sm mb-1">Análise Pro</h4>
                                    <p className="text-gray-500 text-xs leading-relaxed">Gráficos completos dos seus ganhos.</p>
                                </div>
                            </div>
                            <div className="min-w-[160px] snap-center flex flex-col gap-3 rounded-2xl bg-[#18181b] border border-white/5 p-4 shadow-lg">
                                <div className="size-10 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center text-white shadow-lg shadow-orange-500/20">
                                    <span className="material-symbols-outlined">cloud_sync</span>
                                </div>
                                <div>
                                    <h4 className="text-white font-bold text-sm mb-1">Backup Nuvem</h4>
                                    <p className="text-gray-500 text-xs leading-relaxed">Seus dados salvos automaticamente.</p>
                                </div>
                            </div>
                            <div className="min-w-[160px] snap-center flex flex-col gap-3 rounded-2xl bg-[#18181b] border border-white/5 p-4 shadow-lg">
                                <div className="size-10 rounded-full bg-gradient-to-br from-purple-500 to-fuchsia-500 flex items-center justify-center text-white shadow-lg shadow-purple-500/20">
                                    <span className="material-symbols-outlined">wallet</span>
                                </div>
                                <div>
                                    <h4 className="text-white font-bold text-sm mb-1">Gastos</h4>
                                    <p className="text-gray-500 text-xs leading-relaxed">Controle de combustível e manutenção.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-auto px-6 py-6 flex justify-center">
                        <button className="group flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm font-medium">
                            <span className="material-symbols-outlined text-purple-500 group-hover:scale-110 transition-transform">support_agent</span>
                            Dúvidas sobre pagamentos?
                        </button>
                    </div>
                </main>
            </div>
        </div>
    );
};
