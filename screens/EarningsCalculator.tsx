import React from 'react';
import { useNavigate } from 'react-router-dom';
import { DualThumbSlider } from '../components/DualThumbSlider';
import { useAppContext } from '../context/AppContext';

export const EarningsCalculator = () => {
    const navigate = useNavigate();
    const { trafficLightConfig, setTrafficLightConfig } = useAppContext();

    const activeApps = trafficLightConfig.activeApps || ['uber', '99', 'indrive'];

    // Thresholds do semáforo
    const perKmBad = trafficLightConfig.km[0];
    const perKmGood = trafficLightConfig.km[1];
    const perHourBad = trafficLightConfig.hour[0];
    const perHourGood = trafficLightConfig.hour[1];
    const perMinuteBad = trafficLightConfig.minute?.[0] || 0.50;
    const perMinuteGood = trafficLightConfig.minute?.[1] || 1.20;
    const ratingBad = trafficLightConfig.rating[0];
    const ratingGood = trafficLightConfig.rating[1];

    const updateConfig = (updates: Partial<typeof trafficLightConfig>) => {
        setTrafficLightConfig({
            ...trafficLightConfig,
            ...updates
        });
    };

    const toggleApp = (app: string) => {
        const newApps = activeApps.includes(app)
            ? activeApps.filter(a => a !== app)
            : [...activeApps, app];
        updateConfig({ activeApps: newApps });
    };

    const setPerKmBad = (val: number) => updateConfig({ km: [val, perKmGood] });
    const setPerKmGood = (val: number) => updateConfig({ km: [perKmBad, val] });
    const setPerHourBad = (val: number) => updateConfig({ hour: [val, perHourGood] });
    const setPerHourGood = (val: number) => updateConfig({ hour: [perHourBad, val] });
    const setPerMinuteBad = (val: number) => updateConfig({ minute: [val, perMinuteGood] });
    const setPerMinuteGood = (val: number) => updateConfig({ minute: [perMinuteBad, val] });
    const setRatingBad = (val: number) => updateConfig({ rating: [val, ratingGood] });
    const setRatingGood = (val: number) => updateConfig({ rating: [ratingBad, val] });

    return (
        <div className="bg-[#0B120D] text-white min-h-screen flex flex-col font-sans pb-32 no-scrollbar">
            {/* Header */}
            <header className="px-6 pt-8 pb-6 flex items-center justify-between sticky top-0 bg-[#0B120D]/90 backdrop-blur-xl z-50 border-b border-white/5">
                <button
                    onClick={() => navigate(-1)}
                    className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-white/10 transition-all border border-white/5"
                >
                    <span className="material-symbols-outlined text-white text-[20px]">arrow_back</span>
                </button>
                <div className="flex flex-col items-center">
                    <h1 className="text-base font-black uppercase tracking-[0.2em] text-white/50">Calculadora</h1>
                    <div className="flex items-center gap-1.5 mt-0.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#00E676] animate-pulse"></div>
                        <span className="text-[10px] text-[#00E676] font-black uppercase tracking-widest">Motorista Ativo</span>
                    </div>
                </div>
                <button className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-white/10 transition-all border border-white/5">
                    <span className="material-symbols-outlined text-white text-[20px]">more_vert</span>
                </button>
            </header>

            <main className="flex-1 px-6 space-y-8 overflow-y-auto">
                {/* Apps Section */}
                <section>
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Aplicativos</h2>
                        <span className="text-[10px] bg-[#00E676]/10 text-[#00E676] px-2 py-0.5 rounded-full font-bold">
                            {activeApps.length} Ativos
                        </span>
                    </div>

                    <div className="grid grid-cols-3 gap-y-8 gap-x-4 place-items-center">
                        {/* Uber */}
                        <div
                            onClick={() => toggleApp('uber')}
                            className="flex flex-col items-center gap-3 transition-all duration-300 group cursor-pointer"
                        >
                            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg relative overflow-hidden transition-all border border-white/10 ${activeApps.includes('uber')
                                ? 'bg-black ring-2 ring-offset-2 ring-offset-[#050505] ring-[#c0fd3f] grayscale-0 opacity-100 scale-105 shadow-[0_0_20px_rgba(192,253,63,0.2)]'
                                : 'bg-black/40 grayscale opacity-40 hover:opacity-70 hover:scale-105'
                                }`}>
                                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Uber_logo_2018.svg/1200px-Uber_logo_2018.svg.png" alt="Uber" className="w-10 h-10 object-contain relative z-10 invert" />
                            </div>
                            <span className={`text-[11px] font-bold tracking-wider transition-colors ${activeApps.includes('uber') ? 'text-white' : 'text-gray-500'}`}>Uber</span>
                        </div>

                        {/* 99 Pop */}
                        <div
                            onClick={() => toggleApp('99')}
                            className={`flex flex-col items-center gap-3 transition-all duration-300 group cursor-pointer`}
                        >
                            <div className={`w-16 h-16 rounded-2xl flex flex-col items-center justify-center shadow-lg relative overflow-hidden transition-all border border-white/10 ${activeApps.includes('99')
                                ? 'bg-[#FFD600] ring-2 ring-offset-2 ring-offset-[#050505] ring-[#c0fd3f] grayscale-0 opacity-100 scale-105 shadow-[0_0_20px_rgba(255,214,0,0.3)]'
                                : 'bg-[#FFD600]/20 grayscale opacity-40 hover:opacity-70 hover:scale-105'
                                }`}>
                                <img src="https://logodownload.org/wp-content/uploads/2017/05/99-logo-0.png" alt="99" className="w-10 h-10 object-contain relative z-10" />
                            </div>
                            <span className={`text-[11px] font-bold tracking-wider transition-colors ${activeApps.includes('99') ? 'text-white' : 'text-gray-500'}`}>99 Pop</span>
                        </div>

                        {/* inDrive */}
                        <div
                            onClick={() => toggleApp('indrive')}
                            className="flex flex-col items-center gap-3 transition-all duration-300 group cursor-pointer"
                        >
                            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg relative overflow-hidden transition-all border border-white/10 ${activeApps.includes('indrive')
                                ? 'bg-[#c0fd3f] ring-2 ring-offset-2 ring-offset-[#050505] ring-[#c0fd3f] grayscale-0 opacity-100 scale-105 shadow-[0_0_20px_rgba(192,253,63,0.3)]'
                                : 'bg-[#c0fd3f]/20 grayscale opacity-40 hover:opacity-70 hover:scale-105'
                                }`}>
                                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/InDrive_Logo.svg/1200px-InDrive_Logo.svg.png" alt="inDrive" className="w-10 h-10 object-contain relative z-10" />
                            </div>
                            <span className={`text-[11px] font-bold tracking-wider transition-colors ${activeApps.includes('indrive') ? 'text-white' : 'text-gray-500'}`}>inDrive</span>
                        </div>

                        {/* Uber Eats */}
                        <div
                            onClick={() => toggleApp('ubereats')}
                            className="flex flex-col items-center gap-3 transition-all duration-300 group cursor-pointer"
                        >
                            <div className={`w-16 h-16 rounded-2xl flex flex-col items-center justify-center shadow-lg relative overflow-hidden transition-all border border-white/10 ${activeApps.includes('ubereats')
                                ? 'bg-black ring-2 ring-offset-2 ring-offset-[#050505] ring-[#c0fd3f] grayscale-0 opacity-100 scale-105'
                                : 'bg-black/40 grayscale opacity-40 hover:opacity-70 hover:scale-105'
                                }`}>
                                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/UberEats_Logo_RGB_White.svg/1200px-UberEats_Logo_RGB_White.svg.png" alt="Uber Eats" className="w-10 h-10 object-contain relative z-10" />
                            </div>
                            <span className={`text-[11px] font-bold tracking-wider transition-colors ${activeApps.includes('ubereats') ? 'text-white' : 'text-gray-500'}`}>Uber Eats</span>
                        </div>

                        {/* iFood */}
                        <div
                            onClick={() => toggleApp('ifood')}
                            className="flex flex-col items-center gap-3 transition-all duration-300 group cursor-pointer"
                        >
                            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg relative overflow-hidden transition-all border border-white/10 ${activeApps.includes('ifood')
                                ? 'bg-[#EA1D2C] ring-2 ring-offset-2 ring-offset-[#050505] ring-[#c0fd3f] grayscale-0 opacity-100 scale-105 shadow-[0_0_20px_rgba(234,29,44,0.3)]'
                                : 'bg-[#EA1D2C]/20 grayscale opacity-40 hover:opacity-70 hover:scale-105'
                                }`}>
                                <img src="https://logodownload.org/wp-content/uploads/2017/05/ifood-logo-0.png" alt="iFood" className="w-10 h-10 object-contain relative z-10 invert" />
                            </div>
                            <span className={`text-[11px] font-bold tracking-wider transition-colors ${activeApps.includes('ifood') ? 'text-white' : 'text-gray-500'}`}>iFood</span>
                        </div>
                    </div>
                </section>
                <div className="h-px bg-white/5 w-full mx-auto max-w-[90%]"></div>

                {/* Traffic Light Section */}
                <section className="space-y-8 px-2">
                    <div className="flex flex-col gap-1.5">
                        <h2 className="text-[18px] font-black text-white leading-none tracking-tight">SEMÁFORO DE VALORES</h2>
                        <p className="text-[11px] font-bold text-white/30 uppercase tracking-wider">Defina o que é uma corrida boa ou ruim para você</p>
                    </div>

                    <div className="space-y-12">
                        {/* Ganhos por Km */}
                        <div>
                            <div className="flex items-center gap-3 mb-6">
                                <span className="material-symbols-outlined text-[#FF5F15] text-[20px] icon-filled">near_me</span>
                                <h3 className="font-extrabold text-sm text-white/90 uppercase tracking-wider">Ganhos por Km</h3>
                            </div>
                            <DualThumbSlider
                                min={0.5}
                                max={5.0}
                                step={0.1}
                                badValue={perKmBad}
                                goodValue={perKmGood}
                                onBadChange={setPerKmBad}
                                onGoodChange={setPerKmGood}
                                unit="/km"
                                decimals={2}
                                symbol="R$"
                            />
                        </div>

                        {/* Ganhos por Hora */}
                        <div>
                            <div className="flex items-center gap-3 mb-6">
                                <span className="material-symbols-outlined text-[#2979FF] text-[20px] icon-filled">schedule</span>
                                <h3 className="font-extrabold text-sm text-white/90 uppercase tracking-wider">Ganhos por Hora</h3>
                            </div>
                            <DualThumbSlider
                                min={10}
                                max={150}
                                step={1}
                                badValue={perHourBad}
                                goodValue={perHourGood}
                                onBadChange={setPerHourBad}
                                onGoodChange={setPerHourGood}
                                unit="/h"
                                decimals={0}
                                symbol="R$"
                            />
                        </div>

                        {/* Ganhos por Minuto */}
                        <div>
                            <div className="flex items-center gap-3 mb-6">
                                <span className="material-symbols-outlined text-[#00E676] text-[20px] icon-filled">timer</span>
                                <h3 className="font-extrabold text-sm text-white/90 uppercase tracking-wider">Ganhos por Minuto</h3>
                            </div>
                            <DualThumbSlider
                                min={0.10}
                                max={3.00}
                                step={0.05}
                                badValue={perMinuteBad}
                                goodValue={perMinuteGood}
                                onBadChange={setPerMinuteBad}
                                onGoodChange={setPerMinuteGood}
                                unit="/min"
                                decimals={2}
                                symbol="R$"
                            />
                        </div>

                        {/* Nota do passageiro */}
                        <div>
                            <div className="flex items-center gap-3 mb-6">
                                <span className="material-symbols-outlined text-[#FFD600] text-[20px] icon-filled">star</span>
                                <h3 className="font-extrabold text-sm text-white/90 uppercase tracking-wider">Nota do passageiro</h3>
                            </div>
                            <DualThumbSlider
                                min={3.5}
                                max={5.0}
                                step={0.01}
                                badValue={ratingBad}
                                goodValue={ratingGood}
                                onBadChange={setRatingBad}
                                onGoodChange={setRatingGood}
                                unit=""
                                decimals={2}
                                symbol="⭐"
                            />
                        </div>
                    </div>
                </section>

                <div className="h-px bg-white/5 w-full mx-auto max-w-[90%]"></div>

                {/* Screen Settings Section */}
                <section className="opacity-60 hover:opacity-100 transition-opacity duration-300">
                    <button
                        onClick={() => navigate('/popup-settings')}
                        className="w-full bg-[#121214]/90 backdrop-blur-xl border border-white/5 p-4 rounded-2xl flex items-center justify-between hover:border-white/10 transition-all"
                    >
                        <div className="flex items-center gap-3">
                            <span className="material-symbols-outlined text-gray-400">display_settings</span>
                            <div className="text-sm text-left">
                                <h3 className="font-bold text-gray-200">Configurações de Tela</h3>
                                <p className="text-[10px] text-gray-500">Ajuste opacidade e posição</p>
                            </div>
                        </div>
                        <span className="material-symbols-outlined text-gray-400">chevron_right</span>
                    </button>
                </section>
            </main>
        </div>
    );
};
