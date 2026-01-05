import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

export const EditProfile = () => {
    const navigate = useNavigate();
    const {
        userName, setUserName,
        userEmail, setUserEmail,
        carModel, setCarModel,
        userPhoto, setUserPhoto
    } = useAppContext();

    const [tempName, setTempName] = useState(userName);
    const [tempEmail, setTempEmail] = useState(userEmail);
    const [tempCar, setTempCar] = useState(carModel);
    const [isSaving, setIsSaving] = useState(false);

    const handleSave = () => {
        setIsSaving(true);
        // Simular um pequeno delay de salvamento para efeito visual
        setTimeout(() => {
            setUserName(tempName);
            setUserEmail(tempEmail);
            setCarModel(tempCar);
            setIsSaving(false);
            navigate(-1);
        }, 800);
    };


    return (
        <div className="bg-[#0B120D] text-white min-h-screen flex flex-col font-sans antialiased selection:bg-[#c0fd3f] selection:text-black">
            {/* Header */}
            <header className="px-6 pt-10 pb-6 flex items-center justify-between sticky top-0 bg-[#0B120D]/90 backdrop-blur-xl z-50 border-b border-white/5">
                <button
                    onClick={() => navigate(-1)}
                    className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-white/10 transition-all border border-white/5"
                >
                    <span className="material-symbols-outlined text-white text-[20px]">arrow_back</span>
                </button>
                <h1 className="text-base font-black uppercase tracking-[0.2em] text-white/90">Editar Perfil</h1>
                <div className="w-10"></div> {/* Spacer for symmetry */}
            </header>

            <main className="flex-1 px-6 pt-8 space-y-8 max-w-md mx-auto w-full pb-32">
                {/* Photo Preview */}
                <div className="flex flex-col items-center">
                    <div className="relative group">
                        <div className="absolute -inset-1 bg-gradient-to-tr from-[#c0fd3f] to-transparent rounded-full blur opacity-25 group-hover:opacity-50 transition duration-500"></div>
                        <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-white/10 p-1 relative z-10 bg-black">
                            <img
                                alt="Profile"
                                className="w-full h-full object-cover rounded-full"
                                src={userPhoto}
                            />
                        </div>
                        <button className="absolute bottom-0 right-0 bg-[#c0fd3f] text-black rounded-full p-2 z-20 shadow-xl active:scale-95 transition-transform">
                            <span className="material-symbols-outlined text-[18px] font-black">photo_camera</span>
                        </button>
                    </div>
                </div>

                {/* Form Fields */}
                <div className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em] ml-2">Nome Completo</label>
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <span className="material-symbols-outlined text-white/20 group-focus-within:text-[#c0fd3f] transition-colors text-[20px]">person</span>
                            </div>
                            <input
                                type="text"
                                value={tempName}
                                onChange={(e) => setTempName(e.target.value)}
                                className="w-full bg-white/5 border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold text-white focus:outline-none focus:border-[#c0fd3f]/50 focus:bg-white/[0.08] transition-all"
                                placeholder="Seu nome"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em] ml-2">E-mail</label>
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <span className="material-symbols-outlined text-white/20 group-focus-within:text-[#c0fd3f] transition-colors text-[20px]">mail</span>
                            </div>
                            <input
                                type="email"
                                value={tempEmail}
                                onChange={(e) => setTempEmail(e.target.value)}
                                className="w-full bg-white/5 border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold text-white focus:outline-none focus:border-[#c0fd3f]/50 focus:bg-white/[0.08] transition-all"
                                placeholder="seu@email.com"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em] ml-2">Modelo do Veículo</label>
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <span className="material-symbols-outlined text-white/20 group-focus-within:text-[#c0fd3f] transition-colors text-[20px]">directions_car</span>
                            </div>
                            <input
                                type="text"
                                value={tempCar}
                                onChange={(e) => setTempCar(e.target.value)}
                                className="w-full bg-white/5 border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold text-white focus:outline-none focus:border-[#c0fd3f]/50 focus:bg-white/[0.08] transition-all"
                                placeholder="Ex: Honda Civic"
                            />
                        </div>
                    </div>
                </div>

                {/* Info Card */}
                <div className="bg-white/5 rounded-3xl p-5 border border-white/5 flex gap-4">
                    <div className="w-10 h-10 rounded-2xl bg-[#c0fd3f]/10 flex items-center justify-center text-[#c0fd3f] shrink-0">
                        <span className="material-symbols-outlined text-[20px]">info</span>
                    </div>
                    <p className="text-[11px] text-white/40 leading-relaxed font-bold uppercase tracking-wider">
                        As alterações feitas aqui serão aplicadas em toda a interface do aplicativo, incluindo o seu dashboard e relatórios.
                    </p>
                </div>
            </main>

            {/* Sticky Save Button */}
            <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#0B120D] via-[#0B120D] to-transparent z-50">
                <button
                    onClick={handleSave}
                    disabled={isSaving}
                    className={`w-full max-w-md mx-auto py-5 rounded-2xl flex items-center justify-center gap-3 font-black text-sm uppercase tracking-[0.2em] transition-all relative overflow-hidden group ${isSaving ? 'bg-white/10 text-white/30 cursor-not-allowed' : 'bg-[#c0fd3f] text-black shadow-[0_8px_32px_rgba(192,253,63,0.3)] hover:scale-[1.02] active:scale-95'
                        }`}
                >
                    {isSaving ? (
                        <>
                            <div className="w-5 h-5 border-2 border-white/20 border-t-white/80 rounded-full animate-spin"></div>
                            Salvando...
                        </>
                    ) : (
                        <>
                            Salvar Alterações
                            <span className="material-symbols-outlined text-[18px] font-black group-hover:translate-x-1 transition-transform">check_circle</span>
                        </>
                    )}
                </button>
            </div>
        </div>
    );
};
