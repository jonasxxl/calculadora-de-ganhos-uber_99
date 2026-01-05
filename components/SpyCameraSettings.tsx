
import React, { useState, useEffect } from 'react';
import {
    ArrowLeftIcon, SdCardIcon, PhoneIcon,
    VideoIcon, EyeOffIcon, CheckCircleIcon, SolidCheckCircleIcon,
    CameraIcon, ClockIcon, CalendarIcon
} from './icons';

interface SpyCameraSettingsProps {
    onBack: () => void;
}

const StorageOption: React.FC<{
    icon: React.ReactNode;
    title: string;
    subtitle: string;
    isSelected: boolean;
    onClick: () => void;
}> = ({ icon, title, subtitle, isSelected, onClick }) => (
    <div
        onClick={onClick}
        className={`group relative flex items-center gap-4 p-4 rounded-2xl border transition-all duration-300 cursor-pointer overflow-hidden ${isSelected
            ? 'bg-[#FFB020]/10 border-[#FFB020] shadow-[0_0_20px_-5px_rgba(255,176,32,0.3)]'
            : 'bg-white dark:bg-[#111111] border-gray-100 dark:border-white/5 hover:border-[#FFB020]/30 hover:bg-gray-50 dark:hover:bg-[#1A1A1A]'
            }`}
    >
        {/* Animated Background Highlight */}
        {isSelected && (
            <div className="absolute inset-0 bg-gradient-to-r from-[#FFB020]/0 via-[#FFB020]/5 to-[#FFB020]/0 translate-x-[-100%] animate-[shimmer_2s_infinite]"></div>
        )}

        <div className={`relative z-10 p-3 rounded-full transition-all duration-300 ${isSelected
            ? 'bg-[#FFB020] text-black scale-110 shadow-lg'
            : 'bg-gray-100 dark:bg-[#1A1A1A] text-gray-500 dark:text-gray-400 group-hover:scale-105'
            }`}>
            {icon}
        </div>
        <div className="flex-1 relative z-10">
            <h3 className={`font-bold transition-colors ${isSelected ? 'text-brand-primary-text' : 'text-gray-600 dark:text-gray-400'}`}>{title}</h3>
            <p className="text-xs text-gray-400 dark:text-gray-500">{subtitle}</p>
        </div>
        <div className={`absolute top-4 right-4 transition-all duration-300 ${isSelected ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}>
            <SolidCheckCircleIcon className="w-6 h-6 text-[#FFB020]" />
        </div>
    </div>
);

const ToggleSwitch: React.FC<{ enabled: boolean; onChange: (enabled: boolean) => void; }> = ({ enabled, onChange }) => (
    <button
        type="button"
        onClick={() => onChange(!enabled)}
        className={`${enabled ? 'bg-[#22C55E]' : 'bg-gray-200 dark:bg-gray-800'} relative inline-flex h-7 w-12 items-center rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#22C55E]/50 focus:ring-offset-2 focus:ring-offset-brand-card shadow-inner`}
    >
        <span
            className={`${enabled ? 'translate-x-6 bg-white scale-110' : 'translate-x-1 bg-white scale-90'} inline-block h-5 w-5 transform rounded-full transition-transform duration-300 shadow-md`}
        />
    </button>
);

export const SpyCameraSettings: React.FC<SpyCameraSettingsProps> = ({ onBack }) => {
    const [storageLocation, setStorageLocation] = useState<'internal' | 'sd'>('internal');
    const [videoQuality, setVideoQuality] = useState<'720p' | '1080p'>('720p');
    const [screenBlackout, setScreenBlackout] = useState(true);
    const [cameraLens, setCameraLens] = useState<'front' | 'rear'>('rear');
    const [recordingLimit, setRecordingLimit] = useState<'10m' | '30m' | '1h' | 'off'>('30m');
    const [showGallery, setShowGallery] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    const handleSave = () => {
        setIsSaving(true);
        setTimeout(() => {
            setIsSaving(false);
            onBack();
        }, 1500);
    };

    if (showGallery) {
        const days = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
        const today = new Date().getDay();

        return (
            <div className="bg-brand-bg min-h-screen font-sans text-brand-primary-text animate-fade-in pb-32">
                <div className="sticky top-0 z-30 bg-brand-bg/95 backdrop-blur-xl px-6 pt-6 pb-4 border-b border-brand-border/50 transition-all">
                    <div className="flex items-center gap-3">
                        <button onClick={() => setShowGallery(false)} className="p-3 bg-brand-card rounded-full shadow-sm hover:bg-brand-bg transition-colors text-brand-primary-text border border-brand-border group">
                            <ArrowLeftIcon className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                        </button>
                        <div>
                            <h1 className="text-xl font-black tracking-tight text-brand-primary-text">Galeria de Gravações</h1>
                            <p className="text-xs text-brand-secondary-text font-medium">Organizado por dia</p>
                        </div>
                    </div>
                </div>

                <main className="px-5 py-6 space-y-4">
                    {days.map((day, index) => {
                        const isToday = index === today;
                        const count = Math.floor(Math.random() * 5); // Mock data
                        return (
                            <button key={day} className={`w-full text-left p-5 rounded-2xl border transition-all active:scale-[0.98] flex items-center justify-between ${isToday
                                ? 'bg-[#FFB020]/10 border-[#FFB020] shadow-[0_4px_20px_-5px_rgba(255,176,32,0.2)]'
                                : 'bg-brand-card border-brand-border hover:bg-white/5'
                                }`}>
                                <div className="flex items-center gap-4">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isToday ? 'bg-[#FFB020] text-black' : 'bg-white/5 text-gray-400'
                                        }`}>
                                        <CalendarIcon className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <span className={`block font-bold text-sm ${isToday ? 'text-white' : 'text-gray-400'}`}>
                                            {day} {isToday && <span className="text-[10px] bg-[#FFB020] text-black px-1.5 py-0.5 rounded ml-2 font-black">HOJE</span>}
                                        </span>
                                        <span className="text-[11px] text-gray-500">{count} gravações salvas</span>
                                    </div>
                                </div>
                                <div className="w-8 h-8 rounded-full bg-black/20 flex items-center justify-center">
                                    <span className="material-symbols-outlined text-gray-400 text-sm">{'>'}</span>
                                </div>
                            </button>
                        );
                    })}
                </main>
            </div>
        );
    }

    return (
        <div className="bg-brand-bg min-h-screen font-sans text-brand-primary-text animate-fade-in pb-32">
            {/* Header */}
            <div className="sticky top-0 z-30 bg-brand-bg/95 backdrop-blur-xl px-6 pt-6 pb-4 border-b border-brand-border/50 transition-all">
                <div className="flex items-center gap-3">
                    <button onClick={onBack} className="p-3 bg-brand-card rounded-full shadow-sm hover:bg-brand-bg transition-colors text-brand-primary-text border border-brand-border group">
                        <ArrowLeftIcon className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                    </button>
                    <div>
                        <h1 className="text-2xl font-black tracking-tight text-brand-primary-text flex items-center gap-2">
                            Câmera Secreta
                            <span className="flex h-2 w-2 relative">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                            </span>
                        </h1>
                        <p className="text-xs text-brand-secondary-text font-medium">Setup de Segurança Pro</p>
                    </div>
                </div>
            </div>

            <main className="px-6 py-6 space-y-8">
                {/* Tech Lens Hero Animation */}
                <div className="relative group">
                    <div className="absolute inset-0 bg-[#FFB020]/10 blur-[60px] rounded-full opacity-20 animate-pulse"></div>
                    <div className="bg-[#050505] border border-gray-800 rounded-[40px] p-8 text-center relative overflow-hidden shadow-2xl">
                        {/* Background Grid Pattern */}
                        <div className="absolute inset-0 opacity-10"
                            style={{ backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
                        </div>

                        {/* Animated Lens */}
                        <div className="relative z-10 w-28 h-28 mx-auto mb-6">
                            {/* Outer Ring */}
                            <div className="absolute inset-0 rounded-full border border-gray-700 bg-gray-900 shadow-[inset_0_0_20px_rgba(0,0,0,1)]"></div>
                            {/* Pulse Ring */}
                            <div className="absolute -inset-2 rounded-full border border-[#FFB020]/20 opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-opacity"></div>

                            {/* Inner Lens */}
                            <div className="absolute inset-4 rounded-full bg-black border border-gray-600 flex items-center justify-center overflow-hidden shadow-inner">
                                {/* Lens Reflection */}
                                <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-white/10 to-transparent rounded-full transform rotate-45 scale-150"></div>
                                <div className="absolute top-2 right-4 w-4 h-2 bg-white/20 rounded-full blur-[2px] transform -rotate-45"></div>

                                <VideoIcon className="w-10 h-10 text-[#FFB020] drop-shadow-[0_0_10px_rgba(255,176,32,0.8)] relative z-10" />
                            </div>

                            {/* REC Indicator */}
                            <div className="absolute -top-2 -right-2 bg-red-500/10 border border-red-500/30 backdrop-blur-md px-2 py-0.5 rounded text-[8px] font-black text-red-500 tracking-widest flex items-center gap-1">
                                <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></div>
                                REC
                            </div>
                        </div>

                        <h2 className="text-xl font-bold text-white mb-1">Modo Sentinela</h2>
                        <p className="text-xs text-gray-400 max-w-[200px] mx-auto leading-relaxed">
                            O sistema gravará discretamente em segundo plano enquanto você dirige.
                        </p>
                    </div>
                </div>

                {/* Storage Selection */}
                <div className="animate-slide-up" style={{ animationDelay: '100ms' }}>
                    <h3 className="text-xs font-black text-brand-secondary-text uppercase tracking-[0.2em] mb-4 px-1 flex items-center gap-2">
                        <span className="w-1 h-1 bg-[#FFB020] rounded-full"></span>
                        Destino dos Arquivos
                    </h3>
                    <div className="space-y-3">
                        <StorageOption
                            icon={<PhoneIcon className="w-5 h-5" />}
                            title="Memória Interna"
                            subtitle="Rápido, mas ocupa espaço do celular"
                            isSelected={storageLocation === 'internal'}
                            onClick={() => setStorageLocation('internal')}
                        />
                        <StorageOption
                            icon={<SdCardIcon className="w-5 h-5" />}
                            title="Cartão SD Externo"
                            subtitle="Recomendado para vídeos longos"
                            isSelected={storageLocation === 'sd'}
                            onClick={() => setStorageLocation('sd')}
                        />
                    </div>
                </div>

                {/* Recording Settings */}
                <div className="animate-slide-up" style={{ animationDelay: '200ms' }}>
                    <h3 className="text-xs font-black text-brand-secondary-text uppercase tracking-[0.2em] mb-4 px-1 flex items-center gap-2">
                        <span className="w-1 h-1 bg-[#FFB020] rounded-full"></span>
                        Parâmetros
                    </h3>
                    <div className="bg-brand-card rounded-[24px] border border-brand-border divide-y divide-brand-border overflow-hidden shadow-sm">

                        {/* Blackout Toggle */}
                        <div className="p-5 flex items-center justify-between hover:bg-brand-bg/50 transition-colors">
                            <div className="flex items-center gap-4">
                                <div className="bg-brand-bg p-2.5 rounded-xl text-brand-primary-text shadow-sm border border-brand-border">
                                    <EyeOffIcon className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="font-bold text-sm text-brand-primary-text">Modo Stealth (Tela Preta)</p>
                                    <p className="text-[11px] text-brand-secondary-text">Simula tela desligada para discrição</p>
                                </div>
                            </div>
                            <ToggleSwitch enabled={screenBlackout} onChange={setScreenBlackout} />
                        </div>

                        {/* Quality Selector */}
                        <div className="p-5 flex items-center justify-between hover:bg-brand-bg/50 transition-colors">
                            <div className="flex items-center gap-4">
                                <div className="bg-brand-bg p-2.5 rounded-xl text-brand-primary-text shadow-sm border border-brand-border flex items-center justify-center font-black text-[10px] w-10 h-10">
                                    HD
                                </div>
                                <div>
                                    <p className="font-bold text-sm text-brand-primary-text">Qualidade de Captura</p>
                                    <p className="text-[11px] text-brand-secondary-text">1080p usa +150MB a cada 10min</p>
                                </div>
                            </div>

                            {/* Custom Segmented Control */}
                            <div className="flex bg-brand-bg rounded-xl p-1 gap-1 border border-brand-border">
                                {['720p', '1080p'].map((quality) => (
                                    <button
                                        key={quality}
                                        onClick={() => setVideoQuality(quality as any)}
                                        className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all duration-300 ${videoQuality === quality
                                            ? 'bg-brand-card text-[#FFB020] shadow-sm ring-1 ring-[#FFB020]/20'
                                            : 'text-brand-secondary-text hover:text-brand-primary-text'
                                            }`}
                                    >
                                        {quality}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Floating Action Button */}
            <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-brand-bg via-brand-bg to-transparent z-40 pointer-events-none">
                <button
                    onClick={handleSave}
                    disabled={isSaving}
                    className="pointer-events-auto w-full bg-[#FFB020] text-black font-black py-4 rounded-2xl shadow-[0_10px_30px_-5px_rgba(255,176,32,0.4)] hover:bg-[#F59E0B] transition-all transform active:scale-[0.98] uppercase tracking-widest text-sm flex items-center justify-center gap-3"
                >
                    {isSaving ? (
                        <>
                            <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                            Aplicando...
                        </>
                    ) : (
                        <>
                            <CheckCircleIcon className="w-5 h-5" />
                            Ativar Configurações
                        </>
                    )}
                </button>
            </div>
        </div>
    );
};
