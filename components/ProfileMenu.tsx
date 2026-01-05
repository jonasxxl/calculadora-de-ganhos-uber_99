import React, { useState } from 'react';
import {
    ArrowLeft, Star, Receipt, Bot, Bell,
    Sun, Moon, Globe, HelpCircle, MessageCircle,
    LogOut, Map, Phone, Rocket,
    Battery, TrendingUp
} from 'lucide-react';
import { ProfileManagerPopup } from './ProfileManagerPopup';

interface ProfileMenuProps {
    onBack: () => void;
    navigateTo: (view: 'profitZones' | 'cherryPickerSettings' | 'permissionsSettings') => void;
    isDarkMode: boolean;
    onToggleDarkMode: () => void;
    userName: string;
    onUpdateName: (name: string) => void;
    userPhoto: string;
    onUpdatePhoto: (photo: string) => void;
}

interface SimpleModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    content: React.ReactNode;
    confirmAction?: () => void;
    confirmText?: string;
}

const SimpleModal: React.FC<SimpleModalProps> = ({ isOpen, onClose, title, content, confirmAction, confirmText }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[70] flex items-center justify-center p-4 animate-fade-in" onClick={onClose}>
            <div className="bg-[#1A1A1A] w-full max-w-sm rounded-[32px] p-6 shadow-2xl border border-white/10" onClick={e => e.stopPropagation()}>
                <h2 className="text-xl font-bold text-white mb-6 text-center">{title}</h2>
                <div className="text-gray-300 text-sm leading-relaxed mb-8">
                    {content}
                </div>
                <div className="flex gap-3">
                    {confirmAction ? (
                        <>
                            <button
                                onClick={onClose}
                                className="flex-1 py-3 rounded-2xl bg-white/5 text-gray-300 font-bold hover:bg-white/10 transition-colors"
                            >
                                Cancelar
                            </button>
                            <button
                                onClick={() => {
                                    confirmAction();
                                    onClose();
                                }}
                                className="flex-1 py-3 rounded-2xl bg-red-600 text-white font-bold shadow-lg hover:bg-red-700 transition-colors"
                            >
                                {confirmText}
                            </button>
                        </>
                    ) : (
                        <button
                            onClick={onClose}
                            className="w-full py-3.5 rounded-2xl bg-[#7000FF] text-white font-bold shadow-lg hover:bg-[#6000E0] transition-transform uppercase tracking-wider text-xs"
                        >
                            Entendi
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}

const ToggleSwitch: React.FC<{ enabled: boolean; onChange: () => void; }> = ({ enabled, onChange }) => (
    <button
        type="button"
        onClick={(e) => {
            e.stopPropagation();
            onChange();
        }}
        className={`${enabled ? 'bg-[#7000FF]' : 'bg-black/10'} relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none border border-black/5`}
    >
        <span className={`${enabled ? 'translate-x-6 bg-white' : 'translate-x-1 bg-gray-400'} inline-block h-4 w-4 transform rounded-full transition-transform shadow-sm`} />
    </button>
);

const MenuItem: React.FC<{ icon: React.ReactNode; text: string; action?: React.ReactNode; onClick?: () => void; }> = ({ icon, text, action, onClick }) => (
    <button onClick={onClick} className="w-full flex items-center gap-4 px-2 py-3 text-left hover:bg-black/5 rounded-2xl transition-colors group">
        <div className="w-8 h-8 shrink-0 flex items-center justify-center rounded-full bg-black/5 text-gray-500 group-hover:text-black transition-colors">
            {React.isValidElement(icon) ? React.cloneElement(icon as React.ReactElement, { className: "w-4 h-4" }) : icon}
        </div>
        <span className="flex-grow text-black/80 font-medium text-sm group-hover:text-black transition-colors">{text}</span>
        {action && <div>{action}</div>}
    </button>
);

const PremiumFeature = ({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) => (
    <div className="flex items-start gap-4 p-4 bg-white/50 rounded-2xl border border-white/20">
        <div className="bg-[#7000FF]/10 text-[#7000FF] p-2.5 rounded-xl shrink-0">
            {icon}
        </div>
        <div>
            <h4 className="font-bold text-black text-sm">{title}</h4>
            <p className="text-xs text-black/60 leading-tight mt-1">{desc}</p>
        </div>
    </div>
);

export const ProfileMenu: React.FC<ProfileMenuProps> = ({ onBack, navigateTo, isDarkMode, onToggleDarkMode, userName, onUpdateName, userPhoto, onUpdatePhoto }) => {
    const [isManagerOpen, setIsManagerOpen] = useState(false);
    const [modalData, setModalData] = useState<{ title: string, content: React.ReactNode, confirmAction?: () => void, confirmText?: string } | null>(null);

    const [userData, setUserData] = useState({
        name: userName,
        email: "carlos.alberto@gigadriver.com",
        phone: "(11) 99999-9999",
        profileImage: userPhoto,
        coverImage: null as string | null
    });

    React.useEffect(() => {
        setUserData(prev => ({
            ...prev,
            name: userName,
            profileImage: userPhoto
        }));
    }, [userName, userPhoto]);

    const handleSaveProfile = (data: { name: string; email: string; phone: string; profileImage: string | null; coverImage: string | null }) => {
        setUserData(prev => ({ ...prev, ...data }));
        onUpdateName(data.name);
        if (data.profileImage) {
            onUpdatePhoto(data.profileImage);
        }
    };

    const openModal = (title: string, content: React.ReactNode, confirmAction?: () => void, confirmText?: string) => {
        setModalData({ title, content, confirmAction, confirmText });
    };

    const handleLogout = () => {
        openModal(
            "Sair da Conta",
            "Tem certeza que deseja sair? Suas configurações locais serão mantidas.",
            () => { window.location.reload(); },
            "Sair"
        );
    };

    const openPremiumDetails = () => {
        const content = (
            <div className="space-y-4">
                <div className="text-center mb-6">
                    <p className="text-[#7000FF] font-black uppercase tracking-widest text-xs mb-1">Status da Conta</p>
                    <div className="inline-flex items-center gap-2 bg-[#7000FF]/10 px-4 py-1 rounded-full border border-[#7000FF]/20">
                        <span className="w-2 h-2 bg-[#7000FF] rounded-full animate-pulse"></span>
                        <span className="font-bold text-[#7000FF]">PRO ATIVO</span>
                    </div>
                </div>
                <PremiumFeature icon={<Rocket className="w-5 h-5" />} title="Velocidade Supersônica" desc="Nosso motor de IA V3 processa prints em menos de 0.5s." />
                <PremiumFeature icon={<TrendingUp className="w-5 h-5" />} title="Popup Instantâneo" desc="Janela flutuante nativa otimizada para aparecer instantaneamente." />
                <PremiumFeature icon={<Battery className="w-5 h-5" />} title="Ultra Leve & Econômico" desc="Consumo de RAM e Bateria reduzido em 40%." />
            </div>
        );
        openModal("Vetor TURBO", content);
    };

    return (
        <div
            className="min-h-screen font-sans pb-24 animate-fade-in relative overflow-x-hidden"
            style={{
                background: 'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)'
            }}
        >
            {/* The specific Nike-like gradient overlay */}
            <div
                className="absolute inset-0 z-0"
                style={{
                    background: 'linear-gradient(160deg, #6EF1C8 0%, #A29BFE 100%)'
                }}
            ></div>

            {/* Header Content */}
            <div className="relative z-10 flex flex-col items-center pt-16 pb-8">
                {/* Back Button */}
                <button onClick={onBack} className="absolute top-6 left-6 p-2 text-black/70 hover:text-black transition-colors">
                    <ArrowLeft className="w-6 h-6" />
                </button>

                {/* Avatar Section */}
                <div className="relative mb-4">
                    <div className="w-32 h-32 rounded-full p-[4px] bg-white/30 backdrop-blur-md shadow-xl">
                        <img src={userData.profileImage} alt="Profile" className="w-full h-full rounded-full object-cover border-4 border-white" />
                    </div>
                    <div className="absolute bottom-1 right-1 bg-black text-white text-[10px] font-black px-2 py-0.5 rounded-full border-2 border-white shadow-lg">
                        PRO
                    </div>
                </div>

                {/* Name & Badge */}
                <h1 className="text-3xl font-bold text-black mb-3 tracking-tight drop-shadow-sm">{userData.name}</h1>
                <div className="px-5 py-2 bg-black/5 backdrop-blur-md rounded-full border border-black/5 shadow-sm">
                    <span className="text-black/80 text-xs font-bold tracking-widest uppercase">MOTORISTA PREMIUM</span>
                </div>
            </div>

            {/* Content Area */}
            <div className="relative z-10 px-6">
                <div className="flex justify-center mb-8">
                    <button onClick={() => setIsManagerOpen(true)} className="bg-black text-white px-8 py-3 rounded-full font-bold text-sm shadow-xl hover:scale-105 transition-transform">
                        Gerenciar Perfil
                    </button>
                </div>

                <div className="space-y-6">
                    <div className="bg-white/40 backdrop-blur-md p-5 rounded-[24px] shadow-sm border border-white/40">
                        <h3 className="text-[10px] font-bold text-black/50 uppercase tracking-widest mb-2 ml-1">Minha Assinatura</h3>
                        <div className="space-y-1">
                            <MenuItem icon={<Star />} text="Detalhes do Plano Premium" onClick={openPremiumDetails} />
                            <MenuItem icon={<Receipt />} text="Faturas e Pagamentos" onClick={() => openModal("Faturas", "Todas as suas faturas estão em dia.")} />
                        </div>
                    </div>

                    <div className="bg-white/40 backdrop-blur-md p-5 rounded-[24px] shadow-sm border border-white/40">
                        <h3 className="text-[10px] font-bold text-black/50 uppercase tracking-widest mb-2 ml-1">Configurações</h3>
                        <div className="space-y-1">
                            <MenuItem icon={<Bot />} text="Ajustes do Copilot" onClick={() => navigateTo('permissionsSettings')} />
                            <MenuItem icon={<Map />} text="Zonas de Lucro" onClick={() => navigateTo('profitZones')} />
                            <MenuItem icon={isDarkMode ? <Moon /> : <Sun />} text="Modo Escuro" action={<ToggleSwitch enabled={isDarkMode} onChange={onToggleDarkMode} />} onClick={onToggleDarkMode} />
                            <MenuItem icon={<Bell />} text="Preferências de Alerta" onClick={() => navigateTo('permissionsSettings')} />
                            <MenuItem icon={<Globe />} text="Idioma" action={<span className="text-[10px] font-bold bg-black/10 px-2 py-0.5 rounded text-black/60">PT-BR</span>} onClick={() => openModal("Idioma", "Apenas Português (Brasil).")} />
                        </div>
                    </div>

                    <div className="bg-white/40 backdrop-blur-md p-5 rounded-[24px] shadow-sm border border-white/40">
                        <h3 className="text-[10px] font-bold text-black/50 uppercase tracking-widest mb-2 ml-1">Suporte</h3>
                        <div className="space-y-1">
                            <MenuItem icon={<HelpCircle />} text="Central de Ajuda" onClick={() => openModal("Ajuda", "help.gigadriver.com")} />
                            <MenuItem icon={<MessageCircle />} text="Falar com Suporte" onClick={() => openModal("Contato", "WhatsApp: (11) 99999-9999")} />
                        </div>
                    </div>

                    <div className="pt-4 pb-8">
                        <button onClick={handleLogout} className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl border border-red-500/20 text-red-600 font-bold hover:bg-red-500/10 transition-colors">
                            <LogOut className="w-5 h-5" />
                            Sair da Conta
                        </button>
                        <p className="text-center text-xs text-black/40 mt-6">Versão 2.4.0 (Build 2025)</p>
                    </div>
                </div>
            </div>

            <ProfileManagerPopup isOpen={isManagerOpen} onClose={() => setIsManagerOpen(false)} initialData={userData} onSave={handleSaveProfile} />
            <SimpleModal isOpen={!!modalData} onClose={() => setModalData(null)} title={modalData?.title || ''} content={modalData?.content} confirmAction={modalData?.confirmAction} confirmText={modalData?.confirmText} />
        </div>
    );
};
