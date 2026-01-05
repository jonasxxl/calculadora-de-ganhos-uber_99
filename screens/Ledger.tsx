import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const Ledger = () => {
    const navigate = useNavigate();

    // State for the "Novo Abastecimento" form
    const [odometer, setOdometer] = useState('');
    const [totalValue, setTotalValue] = useState('');
    const [pricePerLiter, setPricePerLiter] = useState('');
    const [liters, setLiters] = useState('');
    const [isExpanded, setIsExpanded] = useState(true);
    const [showMap, setShowMap] = useState(false);

    const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        setPricePerLiter(val);
        const price = parseFloat(val);
        const l = parseFloat(liters);
        const t = parseFloat(totalValue);

        if (!isNaN(price)) {
            if (!isNaN(l) && l > 0) {
                setTotalValue((price * l).toFixed(2));
            } else if (!isNaN(t) && t > 0 && price > 0) {
                setLiters((t / price).toFixed(3));
            }
        }
    };

    const handleLitersChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        setLiters(val);
        const l = parseFloat(val);
        const p = parseFloat(pricePerLiter);
        const t = parseFloat(totalValue);

        if (!isNaN(l)) {
            if (!isNaN(p) && p > 0) {
                setTotalValue((p * l).toFixed(2));
            } else if (!isNaN(t) && t > 0 && l > 0) {
                setPricePerLiter((t / l).toFixed(3));
            }
        }
    };

    const handleTotalChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        setTotalValue(val);
        const t = parseFloat(val);
        const p = parseFloat(pricePerLiter);
        const l = parseFloat(liters);

        if (!isNaN(t)) {
            if (!isNaN(p) && p > 0) {
                setLiters((t / p).toFixed(3));
            } else if (!isNaN(l) && l > 0) {
                setPricePerLiter((t / l).toFixed(3));
            }
        }
    };

    const handleSave = () => {
        // Placeholder for future logic
        console.log("Saving supply:", { odometer, totalValue, liters, pricePerLiter });
    };

    return (
        <div className="h-screen flex flex-col overflow-hidden bg-[#0b120d] font-display text-white selection:bg-[#00E676] selection:text-black">
            {/* Header */}
            <header className="shrink-0 flex items-center px-5 pt-[max(24px,env(safe-area-inset-top))] pb-2 justify-between z-10 bg-[#0b120d]/80 backdrop-blur-md sticky top-0">
                <div onClick={() => setShowMap(!showMap)} className="cursor-pointer">
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-0.5">Localização Atual</p>
                    <div className="flex items-center gap-1 group">
                        <span className="material-symbols-outlined text-[#00E676] text-[18px]">location_on</span>
                        <h2 className="text-base font-bold text-white group-hover:text-[#00E676] transition-colors">São Paulo, SP</h2>
                        <span className={`material-symbols-outlined text-gray-500 text-[16px] transition-transform ${showMap ? 'rotate-180' : ''}`}>expand_more</span>
                    </div>
                </div>
                <button
                    onClick={() => navigate('/')}
                    className="flex items-center justify-center rounded-full w-10 h-10 bg-[#1E2E25] border border-white/5 hover:bg-[#16231b] transition-colors text-white"
                >
                    <span className="material-symbols-outlined text-[20px]">arrow_back</span>
                </button>
            </header>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto pb-32 scroll-smooth no-scrollbar">

                {/* Map View Toggle */}
                <div className={`px-5 transition-all duration-300 ease-in-out overflow-hidden ${showMap ? 'max-h-[300px] opacity-100 mt-4 mb-2' : 'max-h-0 opacity-0 mt-0 mb-0'}`}>
                    <div className="bg-[#1E2E25] rounded-3xl p-0 overflow-hidden relative h-48 w-full border border-white/10 shadow-lg group cursor-pointer hover:border-[#00E676]/30 transition-colors">
                        {/* Map Background Placeholder */}
                        <div className="absolute inset-0 bg-cover bg-center opacity-60 group-hover:opacity-80 transition-opacity duration-500 transform group-hover:scale-105"
                            style={{ backgroundImage: "url('https://api.mapbox.com/styles/v1/mapbox/dark-v10/static/-46.6333,-23.5505,12,0/600x400?access_token=YOUR_TOKEN')" }}>
                            {/* Fallback gradient if image fails/no token */}
                            <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-black mix-blend-multiply"></div>
                            {/* Mock Map Image */}
                            <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(#4a5568 1px, transparent 1px)", backgroundSize: "20px 20px" }}></div>
                        </div>

                        {/* Content Overlay */}
                        <div className="absolute inset-0 p-4 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/20 to-transparent">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <span className="relative flex h-3 w-3">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00E676] opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-3 w-3 bg-[#00E676]"></span>
                                    </span>
                                    <span className="text-white font-bold text-sm tracking-wide shadow-black drop-shadow-md">Radar Ativo</span>
                                </div>
                                <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-3 py-1.5 rounded-full text-xs font-bold border border-white/10 flex items-center gap-1 transition-all">
                                    Expandir
                                    <span className="material-symbols-outlined text-[12px]">open_in_full</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Action Buttons Grid */}
                <div className="grid grid-cols-2 gap-3 px-5 mt-4 mb-6">
                    <button
                        onClick={() => navigate('/history')}
                        className="relative h-28 rounded-2xl bg-gradient-to-br from-gray-800 to-gray-900 border border-white/5 p-4 flex flex-col justify-between items-start text-left shadow-lg overflow-hidden group hover:border-[#00E676]/30 transition-all active:scale-95"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/5 opacity-50"></div>
                        <div className="relative z-10 p-2 bg-blue-500/20 rounded-lg text-blue-400 mb-1">
                            <span className="material-symbols-outlined text-[20px] block">timeline</span>
                        </div>
                        <div className="relative z-10">
                            <p className="text-white font-bold text-sm leading-tight">Linha do Tempo</p>
                            <p className="text-gray-400 text-[10px] mt-0.5">Histórico de abastecimento</p>
                        </div>
                    </button>
                    {/* Link to NearbyStations */}
                    <button
                        onClick={() => navigate('/nearby-stations')}
                        className="relative h-28 rounded-2xl bg-gradient-to-br from-gray-800 to-gray-900 border border-white/5 p-4 flex flex-col justify-between items-start text-left shadow-lg overflow-hidden group hover:border-[#00E676]/30 transition-all active:scale-95"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-red-500/5 opacity-50"></div>
                        <div className="relative z-10 p-2 bg-orange-500/20 rounded-lg text-orange-400 mb-1">
                            <span className="material-symbols-outlined text-[20px] block">local_gas_station</span>
                        </div>
                        <div className="relative z-10">
                            <p className="text-white font-bold text-sm leading-tight">Postos Próximos</p>
                            <p className="text-gray-400 text-[10px] mt-0.5">Encontre melhores preços</p>
                        </div>
                    </button>
                </div>
            </main>

            {/* Floating Action Button / Submit Button */}
            <button
                onClick={isExpanded ? handleSave : () => setIsExpanded(true)}
                className={`fixed z-[60] bottom-6 mb-[env(safe-area-inset-bottom)] bg-[#00E676] text-black font-extrabold text-lg rounded-full shadow-[0_0_20px_rgba(0,230,118,0.4)] hover:shadow-[0_0_30px_rgba(0,230,118,0.6)] active:scale-[0.98] transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] flex items-center justify-center gap-2 overflow-hidden ${isExpanded ? 'left-5 right-5 w-auto py-4' : 'right-5 w-14 h-14 p-0'}`}
            >
                <span className="material-symbols-outlined font-bold text-2xl">
                    {isExpanded ? 'check' : 'add'}
                </span>
                <span className={`whitespace-nowrap transition-all duration-300 ${isExpanded ? 'max-w-xs opacity-100 ml-1' : 'max-w-0 opacity-0 ml-0'}`}>
                    Salvar Registro
                </span>
            </button>

            {/* Bottom Sheet: Novo Abastecimento */}
            <div className={`fixed bottom-0 left-0 right-0 z-50 mb-[env(safe-area-inset-bottom)] transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${isExpanded ? 'translate-y-0' : 'translate-y-[110%]'}`}>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b120d] via-[#0b120d]/90 to-transparent -top-24 h-24 pointer-events-none"></div>
                <div className="bg-[#1E1E1E] rounded-t-[32px] shadow-[0_-10px_40px_rgba(0,0,0,0.5)] border-t border-white/5 pb-24 pt-2 relative">
                    <div
                        onClick={() => setIsExpanded(false)}
                        className="w-12 h-1.5 bg-gray-600/40 rounded-full mx-auto mt-3 mb-6 cursor-pointer hover:bg-gray-500/50 transition-colors"
                    ></div>
                    <div className="px-6">
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex flex-col">
                                <h2 className="text-xl font-bold text-white tracking-tight">Novo Abastecimento</h2>
                                <p className="text-xs text-gray-400 mt-0.5">Preencha os dados abaixo</p>
                            </div>
                            <button className="bg-white/5 hover:bg-white/10 text-[#00E676] p-2 rounded-full transition-colors">
                                <span className="material-symbols-outlined">qr_code_scanner</span>
                            </button>
                        </div>

                        <div className="space-y-4">
                            {/* Odometro */}
                            <div className="group bg-[#2C2C2C] rounded-t-lg px-4 pt-5 pb-2 relative border-b border-gray-500 hover:bg-[#333333] transition-colors cursor-text focus-within:border-[#00E676]">
                                <label className="absolute top-2 left-4 text-[11px] text-gray-400 uppercase tracking-wider font-bold group-focus-within:text-[#00E676] transition-colors">Odômetro (KM)</label>
                                <div className="flex items-center">
                                    <input
                                        className="w-full bg-transparent border-none text-white text-lg font-medium placeholder-gray-600 focus:ring-0 p-0 outline-none"
                                        placeholder="125034"
                                        type="number"
                                        value={odometer}
                                        onChange={(e) => setOdometer(e.target.value)}
                                    />
                                    <span className="material-symbols-outlined text-gray-500">speed</span>
                                </div>
                                <div className="absolute bottom-[-1px] left-0 h-[2px] w-0 bg-[#00E676] transition-all duration-300 mx-auto right-0 group-focus-within:w-full"></div>
                            </div>

                            {/* Row 2: Price/L and Liters */}
                            <div className="grid grid-cols-2 gap-4">
                                {/* Price per Liter */}
                                <div className="group bg-[#2C2C2C] rounded-t-lg px-4 pt-5 pb-2 relative border-b border-gray-500 hover:bg-[#333333] transition-colors cursor-text focus-within:border-[#00E676]">
                                    <label className="absolute top-2 left-4 text-[11px] text-gray-400 uppercase tracking-wider font-bold group-focus-within:text-[#00E676] transition-colors">Preço/L (R$)</label>
                                    <div className="flex items-center">
                                        <span className="text-gray-400 mr-1 text-sm font-medium">R$</span>
                                        <input
                                            className="w-full bg-transparent border-none text-white text-lg font-medium placeholder-gray-600 focus:ring-0 p-0 outline-none"
                                            inputMode="decimal"
                                            placeholder="0,00"
                                            type="number"
                                            value={pricePerLiter}
                                            onChange={handlePriceChange}
                                        />
                                    </div>
                                    <div className="absolute bottom-[-1px] left-0 h-[2px] w-0 bg-[#00E676] transition-all duration-300 mx-auto right-0 group-focus-within:w-full"></div>
                                </div>

                                {/* Liters */}
                                <div className="group bg-[#2C2C2C] rounded-t-lg px-4 pt-5 pb-2 relative border-b border-gray-500 hover:bg-[#333333] transition-colors cursor-text focus-within:border-[#00E676]">
                                    <label className="absolute top-2 left-4 text-[11px] text-gray-400 uppercase tracking-wider font-bold group-focus-within:text-[#00E676] transition-colors">Litros</label>
                                    <div className="flex items-center">
                                        <input
                                            className="w-full bg-transparent border-none text-white text-lg font-medium placeholder-gray-600 focus:ring-0 p-0 outline-none"
                                            inputMode="decimal"
                                            placeholder="0,00"
                                            type="number"
                                            value={liters}
                                            onChange={handleLitersChange}
                                        />
                                        <span className="text-gray-500 text-sm ml-1">L</span>
                                    </div>
                                    <div className="absolute bottom-[-1px] left-0 h-[2px] w-0 bg-[#00E676] transition-all duration-300 mx-auto right-0 group-focus-within:w-full"></div>
                                </div>
                            </div>

                            {/* Row 3: Total Value */}
                            <div className="group bg-[#2C2C2C] rounded-t-lg px-4 pt-5 pb-2 relative border-b border-gray-500 hover:bg-[#333333] transition-colors cursor-text focus-within:border-[#00E676]">
                                <label className="absolute top-2 left-4 text-[11px] text-gray-400 uppercase tracking-wider font-bold group-focus-within:text-[#00E676] transition-colors">Total (R$)</label>
                                <div className="flex items-center">
                                    <span className="text-gray-400 mr-1 text-sm font-medium">R$</span>
                                    <input
                                        className="w-full bg-transparent border-none text-white text-3xl font-bold placeholder-gray-600 focus:ring-0 p-0 outline-none"
                                        inputMode="decimal"
                                        placeholder="0,00"
                                        type="number"
                                        value={totalValue}
                                        onChange={handleTotalChange}
                                    />
                                </div>
                                <div className="absolute bottom-[-1px] left-0 h-[2px] w-0 bg-[#00E676] transition-all duration-300 mx-auto right-0 group-focus-within:w-full"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
