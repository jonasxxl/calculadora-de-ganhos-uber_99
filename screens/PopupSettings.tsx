import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { ResultCard } from '../components/ResultCard';

export const PopupSettings = () => {
    const navigate = useNavigate();
    const { trafficLightConfig, setTrafficLightConfig } = useAppContext();

    // Estados das configurações (usando o contexto)
    const position = trafficLightConfig.cardPosition || 'centro';
    const theme = trafficLightConfig.theme || 'escuro';
    const opacity = trafficLightConfig.opacity || 100;

    // Sanitize fontSize: if it's the old default (15) or out of range, reset to 3
    let fontSize = trafficLightConfig.fontSize || 3;
    if (fontSize > 5) fontSize = 3;

    const duration = trafficLightConfig.duration || 15;
    const orientation = trafficLightConfig.orientation || 'horizontal';
    const closeOnTouch = trafficLightConfig.closeOnTouch !== undefined ? trafficLightConfig.closeOnTouch : true;
    const ignoreInactive = trafficLightConfig.ignoreInactiveApps || false;

    const updateConfig = (updates: Partial<typeof trafficLightConfig>) => {
        setTrafficLightConfig({
            ...trafficLightConfig,
            ...updates
        });
    };

    const handleRestoreDefault = () => {
        setTrafficLightConfig({
            ...trafficLightConfig,
            cardPosition: 'centro',
            theme: 'escuro',
            opacity: 100,
            fontSize: 3,
            duration: 15,
            orientation: 'horizontal',
            closeOnTouch: true,
            ignoreInactiveApps: false,
        });
    };

    const handleApply = () => {
        navigate(-1);
    };

    const fontSizeLabels = ['Muito Pequeno', 'Pequeno', 'Médio', 'Grande', 'Extra Grande'];

    return (
        <div className="bg-[#0B120D] text-white min-h-screen flex flex-col font-display antialiased">
            {/* Header */}
            <header className="sticky top-0 z-50 bg-[#0B120D]/80 backdrop-blur-xl px-5 py-5 border-b border-white/5 flex items-center justify-between">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center justify-center rounded-xl w-9 h-9 bg-white/5 text-white hover:bg-white/10 transition-all border border-white/5"
                >
                    <span className="material-symbols-outlined text-[20px]">arrow_back</span>
                </button>
                <h1 className="text-lg font-bold tracking-tight">Configurar Pop-up</h1>
                <button onClick={handleApply} className="text-[#00E676] font-black text-sm uppercase tracking-wider">Salvar</button>
            </header>

            <main className="flex-1 overflow-y-auto pb-32 no-scrollbar">
                {/* Preview Section - Phone Mockup */}
                <section className="py-6 px-4 flex justify-center items-center bg-gradient-to-b from-[#0B120D] to-[#161b18]/40 mb-2 overflow-hidden">
                    {/* Phone Frame */}
                    <div className="relative">
                        {/* Phone Outer Frame */}
                        <div className="relative w-[200px] h-[400px] bg-gradient-to-b from-[#2A2A2A] to-[#1A1A1A] rounded-[32px] p-[3px] shadow-2xl">
                            {/* Phone Inner Bezel */}
                            <div className="w-full h-full bg-gradient-to-b from-[#1C1C1E] to-[#0C0C0E] rounded-[29px] p-[2px] relative overflow-hidden">
                                {/* Screen - White Background */}
                                <div className="w-full h-full bg-white rounded-[27px] relative overflow-hidden">
                                    {/* Dynamic Island / Notch */}
                                    <div className="absolute top-2 left-1/2 -translate-x-1/2 w-20 h-5 bg-black rounded-full flex items-center justify-center z-20">
                                        <div className="w-2 h-2 bg-[#1C1C1E] rounded-full mr-1"></div>
                                        <div className="w-3 h-3 bg-gradient-to-br from-[#2D2D30] to-[#1A1A1C] rounded-full border border-[#3A3A3C]/30"></div>
                                    </div>

                                    {/* Status Bar */}
                                    <div className="absolute top-2 left-0 right-0 px-4 flex justify-between items-center z-10">
                                        <span className="text-[8px] text-black/60 font-semibold">21:15</span>
                                        <div className="flex items-center gap-1">
                                            <div className="flex gap-0.5">
                                                <div className="w-0.5 h-1.5 bg-black/60 rounded-full"></div>
                                                <div className="w-0.5 h-2 bg-black/60 rounded-full"></div>
                                                <div className="w-0.5 h-2.5 bg-black/60 rounded-full"></div>
                                                <div className="w-0.5 h-3 bg-black/40 rounded-full"></div>
                                            </div>
                                            <div className="w-4 h-2 border border-black/60 rounded-sm relative ml-1">
                                                <div className="absolute inset-0.5 bg-[#00E676] rounded-[1px]" style={{ width: '70%' }}></div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Screen Content - Clean White Background */}
                                    <div className="absolute inset-0 pt-10">
                                        {/* Popup positioned based on user selection */}
                                        <div className={`absolute inset-x-2 top-8 bottom-4 flex transition-all duration-300 ${position === 'esquerda' ? 'justify-start items-start' :
                                            position === 'direita' ? 'justify-end items-start' :
                                                'justify-center items-start'
                                            }`}>
                                            <div className={`transform transition-all duration-300 ${orientation === 'vertical' ? 'scale-[0.6]' : 'scale-[0.45]'
                                                } ${position === 'esquerda' ? 'origin-top-left' :
                                                    position === 'direita' ? 'origin-top-right' :
                                                        'origin-top'
                                                }`}>
                                                <ResultCard
                                                    analysis={{
                                                        pickupDistance: 3.8,
                                                        tripDistance: 3.8,
                                                        totalDistance: 3.8,
                                                        tripTime: 12,
                                                        fare: 16.45,
                                                        totalCost: 3.04,
                                                        netProfit: 13.41,
                                                        verdict: 'Boa',
                                                        passengerRating: 4.93,
                                                        platform: 'Uber',
                                                        reasoning: 'Corrida excelente',
                                                        profitZone: undefined
                                                    }}
                                                    onReset={() => { }}
                                                    config={{
                                                        ...trafficLightConfig,
                                                        fontSize: fontSize,
                                                        duration: 0
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Home Indicator */}
                                    <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-16 h-1 bg-black/20 rounded-full"></div>
                                </div>
                            </div>
                        </div>

                        {/* Phone Side Button (Volume) */}
                        <div className="absolute left-[-2px] top-20 w-[3px] h-8 bg-[#2A2A2A] rounded-l-sm"></div>
                        <div className="absolute left-[-2px] top-32 w-[3px] h-8 bg-[#2A2A2A] rounded-l-sm"></div>

                        {/* Phone Side Button (Power) */}
                        <div className="absolute right-[-2px] top-24 w-[3px] h-12 bg-[#2A2A2A] rounded-r-sm"></div>
                    </div>
                </section>

                <div className="px-5 space-y-8 mt-6">
                    {/* Position */}
                    <div className="space-y-4">
                        <h3 className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em] ml-1">Posição do Cartão</h3>
                        <div className="grid grid-cols-3 gap-3">
                            {(['esquerda', 'centro', 'direita'] as const).map((pos) => (
                                <button
                                    key={pos}
                                    onClick={() => updateConfig({ cardPosition: pos })}
                                    className={`relative h-24 rounded-2xl border transition-all flex flex-col items-center justify-center gap-2 ${position === pos ? 'border-[#00E676] bg-[#00E676]/10 text-[#00E676]' : 'border-white/5 bg-white/5 shadow-md text-white/60'
                                        }`}
                                >
                                    <div className={`w-10 h-14 border rounded bg-white/5 relative shadow-inner flex items-center justify-center ${position === pos ? 'border-[#00E676]/30' : 'border-white/10'}`}>
                                        <div className={`absolute top-4 w-6 h-3 rounded-sm ${position === pos ? 'bg-[#00E676]' : 'bg-white/20'
                                            } ${pos === 'esquerda' ? 'left-1' : pos === 'direita' ? 'right-1' : 'mx-auto'}`}></div>
                                    </div>
                                    <span className="text-[10px] font-black uppercase tracking-wider">{pos}</span>
                                    {position === pos && (
                                        <span className="material-symbols-outlined absolute top-2 right-2 text-[#00E676] text-base icon-filled">check_circle</span>
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Theme */}
                    <div className="space-y-4">
                        <h3 className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em] ml-1">Tema do Cartão</h3>
                        <div className="grid grid-cols-3 gap-3">
                            {(['claro', 'escuro', 'verde'] as const).map((t) => (
                                <button
                                    key={t}
                                    onClick={() => updateConfig({ theme: t })}
                                    className={`relative h-40 rounded-2xl border transition-all overflow-hidden flex flex-col items-center p-3 ${theme === t ? 'border-[#00E676] bg-[#00E676]/10 text-[#00E676]' : 'border-white/5 bg-white/5 shadow-md text-white/60'
                                        }`}
                                >
                                    <div className="w-full h-full bg-white/5 rounded-xl p-2 flex items-center justify-center mb-3 border border-white/5">
                                        <div className={`w-full h-full rounded-lg border-l-4 p-2 flex flex-col justify-between shadow-lg ${t === 'claro' ? 'bg-white border-[#00E676]' : t === 'verde' ? 'bg-[#1A9D4E] border-[#3DD580]' : 'bg-black border-[#00E676]'
                                            }`}>
                                            <div className="space-y-1">
                                                <div className="w-full h-1 bg-[#00E676]/40 rounded-full"></div>
                                                <div className="w-full h-1 bg-[#00E676]/60 rounded-full"></div>
                                                <div className="w-2/3 h-1 bg-[#00E676]/80 rounded-full"></div>
                                            </div>
                                            <div className="w-full h-2 bg-gray-500/20 rounded-sm"></div>
                                        </div>
                                    </div>
                                    <span className="text-[10px] font-black uppercase tracking-widest">{t}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Sliders */}
                    <div className="bg-white/5 rounded-[28px] p-6 shadow-md border border-white/5 space-y-8">
                        <div>
                            <div className="flex justify-between mb-4 mt-1">
                                <label className="text-[11px] font-black uppercase tracking-widest flex items-center gap-3 text-white/40">
                                    <span className="material-symbols-outlined text-lg">opacity</span>
                                    Opacidade do Cartão
                                </label>
                                <span className="text-sm font-black text-[#00E676]">{opacity}%</span>
                            </div>
                            <input
                                type="range" min="20" max="100" value={opacity}
                                onChange={(e) => updateConfig({ opacity: parseInt(e.target.value) })}
                                className="w-full h-1.5 bg-white/10 rounded-full appearance-none cursor-pointer accent-[#00E676]"
                            />
                        </div>

                        <div>
                            <div className="flex justify-between mb-4">
                                <label className="text-[11px] font-black uppercase tracking-widest flex items-center gap-3 text-white/40">
                                    <span className="material-symbols-outlined text-lg">text_fields</span>
                                    Tamanho da Fonte
                                </label>
                                <span className="text-sm font-black text-[#00E676]">{fontSizeLabels[fontSize - 1]}</span>
                            </div>
                            <input
                                type="range" min="1" max="5" value={fontSize}
                                onChange={(e) => updateConfig({ fontSize: parseInt(e.target.value) })}
                                className="w-full h-1.5 bg-white/10 rounded-full appearance-none cursor-pointer accent-[#00E676]"
                            />
                        </div>

                        <div>
                            <div className="flex justify-between mb-4">
                                <label className="text-[11px] font-black uppercase tracking-widest flex items-center gap-3 text-white/40">
                                    <span className="material-symbols-outlined text-lg">timer</span>
                                    Duração do Pop-up
                                </label>
                                <span className="text-sm font-black text-[#00E676]">{duration}s</span>
                            </div>
                            <input
                                type="range" min="5" max="60" step="5" value={duration}
                                onChange={(e) => updateConfig({ duration: parseInt(e.target.value) })}
                                className="w-full h-1.5 bg-white/10 rounded-full appearance-none cursor-pointer accent-[#00E676]"
                            />
                        </div>
                    </div>

                    {/* Orientation */}
                    {/* Orientation */}
                    <div className="bg-white/5 rounded-[22px] p-1.5 shadow-md flex items-center relative h-14 border border-white/5">
                        <div
                            className={`absolute top-1.5 bottom-1.5 w-[calc(50%-6px)] bg-[#00E676] rounded-[18px] transition-all duration-300 shadow-lg ${orientation === 'vertical' ? 'translate-x-[calc(100%+6px)]' : 'translate-x-0'
                                }`}
                        ></div>
                        <button
                            onClick={() => updateConfig({ orientation: 'horizontal' })}
                            className={`flex-1 relative z-10 text-[11px] font-black uppercase tracking-wider flex items-center justify-center gap-2.5 transition-colors ${orientation === 'horizontal' ? 'text-black' : 'text-white/40'
                                }`}
                        >
                            <span className="material-symbols-outlined text-lg rotate-90">view_stream</span>
                            Horizontal
                        </button>
                        <button
                            onClick={() => updateConfig({ orientation: 'vertical' })}
                            className={`flex-1 relative z-10 text-[11px] font-black uppercase tracking-wider flex items-center justify-center gap-2.5 transition-colors ${orientation === 'vertical' ? 'text-black' : 'text-white/40'
                                }`}
                        >
                            <span className="material-symbols-outlined text-lg">view_column</span>
                            Vertical
                        </button>
                    </div>

                    {/* Toggles */}
                    {/* Toggles */}
                    <div className="bg-white/5 rounded-[28px] overflow-hidden divide-y divide-white/5 shadow-md border border-white/5">
                        <div className="p-5 flex items-center justify-between">
                            <div className="flex flex-col">
                                <span className="text-[13px] font-black uppercase tracking-wider">Toque para Fechar</span>
                                <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest mt-1">Fechar pop-up ao tocar nele</span>
                            </div>
                            <button
                                onClick={() => updateConfig({ closeOnTouch: !closeOnTouch })}
                                className={`w-12 h-6 rounded-full transition-colors relative flex items-center px-1 ${closeOnTouch ? 'bg-[#00E676]' : 'bg-white/10'
                                    }`}
                            >
                                <div className={`w-4 h-4 bg-white rounded-full transition-all duration-300 ${closeOnTouch ? 'translate-x-6' : 'translate-x-0'
                                    } shadow-lg`}></div>
                            </button>
                        </div>
                        <div className="p-5 flex items-center justify-between">
                            <div className="flex flex-col">
                                <span className="text-[13px] font-black uppercase tracking-wider">Ignorar Apps Inativos</span>
                                <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest mt-1">Não mostrar se app estiver fechado</span>
                            </div>
                            <button
                                onClick={() => updateConfig({ ignoreInactiveApps: !ignoreInactive })}
                                className={`w-12 h-6 rounded-full transition-colors relative flex items-center px-1 ${ignoreInactive ? 'bg-[#00E676]' : 'bg-white/10'
                                    }`}
                            >
                                <div className={`w-4 h-4 bg-white rounded-full transition-all duration-300 ${ignoreInactive ? 'translate-x-6' : 'translate-x-0'
                                    } shadow-lg`}></div>
                            </button>
                        </div>
                    </div>
                </div>
            </main>

            {/* Footer */}
            {/* Footer */}
            <div className="fixed bottom-0 left-0 right-0 bg-[#0B120D]/90 backdrop-blur-xl border-t border-white/5 p-5 z-50">
                <div className="max-w-md mx-auto flex gap-3">
                    <button
                        onClick={handleRestoreDefault}
                        className="flex-1 py-4 rounded-2xl font-black text-[11px] uppercase tracking-[0.2em] text-white/50 bg-white/5 hover:bg-white/10 transition-all border border-white/5"
                    >
                        Restaurar
                    </button>
                    <button
                        onClick={handleApply}
                        className="flex-2 py-4 px-8 rounded-2xl font-black text-[11px] uppercase tracking-[0.2em] text-black bg-[#00E676] shadow-[0_12px_44px_rgba(0,230,118,0.25)] hover:shadow-[0_16px_56px_rgba(0,230,118,0.4)] transition-all active:scale-[0.98]"
                    >
                        Aplicar Mudanças
                    </button>
                </div>
            </div>
        </div>
    );
};
