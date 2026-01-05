import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

export const Settings = () => {
    const navigate = useNavigate();
    const { userName, userEmail, userPhoto, setUserPhoto, carModel } = useAppContext();
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handlePhotoChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setUserPhoto(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="bg-black text-white min-h-screen font-sans antialiased selection:bg-[#D4F63D] selection:text-black pb-32">
            <div className="max-w-md mx-auto relative px-5">
                {/* Header Actions */}
                <div className="flex justify-between items-center pt-8 pb-4">
                    <button
                        onClick={() => navigate(-1)}
                        className="w-10 h-10 rounded-full bg-[#1C1C1E] border border-white/5 flex items-center justify-center active:scale-90 transition-transform hover:bg-white/10"
                    >
                        <span className="material-symbols-outlined text-gray-300">arrow_back</span>
                    </button>
                    <button className="w-10 h-10 rounded-full bg-[#1C1C1E] border border-white/5 flex items-center justify-center active:scale-90 transition-transform hover:bg-white/10">
                        <span className="material-symbols-outlined text-gray-300">dark_mode</span>
                    </button>
                </div>

                {/* Profile Section */}
                <div className="flex flex-col items-center mt-2">
                    <div className="relative mb-4 group cursor-pointer">
                        <div className="absolute -inset-0.5 bg-gradient-to-tr from-[#D4F63D] to-transparent rounded-full blur opacity-30 group-hover:opacity-60 transition duration-500"></div>
                        <div className="w-28 h-28 rounded-full overflow-hidden border-2 border-[#1C1C1E] p-1 relative z-10 bg-black">
                            <img
                                alt="Profile"
                                className="w-full h-full object-cover rounded-full"
                                src={userPhoto || "https://lh3.googleusercontent.com/aida-public/AB6AXuApuBnpf43mcDsvG7c0ZriQ9La_GJss8OqwDAbLFwG6QYfELDTSDQniI2yL0hQnld4e58p4dOlxP0nWVMqprExYG_6907qPtQj0xopDqabzXgMCNP8ib1Jnjoc-78sEUQIcNq_fNZmOkpPdgLbaRbdmTI1DoaITrnSJsiY4aVoZ6k5grVnaDjnHoA6g_ctOArpCCHaaAFSVn5lSdjKIiXWXGZCPWUxR1QTv_LrEWgSwC398ac3UUd3xv5K-99lGtzKoVqZV9yooveQ"}
                            />
                        </div>
                        <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handlePhotoChange}
                            accept="image/*"
                            className="hidden"
                        />
                        <button
                            onClick={() => fileInputRef.current?.click()}
                            className="absolute bottom-1 right-1 bg-[#1C1C1E] text-white rounded-full p-2 border border-white/10 z-20 shadow-lg active:scale-90 transition-transform hover:text-[#D4F63D]"
                        >
                            <span className="material-symbols-outlined text-[18px]">edit</span>
                        </button>
                    </div>
                    <h1 className="text-2xl font-black tracking-tighter text-center uppercase italic">{userName || 'Jenifer'}</h1>
                    <div className="mt-2 flex flex-col items-center gap-1">
                        <div className="flex items-center gap-1.5 text-[#D4F63D]">
                            <span className="material-symbols-outlined text-[16px] fill-1">verified</span>
                            <p className="text-[#D4F63D] text-[10px] font-black uppercase tracking-[0.2em]">Motorista Elite</p>
                        </div>
                        <p className="text-gray-500 text-xs font-bold opacity-60">{userEmail}</p>
                    </div>
                </div>

                {/* Quick Stats Grid */}
                <div className="grid grid-cols-2 gap-3 mt-8">
                    <div className="bg-[#1C1C1E] rounded-[2rem] p-5 relative overflow-hidden border border-white/5 active:scale-[0.98] transition-all group">
                        <span className="material-symbols-outlined absolute right-2 top-2 text-5xl text-[#D4F63D] opacity-10 group-hover:opacity-20 transition-opacity">payments</span>
                        <div className="relative z-10">
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-[#D4F63D]">
                                    <span className="material-symbols-outlined text-sm">attach_money</span>
                                </div>
                                <span className="text-[10px] font-bold text-[#D4F63D] bg-[#D4F63D]/10 px-2 py-0.5 rounded-full">+12%</span>
                            </div>
                            <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">Ganhos Hoje</p>
                            <p className="text-2xl font-bold text-white mt-1">R$ 245</p>
                        </div>
                    </div>
                    <div className="bg-[#1C1C1E] rounded-[2rem] p-5 relative overflow-hidden border border-white/5 active:scale-[0.98] transition-all group">
                        <span className="material-symbols-outlined absolute right-2 top-2 text-5xl text-yellow-400 opacity-10 group-hover:opacity-20 transition-opacity fill-1">star</span>
                        <div className="relative z-10">
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-yellow-500">
                                    <span className="material-symbols-outlined text-sm fill-1">star</span>
                                </div>
                                <span className="text-[10px] font-bold text-gray-300 bg-white/10 px-2 py-0.5 rounded-full">Elite</span>
                            </div>
                            <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">Nota Geral</p>
                            <p className="text-2xl font-bold text-white mt-1">4.98</p>
                        </div>
                    </div>
                </div>

                {/* Configurations Section */}
                <div className="mt-8">
                    <h2 className="text-xs font-bold text-gray-500 mb-4 px-2 uppercase tracking-widest opacity-80">Configurações</h2>
                    <div className="grid grid-cols-2 gap-3 mb-3">
                        <button
                            onClick={() => navigate('/tools/permissions')}
                            className="bg-[#1C1C1E] p-4 rounded-[1.5rem] flex flex-col items-start gap-3 border border-white/5 hover:bg-white/5 transition-all text-left group"
                        >
                            <div className="w-10 h-10 rounded-2xl bg-white/5 flex items-center justify-center text-[#D4F63D] group-hover:scale-110 transition-transform shadow-lg">
                                <span className="material-symbols-outlined">tune</span>
                            </div>
                            <div>
                                <span className="block font-semibold text-sm text-gray-200">Copiloto</span>
                                <span className="text-[10px] text-gray-500">Ajustes e Permissões</span>
                            </div>
                        </button>
                        <button
                            onClick={() => navigate('/tools/profit-zones')}
                            className="bg-[#1C1C1E] p-4 rounded-[1.5rem] flex flex-col items-start gap-3 border border-white/5 hover:bg-white/5 transition-all text-left group"
                        >
                            <div className="w-10 h-10 rounded-2xl bg-white/5 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform shadow-lg">
                                <span className="material-symbols-outlined">map</span>
                            </div>
                            <div>
                                <span className="block font-semibold text-sm text-gray-200">Zonas Quentes</span>
                                <span className="text-[10px] text-gray-500">Mapa real</span>
                            </div>
                        </button>
                    </div>

                    <div className="bg-[#1C1C1E] rounded-[1.5rem] p-2 pr-4 flex items-center justify-between border border-white/5">
                        <div className="flex items-center gap-4 p-2">
                            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-300">
                                <span className="material-symbols-outlined">notifications</span>
                            </div>
                            <div className="text-left">
                                <span className="block font-medium text-sm text-gray-200">Notificações</span>
                                <span className="text-[10px] text-gray-500">Alertas ativos</span>
                            </div>
                        </div>
                        <div className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" className="sr-only peer" defaultChecked />
                            <div className="w-10 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#D4F63D]"></div>
                        </div>
                    </div>
                </div>

                {/* Account Section */}
                <div className="mt-8">
                    <h2 className="text-xs font-bold text-gray-500 mb-4 px-2 uppercase tracking-widest opacity-80">Conta</h2>
                    <button
                        onClick={() => navigate('/plans')}
                        className="w-full relative overflow-hidden rounded-[1.5rem] p-[1px] group mb-3 shadow-lg active:scale-[0.98] transition-transform"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-[#D4F63D]/30 via-white/10 to-transparent opacity-50 group-hover:opacity-100 transition-opacity"></div>
                        <div className="relative bg-[#1C1C1E] rounded-[23px] p-4 flex items-center justify-between border border-white/5">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-gray-800 to-black border border-white/10 flex items-center justify-center text-[#D4F63D]">
                                    <span className="material-symbols-outlined fill-1">diamond</span>
                                </div>
                                <div className="text-left">
                                    <h3 className="font-bold text-white">Premium</h3>
                                    <p className="text-[10px] text-gray-400">Desbloqueie tudo</p>
                                </div>
                            </div>
                            <div className="w-8 h-8 rounded-full bg-[#D4F63D] flex items-center justify-center text-black group-hover:translate-x-1 transition-transform">
                                <span className="material-symbols-outlined text-sm">arrow_forward</span>
                            </div>
                        </div>
                    </button>

                    <button
                        onClick={() => navigate('/edit-profile')}
                        className="w-full bg-[#1C1C1E] rounded-[1.5rem] p-4 flex items-center justify-between border border-white/5 hover:border-[#D4F63D]/30 transition-all mb-8 group active:scale-[0.98]"
                    >
                        <div className="flex items-center gap-4 text-left">
                            <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-gray-400 group-hover:text-[#D4F63D] transition-colors">
                                <span className="material-symbols-outlined text-[24px]">manage_accounts</span>
                            </div>
                            <div className="text-left">
                                <h3 className="font-black text-sm text-white uppercase tracking-wider">Editar Perfil</h3>
                                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{carModel || 'Dados e veículo'}</p>
                            </div>
                        </div>
                        <span className="material-symbols-outlined text-gray-600 group-hover:text-[#D4F63D] group-hover:translate-x-1 transition-all">chevron_right</span>
                    </button>

                    <button
                        onClick={() => {
                            localStorage.removeItem('hasSeenWelcome');
                            navigate('/', { replace: true });
                        }}
                        className="w-full py-4 rounded-[1.5rem] border border-red-500/30 text-red-500 font-semibold text-sm flex items-center justify-center gap-2 hover:bg-red-500/10 active:scale-[0.98] transition-all"
                    >
                        <span className="material-symbols-outlined text-[20px]">logout</span>
                        Sair da Conta
                    </button>
                    <div className="text-center mt-8 opacity-40">
                        <p className="text-[10px] font-mono tracking-wide mt-2">v2.4.0 • Build 2024</p>
                    </div>
                </div>
            </div>
        </div>
    );
};
