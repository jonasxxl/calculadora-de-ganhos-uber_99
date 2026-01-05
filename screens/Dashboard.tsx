import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { motion } from 'framer-motion';

export const Dashboard = () => {
    const navigate = useNavigate();
    const { userName, userPhoto, carModel } = useAppContext();

    return (
        <div className="relative flex h-full min-h-screen w-full flex-col overflow-y-auto overflow-x-hidden pb-28 no-scrollbar bg-[#09090b] font-display text-white selection:bg-[#c0fd3f] selection:text-black antialiased">
            {/* Content */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="relative z-10 flex w-full flex-col px-5 pt-8"
            >
                {/* PROFILE & OPERATION MODE SECTION */}
                <div className="flex items-center justify-between mb-8 pl-1">
                    <motion.div
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        className="flex items-center gap-4"
                    >
                        <div className="relative">
                            <div className="h-16 w-16 rounded-full p-[2px] bg-gradient-to-tr from-[#c0fd3f] to-transparent">
                                <img
                                    alt="User Portrait"
                                    className="h-full w-full rounded-full object-cover border-2 border-[#09090b]"
                                    src={userPhoto || "https://lh3.googleusercontent.com/aida-public/AB6AXuCeypKXcles-AaHCZnP7uD9CqaH4ZJ4MEZmSV_29pWZzEl8PhYc6gCyRKhvorZjTbL7VwEj8I8EhxIWfNYp9z5kWkKaJAKqKuJs5ANnrvMKoAeblAhYLTS4L3-HdPZDxU8dzbx4Pmh6KMCCX_nGRYNVW2ysM-X1NaZSkCsRFuDxt4THltad7f_2jRK4jfADrgnbBZXKHLBO0RP8zQbhRnlbjzzF6Cc_dYqAQjrsqz3IrD9-zuSb13ZnaG2UNb4GhGm2ka8tDGMQYHw"}
                                />
                            </div>
                            <div className="absolute -bottom-1 -right-1 filter drop-shadow-lg">
                                <motion.span
                                    animate={{ scale: [1, 1.2, 1] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                    className="material-symbols-outlined text-[#c0fd3f] text-[24px]"
                                    style={{ fontVariationSettings: "'FILL' 1" }}
                                >verified</motion.span>
                            </div>
                        </div>
                        <div className="flex flex-col">
                            <h1 className="text-xl font-bold text-white leading-tight font-display tracking-tight">Olá, {userName?.split(' ')[0] || 'Usuário'}</h1>
                            <p className="text-sm text-white/60 font-bold uppercase tracking-widest text-[10px]">MOTORISTA ELITE</p>
                            <div className="mt-1 flex items-center gap-2">
                                <span className="px-3 py-1 rounded-full bg-[#1a2e05] border border-[#c0fd3f]/30 text-[10px] font-black text-white tracking-widest uppercase">{carModel || 'HONDA CIVIC'}</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Operation Mode Toggle */}
                    <motion.button
                        whileTap={{ scale: 0.95 }}
                        onClick={async () => {
                            if ((window as any).Capacitor?.isNativePlatform()) {
                                const { default: Permissions } = await import('../services/permissions');
                                const status = await Permissions.checkPermissions();
                                if (!status.overlay || !status.accessibility) {
                                    navigate('/tools/permissions');
                                    return;
                                }
                                await Permissions.startFloatingService();
                            }
                            // Toggle operation mode locally for UI changes if needed
                        }}
                        className="h-14 px-5 rounded-[2rem] bg-[#c0fd3f] flex items-center gap-3 shadow-[0_10px_30px_rgba(192,253,63,0.2)] active:shadow-none transition-all"
                    >
                        <div className="w-8 h-8 rounded-full bg-black/10 flex items-center justify-center">
                            <span className="material-symbols-outlined text-black font-black text-xl">play_arrow</span>
                        </div>
                        <span className="text-[11px] font-black text-black uppercase tracking-tighter leading-none">ATIVAR<br />OPERAÇÃO</span>
                    </motion.button>
                </div>

                {/* Promotional Banner - ESTRATÉGIA APP */}
                <div className="w-full mb-6 px-1">
                    <div className="relative w-full h-[180px] rounded-[2.5rem] overflow-hidden group shadow-2xl shadow-lime-900/20 active:scale-[0.99] transition-all">
                        {/* Background Image - Car Interior */}
                        <img
                            src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=1000&auto=format&fit=crop"
                            alt="Car Interior"
                            className="absolute inset-0 w-full h-full object-cover object-center opacity-70"
                        />

                        {/* Dark Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-r from-[#000] via-[#000]/80 to-transparent z-10"></div>

                        {/* Content */}
                        <div className="relative z-20 h-full flex flex-col justify-center px-8 py-2 max-w-[80%]">
                            <div className="flex items-center gap-2 mb-2">
                                <span className="text-[10px] font-black text-white/60 uppercase tracking-[0.2em]">ESTRATÉGIA APP</span>
                            </div>

                            <h2 className="text-2xl font-black text-white leading-[0.9] tracking-tighter mb-2">
                                CONTROLE <br /> TOTAL.
                            </h2>
                            <div className="mb-4">
                                <span className="text-sm font-bold text-white/90">Apenas </span>
                                <span className="text-xl font-black text-[#c0fd3f]">R$ 1,00</span>
                                <span className="text-[10px] font-bold text-white/90">/dia.</span>
                            </div>

                            <button
                                onClick={() => navigate('/plans')}
                                className="w-fit px-6 py-2.5 bg-[#c0fd3f] hover:bg-[#a3d635] text-black text-[11px] font-black uppercase tracking-widest rounded-full shadow-[0_10px_20px_rgba(192,253,63,0.3)] transition-all active:translate-y-0.5"
                            >
                                ATIVE SEU PLANO
                            </button>
                        </div>
                    </div>
                </div>

                {/* Grid Cards */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                    {/* Ganhos Hoje */}
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => navigate('/history')}
                        className="card-hover relative flex flex-col justify-between rounded-[2.5rem] bg-[#1c1c1e] p-6 border border-white/5 shadow-lg overflow-hidden h-[190px]"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-[#c0fd3f]/5 to-transparent pointer-events-none"></div>
                        <div className="z-10 w-full flex items-center gap-3">
                            <div className="h-10 w-10 rounded-xl bg-white/5 flex items-center justify-center text-[#c0fd3f] border border-white/10">
                                <span className="material-symbols-outlined text-[22px]">account_balance_wallet</span>
                            </div>
                            <span className="text-sm font-medium text-white/50">Ganhos Hoje</span>
                        </div>
                        <div className="z-10 mt-auto w-full text-left">
                            <div className="flex items-center gap-2 mb-3 px-1">
                                <span className="text-3xl font-bold text-white tracking-tighter">R$ 280</span>
                                <span className="material-symbols-outlined text-[#c0fd3f] text-xl font-black">north_east</span>
                            </div>
                            <div className="w-full py-3 rounded-2xl bg-[#c0fd3f] flex items-center justify-center shadow-[0_10px_20px_rgba(192,253,63,0.3)]">
                                <span className="text-[11px] font-black text-black uppercase tracking-widest">META BATIDA</span>
                            </div>
                        </div>
                    </motion.button>

                    {/* Semáforo Valores */}
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => navigate('/earnings-calculator')}
                        className="card-hover relative flex flex-col justify-between rounded-3xl bg-[#1c1c1e] p-5 border border-white/5 shadow-lg overflow-hidden h-[200px] col-span-1 group"
                    >
                        <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#a3e635]/10 rounded-full blur-[50px] pointer-events-none opacity-40"></div>
                        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/50 to-transparent pointer-events-none"></div>

                        <div className="relative z-10 w-full text-left">
                            <div className="flex items-center gap-2 mb-1 opacity-70">
                                <span className="material-symbols-outlined text-xs text-[#4ade80]">traffic</span>
                                <span className="text-[10px] font-medium tracking-wide uppercase text-gray-300">ANÁLISE</span>
                            </div>
                            <h1 className="text-2xl font-bold font-display tracking-tight text-white leading-tight">
                                Semáforo<br />Valores
                            </h1>
                        </div>

                        <div className="relative z-10 w-full mt-auto">
                            <div className="bg-black/60 rounded-2xl border border-[#4ade80]/30 p-3 shadow-[0_0_15px_rgba(74,222,128,0.1)] relative overflow-hidden backdrop-blur-md">
                                <div className="grid grid-cols-3 gap-1 relative z-10">
                                    <div className="flex flex-col gap-0.5 text-left">
                                        <span className="text-gray-400 text-[9px] font-medium">R$/Km</span>
                                        <div className="flex items-center gap-1">
                                            <div className="w-0.5 h-3 bg-[#4ade80] rounded-full"></div>
                                            <span className="text-lg font-bold text-white tracking-tight leading-none">4.33</span>
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-0.5 text-left border-l border-white/10 pl-2">
                                        <span className="text-gray-400 text-[9px] font-medium">R$/h</span>
                                        <div className="flex items-center gap-1">
                                            <span className="text-lg font-bold text-[#4ade80] tracking-tight leading-none">82</span>
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-0.5 text-left border-l border-white/10 pl-2">
                                        <span className="text-gray-400 text-[9px] font-medium">Score</span>
                                        <div className="flex items-center gap-1">
                                            <span className="text-lg font-bold text-[#4ade80] tracking-tight leading-none">4.9</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.button>

                    {/* COMPARATIVO VERSUS */}
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => navigate('/versus-comparison')}
                        className="card-hover col-span-1 relative flex flex-col justify-between rounded-3xl bg-[#1c1c1e] p-5 border border-white/5 shadow-lg overflow-hidden h-[200px]"
                    >
                        <div className="z-10 w-full flex justify-between items-start mb-2">
                            <div className="flex flex-col items-start">
                                <span className="text-[10px] font-black text-[#a1a1aa] uppercase tracking-widest">COMPARATIVO</span>
                                <h3 className="text-lg font-black text-white italic tracking-tighter">VERSUS</h3>
                            </div>
                            <span className="text-[10px] text-[#c0fd3f] font-black bg-[#c0fd3f]/10 px-2.5 py-1 rounded-lg border border-[#c0fd3f]/20">+15%</span>
                        </div>
                        <div className="z-10 flex items-end gap-2 w-full h-full mt-2">
                            <div className="w-full flex items-end justify-between gap-3 h-24 pb-2">
                                <div className="w-full bg-[#27272a] rounded-xl h-[45%] relative group overflow-hidden">
                                    <div className="absolute inset-0 striped-bar opacity-20"></div>
                                </div>
                                <div className="w-full bg-[#27272a] rounded-xl h-[30%] relative group overflow-hidden">
                                    <div className="absolute inset-0 striped-bar opacity-20"></div>
                                </div>
                                <div className="w-full bg-gradient-to-t from-[#c0fd3f]/60 to-[#c0fd3f] rounded-xl h-[95%] relative shadow-[0_0_20px_rgba(192,253,63,0.3)]">
                                    <div className="absolute top-[-15px] left-1/2 -translate-x-1/2">
                                        <div className="w-1 h-1 rounded-full bg-[#c0fd3f] animate-ping"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="z-10 w-full flex justify-between text-[10px] text-[#a1a1aa] font-black uppercase mt-1 px-1">
                            <span>99</span>
                            <span>INDRIVE</span>
                            <span className="text-[#c0fd3f]">UBER</span>
                        </div>
                    </motion.button>

                    {/* Despesas */}
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => navigate('/new-expense')}
                        className="card-hover col-span-1 relative flex flex-col justify-between rounded-3xl bg-[#1c1c1e] p-5 border border-white/5 shadow-lg overflow-hidden h-[200px] group"
                    >
                        {/* Background Effects */}
                        <div className="absolute top-0 right-0 w-24 h-24 bg-yellow-500/10 blur-2xl rounded-full pointer-events-none group-hover:bg-yellow-500/20 transition-all duration-500"></div>

                        <div className="z-10 w-full flex justify-between items-start mb-2">
                            <div className="h-10 w-10 rounded-xl bg-yellow-500/10 flex items-center justify-center border border-yellow-500/20 group-hover:scale-110 transition-transform duration-300">
                                <span className="material-symbols-outlined text-yellow-500 text-[24px]">receipt_long</span>
                            </div>
                        </div>

                        <div className="relative z-10 flex-1 flex flex-col justify-center items-start">
                            <h3 className="text-xl font-bold text-white mb-1">Despesas</h3>
                            <p className="text-[10px] text-gray-400 font-medium leading-tight max-w-[100px]">
                                Gerencie seus gastos
                            </p>
                        </div>

                        <div className="z-10 w-full flex justify-between items-center mt-auto pt-2 border-t border-white/5">
                            <span className="text-[10px] text-yellow-500 font-bold uppercase tracking-wider group-hover:underline">NOVO REGISTRO</span>
                            <span className="material-symbols-outlined text-yellow-500 text-[16px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
                        </div>
                    </motion.button>
                </div>

                {/* Floating Notification/Tip */}
                <div className="w-full mb-8 relative">
                    <div className="rounded-[2.5rem] bg-[#1c1c1e] p-7 border border-white/5 shadow-2xl relative overflow-hidden group">
                        <div className="absolute top-4 right-4 z-20">
                            <button className="h-8 w-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10 hover:bg-white/10 transition-colors">
                                <span className="material-symbols-outlined text-white/40 text-lg">close</span>
                            </button>
                        </div>

                        <div className="relative z-10 flex flex-col gap-6">
                            <div className="flex">
                                <div className="bg-[#c0fd3f]/10 px-4 py-2 rounded-full border border-[#c0fd3f]/20 flex items-center gap-2">
                                    <span className="material-symbols-outlined text-[#c0fd3f] text-sm font-bold">lightbulb</span>
                                    <span className="text-[10px] font-black text-[#c0fd3f] uppercase tracking-[0.2em]">DICA DO ALGORITMO</span>
                                </div>
                            </div>

                            <div className="flex items-center justify-between gap-4">
                                <p className="text-base text-white/90 leading-tight font-bold max-w-[240px]">
                                    Recusar corridas longas agora aumenta seu ganho em <span className="text-[#c0fd3f]">18%</span>.
                                </p>
                                <div className="h-14 w-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 shadow-xl shrink-0">
                                    <span className="material-symbols-outlined text-[#c0fd3f] text-3xl font-bold">trending_up</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* RELATÓRIO PERFORMANCE Banner - Footer */}
                <div className="w-full mb-12 px-1">
                    <div className="relative w-full h-[180px] rounded-[2.5rem] overflow-hidden group shadow-2xl active:scale-[0.99] transition-all">
                        {/* Background Image - Driver Female */}
                        <img
                            src="https://images.unsplash.com/photo-1549194388-f61be84a6e9e?q=80&w=1000&auto=format&fit=crop"
                            alt="Performance"
                            className="absolute inset-0 w-full h-full object-cover object-center grayscale opacity-40 translate-x-[20%]"
                        />

                        {/* Dark Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent z-10"></div>

                        {/* Content */}
                        <div className="relative z-20 h-full flex flex-col justify-center px-8">
                            <div className="flex items-center gap-2 mb-2">
                                <div className="w-2 h-2 rounded-full bg-[#38F704] animate-pulse"></div>
                                <span className="text-[10px] font-black text-[#38F704] uppercase tracking-[0.2em]">NOVO RELATÓRIO</span>
                            </div>

                            <h2 className="text-3xl font-black text-white leading-[0.8] tracking-tighter mb-4">
                                RELATÓRIO <br />
                                <span className="text-[#38F704]">PERFORMANCE</span>
                            </h2>

                            <button
                                onClick={() => navigate('/analysis-preview')}
                                className="w-fit px-6 py-2.5 bg-[#38F704] hover:bg-[#32e004] text-black text-[11px] font-black uppercase tracking-widest rounded-full shadow-[0_10px_20px_rgba(56,247,4,0.3)] flex items-center gap-2 transition-all"
                            >
                                VER ANÁLISE
                                <span className="material-symbols-outlined text-sm">arrow_forward</span>
                            </button>
                        </div>
                    </div>
                </div>

            </motion.div>
        </div>
    );
};
