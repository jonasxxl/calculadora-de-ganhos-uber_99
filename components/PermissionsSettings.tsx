import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Capacitor } from '@capacitor/core';
import { App } from '@capacitor/app';
import Permissions, { checkAllPermissions, requestAppPermissions, openSettings, openAccessibilitySettings, openOverlaySettings, openBatterySettings } from '../services/permissions';
import { KaduLogo } from './icons';

interface PermissionsSettingsProps {
    onBack: () => void;
}

export const PermissionsSettings = ({ onBack }: PermissionsSettingsProps) => {
    const navigate = useNavigate();
    const [permissions, setPermissions] = useState({
        accessibility: false,
        overlay: false,
        location: false,
        battery: false,
        notifications: false,
        microphone: false,
        camera: false
    });

    // Check permissions on load
    const checkCurrentPermissions = async () => {
        if (!Capacitor.isNativePlatform()) {
            // Web Mock - Não ativa nada por padrão para evitar confusão no desenvolvimento
            setPermissions(prev => ({ ...prev }));
            return;
        }

        try {
            // Importa o plugin dinamicamente
            const NativeSettings = (await import('../services/nativeSettings')).default;

            // Verifica Sobreposição
            const overlayResult = await NativeSettings.checkOverlayPermission();

            // Verifica Bateria
            const batteryResult = await NativeSettings.checkBatteryOptimization();

            // Verifica Acessibilidade (Novo método)
            const accessibilityResult = await NativeSettings.checkAccessibilityPermission();

            // Verifica Notificações (Novo método)
            const notificationResult = await NativeSettings.checkNotificationPermission();

            // Verifica Localização (Via Plugin Padrão)
            const locationResult = await Permissions.checkPermissions();

            setPermissions(prev => ({
                ...prev,
                overlay: overlayResult.granted,
                battery: batteryResult.granted,
                accessibility: accessibilityResult.granted,
                notifications: notificationResult.granted,
                location: locationResult.location,
                // Para câmera e microfone, podemos manter a lógica padrão ou adicionar checagem específica
                // camera: ..., 
                // microphone: ...
            }));

        } catch (error) {
            console.error('Error checking permissions:', error);
        }
    };

    useEffect(() => {
        checkCurrentPermissions();

        // Check again when app resumes (coming back from settings)
        let listener: any;
        const setup = async () => {
            listener = await App.addListener('appStateChange', ({ isActive }) => {
                if (isActive) {
                    checkCurrentPermissions();
                }
            });
        };
        setup();

        return () => {
            if (listener) {
                listener.remove();
            }
        };
    }, []);

    const [cameraOptions, setCameraOptions] = useState({
        storage: 'internal',
        quality: '1080p',
        autoDelete: '7d',
        lens: 'rear',
        limit: '30m'
    });

    const [overlayOptions, setOverlayOptions] = useState({
        size: 'medium', // small, medium, large
        opacity: '100', // 50, 80, 100
    });

    const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({});

    const toggleExpand = (id: string) => {
        setExpandedItems(prev => ({ ...prev, [id]: !prev[id] }));
    };

    const [showFakeOverlay, setShowFakeOverlay] = useState(false);
    const [overlayMenuOpen, setOverlayMenuOpen] = useState(false);
    const [isCameraActive, setIsCameraActive] = useState(false);
    const [isCalculatorActive, setIsCalculatorActive] = useState(false);
    const [isHistoryActive, setIsHistoryActive] = useState(false);
    const [isVideoActive, setIsVideoActive] = useState(false);

    const [showGallery, setShowGallery] = useState(false);
    const [viewMode, setViewMode] = useState<'list' | 'slider' | 'calendar'>('slider');
    const [selectedDate, setSelectedDate] = useState(new Date());

    if (showGallery) {
        // Mock data for days with recordings
        const recordingsMap: { [key: string]: number } = {
            '2025-12-22': 5,
            '2025-12-20': 3,
            '2025-12-18': 8,
            '2025-12-15': 2
        };

        const formatDateKey = (date: Date) => date.toISOString().split('T')[0];

        // Generate last 30 days for list/slider
        const generateDays = () => {
            const days = [];
            for (let i = -15; i < 15; i++) {
                const d = new Date();
                d.setDate(d.getDate() + i);
                days.push(d);
            }
            return days.sort((a, b) => a.getTime() - b.getTime());
        };

        const daysList = generateDays();

        const toggleView = (mode: 'list' | 'slider' | 'calendar') => {
            setViewMode(mode);
        };

        return (
            <div className="bg-[#09090b] text-white min-h-screen antialiased selection:bg-[#c0fd3f]/30 selection:text-[#c0fd3f] overflow-x-hidden pb-32 animate-in fade-in duration-300">
                <header className="pt-8 px-6 pb-2 sticky top-0 z-40 bg-[#09090b]/80 backdrop-blur-md border-b border-white/5 space-y-4">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setShowGallery(false)}
                            className="w-10 h-10 rounded-2xl bg-[#1c1c1e] border border-white/5 flex items-center justify-center hover:bg-white/10 transition-all active:scale-95 group"
                        >
                            <span className="material-symbols-outlined text-gray-400 group-hover:text-white transition-colors">arrow_back</span>
                        </button>
                        <h1 className="text-xl font-black text-white uppercase tracking-tight">Galeria de Gravações</h1>
                    </div>

                    {/* View Switcher */}
                    <div className="flex bg-[#1c1c1e] p-1 rounded-xl border border-white/5">
                        <button
                            onClick={() => toggleView('list')}
                            className={`flex-1 py-2 rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${viewMode === 'list' ? 'bg-[#c0fd3f] text-black shadow-lg' : 'text-gray-500 hover:text-white'}`}
                        >
                            <span className="material-symbols-outlined text-[16px]">view_list</span>
                            Lista
                        </button>
                        <button
                            onClick={() => toggleView('slider')}
                            className={`flex-1 py-2 rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${viewMode === 'slider' ? 'bg-[#c0fd3f] text-black shadow-lg' : 'text-gray-500 hover:text-white'}`}
                        >
                            <span className="material-symbols-outlined text-[16px]">view_week</span>
                            Slider
                        </button>
                        <button
                            onClick={() => toggleView('calendar')}
                            className={`flex-1 py-2 rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${viewMode === 'calendar' ? 'bg-[#c0fd3f] text-black shadow-lg' : 'text-gray-500 hover:text-white'}`}
                        >
                            <span className="material-symbols-outlined text-[16px]">calendar_month</span>
                            Calendário
                        </button>
                    </div>
                </header>

                <div className="p-6">
                    {/* Date Header for Slider/List */}
                    {viewMode !== 'calendar' && (
                        <div className="text-center mb-6">
                            <h2 className="text-lg font-bold text-white capitalize">
                                {selectedDate.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}
                            </h2>
                        </div>
                    )}

                    {viewMode === 'list' && (
                        <div className="space-y-3">
                            {daysList.filter(d => d <= new Date()).reverse().slice(0, 10).map((date) => {
                                const dateKey = formatDateKey(date);
                                const count = recordingsMap[dateKey] || 0;
                                const isSelected = formatDateKey(selectedDate) === dateKey;
                                const isToday = formatDateKey(date) === formatDateKey(new Date());

                                return (
                                    <button
                                        key={date.toISOString()}
                                        onClick={() => setSelectedDate(date)}
                                        className={`w-full text-left p-5 rounded-[1.5rem] border transition-all active:scale-[0.98] flex items-center justify-between group ${isSelected
                                            ? 'bg-[#c0fd3f]/10 border-[#c0fd3f]/30 shadow-[0_0_20px_rgba(192,253,63,0.1)]'
                                            : 'bg-[#1c1c1e] border-white/5 hover:bg-white/5'
                                            }`}>
                                        <div className="flex items-center gap-4">
                                            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${isSelected ? 'bg-[#c0fd3f] text-black' : 'bg-white/5 text-gray-500 group-hover:text-white'
                                                }`}>
                                                <span className="material-symbols-outlined">calendar_today</span>
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-2">
                                                    <span className={`block font-black text-sm uppercase tracking-wider ${isSelected ? 'text-white' : 'text-gray-400 group-hover:text-gray-200'}`}>
                                                        {date.toLocaleDateString('pt-BR', { weekday: 'long' })}
                                                    </span>
                                                    {isToday && <span className="text-[9px] bg-[#c0fd3f] text-black px-1.5 py-0.5 rounded font-black uppercase tracking-widest">Hoje</span>}
                                                </div>
                                                <span className="text-[10px] text-gray-600 font-bold uppercase tracking-widest">
                                                    {date.toLocaleDateString('pt-BR')} • {count > 0 ? `${count} clipes` : 'Sem gravações'}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            {count > 0 && (
                                                <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)] animate-pulse"></div>
                                            )}
                                            <span className="material-symbols-outlined text-lg text-gray-600">chevron_right</span>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    )}

                    {viewMode === 'slider' && (
                        <div className="flex justify-center w-full">
                            <div className="flex gap-3 overflow-x-auto pb-6 pt-2 px-4 no-scrollbar snap-x snap-center max-w-full">
                                {daysList.map((date) => {
                                    const dateKey = formatDateKey(date);
                                    const count = recordingsMap[dateKey] || 0;
                                    const isSelected = formatDateKey(selectedDate) === dateKey;
                                    const dayName = date.toLocaleDateString('pt-BR', { weekday: 'narrow' }).toUpperCase().replace('.', '');

                                    return (
                                        <button
                                            key={date.toISOString()}
                                            onClick={() => setSelectedDate(date)}
                                            className={`flex-shrink-0 snap-center flex flex-col items-center justify-center w-[60px] h-[85px] rounded-[24px] transition-all duration-300 relative border ${isSelected
                                                ? 'bg-[#FFC107] text-black border-[#FFC107] shadow-[0_0_20px_rgba(255,193,7,0.3)] scale-110 z-10'
                                                : 'bg-[#1c1c1e] text-gray-400 border-white/5 hover:border-white/20'
                                                }`}
                                        >
                                            <span className="text-[10px] font-black uppercase opacity-60 mb-1">{dayName}</span>
                                            <span className={`text-xl font-black ${isSelected ? 'text-black' : 'text-white'}`}>
                                                {date.getDate()}
                                            </span>

                                            {/* Green Dot for Recordings */}
                                            {count > 0 && (
                                                <div className="absolute bottom-2 w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_5px_rgba(34,197,94,0.8)]"></div>
                                            )}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {viewMode === 'calendar' && (
                        <div className="bg-[#1c1c1e] rounded-[2rem] border border-white/5 p-4">
                            <div className="grid grid-cols-7 gap-2 text-center mb-2">
                                {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map(d => (
                                    <span key={d} className="text-[10px] font-black text-gray-500">{d}</span>
                                ))}
                            </div>
                            <div className="grid grid-cols-7 gap-y-4 gap-x-1">
                                {Array.from({ length: 30 }).map((_, i) => {
                                    const d = new Date();
                                    d.setDate(d.getDate() - 20 + i);
                                    const dateKey = formatDateKey(d);
                                    const count = recordingsMap[dateKey] || 0;
                                    const isSelected = formatDateKey(selectedDate) === dateKey;

                                    return (
                                        <button
                                            key={i}
                                            onClick={() => setSelectedDate(d)}
                                            className={`aspect-square rounded-full flex flex-col items-center justify-center relative transition-all ${isSelected
                                                ? 'bg-[#c0fd3f] text-black shadow-lg'
                                                : 'text-white hover:bg-white/5'
                                                }`}
                                        >
                                            <span className="text-xs font-bold">{d.getDate()}</span>
                                            {count > 0 && !isSelected && (
                                                <div className="absolute bottom-1 w-1 h-1 rounded-full bg-green-500"></div>
                                            )}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {/* Selected Date Details */}
                    <div className="mt-8 animate-in slide-in-from-bottom-4 duration-500">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-sm font-black text-white uppercase tracking-wider">Gravações do Dia</h3>
                            <span className="text-[10px] font-bold text-gray-500 bg-white/5 px-2 py-1 rounded-lg">
                                {recordingsMap[formatDateKey(selectedDate)] || 0} Arquivos
                            </span>
                        </div>

                        {(recordingsMap[formatDateKey(selectedDate)] || 0) > 0 ? (
                            <div className="grid grid-cols-2 gap-3">
                                {Array.from({ length: recordingsMap[formatDateKey(selectedDate)] || 0 }).map((_, i) => (
                                    <div key={i} className="aspect-video rounded-xl bg-[#000] border border-white/10 relative overflow-hidden group">
                                        <div className="absolute inset-0 flex items-center justify-center bg-white/5 group-hover:bg-white/10 transition-colors cursor-pointer">
                                            <span className="material-symbols-outlined text-white/50 group-hover:text-white transition-colors">play_circle</span>
                                        </div>
                                        <div className="absolute bottom-2 right-2 bg-black/60 px-1.5 py-0.5 rounded text-[8px] font-bold text-white backdrop-blur-sm">
                                            15:30
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center py-10 bg-[#1c1c1e] rounded-[2rem] border border-white/5 border-dashed">
                                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-3">
                                    <span className="material-symbols-outlined text-gray-600">videocam_off</span>
                                </div>
                                <p className="text-xs font-bold text-gray-500">Nenhuma gravação neste dia</p>
                            </div>
                        )}
                    </div>

                </div>
            </div>
        );
    }

    const togglePermission = async (key: keyof typeof permissions) => {
        // If web, just toggle for demo
        if (!Capacitor.isNativePlatform()) {
            const newValue = !permissions[key];
            setPermissions(prev => ({ ...prev, [key]: newValue }));

            // Sync with overlay states
            if (key === 'camera') {
                setIsCameraActive(newValue);
                if (newValue) {
                    setShowFakeOverlay(true);
                    setOverlayMenuOpen(true);
                }
            }
            return;
        }

        try {
            // Importa o plugin dinamicamente
            const NativeSettings = (await import('../services/nativeSettings')).default;

            // Abre a configuração específica para cada permissão
            switch (key) {
                case 'accessibility':
                    await NativeSettings.openAccessibilitySettings();
                    break;

                case 'overlay':
                    await NativeSettings.openOverlaySettings();
                    break;

                case 'location':
                    await NativeSettings.openLocationSettings();
                    break;

                case 'battery':
                    await NativeSettings.openBatteryOptimizationSettings();
                    break;

                case 'notifications':
                    await NativeSettings.openNotificationSettings();
                    break;

                case 'microphone':
                case 'camera':
                    // Para câmera e microfone, abre as configurações gerais do app
                    await NativeSettings.openAppSettings();
                    break;

                default:
                    await NativeSettings.openAppSettings();
            }

            // Após o usuário voltar, verifica as permissões novamente
            // Delay para dar tempo do usuário ativar a permissão
            setTimeout(checkCurrentPermissions, 1000);

        } catch (error) {
            console.error('Erro ao abrir configurações:', error);
            // Fallback: tenta abrir configurações gerais
            try {
                const NativeSettings = (await import('../services/nativeSettings')).default;
                await NativeSettings.openAppSettings();
            } catch (fallbackError) {
                console.error('Erro no fallback:', fallbackError);
            }
        }
    };

    const PermissionItem = ({
        id,
        icon,
        title,
        description,
        checked,
        onChange,
        critical = false,
        children
    }: {
        id: string,
        icon: string,
        title: string,
        description: string,
        checked: boolean,
        onChange: () => void,
        critical?: boolean,
        children?: React.ReactNode
    }) => {
        const isExpanded = expandedItems[id];
        const hasChildren = !!children;

        return (
            <div className="flex flex-col gap-2">
                <div
                    className={`group relative overflow-hidden rounded-[2.5rem] bg-[#121214] border ${critical && !checked ? 'border-red-500/30' : 'border-white/5'} ${hasChildren ? 'cursor-pointer hover:border-white/10' : ''} transition-all duration-300 p-1.5 pr-6 shadow-lg`}
                    onClick={() => hasChildren && toggleExpand(id)}
                >
                    <div className="flex items-center justify-between gap-4 h-full">
                        <div className="flex items-center gap-4 flex-1 p-2">
                            <div className={`w-14 h-14 rounded-3xl ${checked ? 'bg-[#c0fd3f]/10 text-[#c0fd3f]' : 'bg-white/5 text-gray-500'} flex items-center justify-center transition-all duration-300 relative overflow-hidden`}>
                                <div className={`absolute inset-0 ${checked ? 'bg-[#c0fd3f]/5' : 'bg-white/5'} opacity-0 group-hover:opacity-100 transition-opacity`}></div>
                                <span className="material-symbols-outlined text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>{icon}</span>
                            </div>
                            <div className="flex flex-col justify-center">
                                <h3 className="text-[16px] font-bold text-white mb-0.5 tracking-tight">{title}</h3>
                                <p className="text-[11px] text-gray-500 font-bold leading-tight opacity-70">{description}</p>
                            </div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                className="sr-only peer"
                                checked={checked}
                                onChange={onChange}
                                onClick={(e) => e.stopPropagation()}
                            />
                            <div className="w-12 h-7 bg-[#27272a] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#c0fd3f] transition-colors duration-300 shadow-inner"></div>
                        </label>
                    </div>
                </div>
                {isExpanded && children && (
                    <div className="animate-in slide-in-from-top-2 duration-300">
                        {children}
                    </div>
                )}
            </div>
        );
    };

    return (
        <div className="bg-[#09090b] text-white min-h-screen antialiased selection:bg-[#c0fd3f]/30 selection:text-[#c0fd3f] overflow-x-hidden pb-32">
            {/* Background Blobs */}
            <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-[#c0fd3f]/5 rounded-full blur-[120px] opacity-40"></div>
                <div className="absolute bottom-[-10%] left-[-20%] w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-[100px] opacity-30"></div>
            </div>

            <div className="max-w-md mx-auto min-h-screen flex flex-col relative z-10">
                <header className="pt-8 px-6 pb-2 sticky top-0 z-40 bg-[#09090b]/80 backdrop-blur-md">
                    <div className="flex items-center justify-between mb-8">
                        <button
                            onClick={onBack}
                            className="w-12 h-12 rounded-2xl bg-[#1c1c1e] border border-white/5 flex items-center justify-center hover:bg-white/10 transition-all active:scale-95 group"
                        >
                            <span className="material-symbols-outlined text-gray-400 group-hover:text-white transition-colors">arrow_back</span>
                        </button>
                        <div className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Configurações</div>
                        <div className="w-12 h-12"></div> {/* Spacer */}
                    </div>
                    <div className="flex flex-col gap-1 mb-6">
                        <h1 className="text-3xl font-black tracking-tighter text-white leading-none">
                            Ajustes & <span className="text-[#c0fd3f]">Permissões</span>
                        </h1>
                        <p className="text-gray-500 text-sm font-bold opacity-80 mt-2">Configure o acesso para leitura de tela.</p>
                    </div>
                </header>

                {/* Warning Card */}
                <div className="px-6 mb-8 mt-2">
                    <div className="relative overflow-hidden rounded-[2rem] bg-[#1c1c1e] border border-red-500/10 p-6 flex items-start gap-5 shadow-2xl">
                        <div className="w-12 h-12 rounded-2xl bg-red-500/10 flex items-center justify-center flex-shrink-0 text-red-500">
                            <span className="material-symbols-outlined text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>warning</span>
                        </div>
                        <div className="relative z-10 flex-1">
                            <h3 className="text-white font-black text-base mb-1 tracking-tight">Ação Necessária</h3>
                            <p className="text-xs text-gray-500 leading-relaxed font-bold opacity-80">Algumas funções essenciais estão desativadas. Ative-as abaixo para o funcionamento ideal.</p>
                        </div>
                    </div>
                </div>

                {/* Permissions List */}
                <div className="flex-1 px-5 space-y-4">
                    <PermissionItem
                        id="accessibility"
                        icon="visibility"
                        title="Acessibilidade"
                        description="Necessário para ler dados da tela."
                        checked={permissions.accessibility}
                        onChange={() => togglePermission('accessibility')}
                        critical
                    />

                    <PermissionItem
                        id="overlay"
                        icon="layers"
                        title="Sobreposição"
                        description="Exibir popup sobre outros apps."
                        checked={permissions.overlay}
                        onChange={() => togglePermission('overlay')}
                        critical
                    >
                        <div className="mx-2 p-6 bg-[#121214] rounded-[2rem] border border-white/5 space-y-6 animate-in slide-in-from-top-4 duration-500 shadow-2xl">
                            {/* Overlay Explanation */}
                            <div className="bg-[#c0fd3f]/5 rounded-xl p-4 border border-[#c0fd3f]/10">
                                <p className="text-[11px] text-[#c0fd3f] leading-relaxed font-medium">
                                    Este botão flutuante ficará visível sobre o app da Uber/99. Ele mostrará os ganhos em tempo real.
                                </p>
                            </div>

                            {/* Size Selection */}
                            <div className="space-y-3">
                                <div className="flex items-center gap-2 ml-1">
                                    <span className="material-symbols-outlined text-[14px] text-gray-500">resize</span>
                                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Tamanho do Botão</label>
                                </div>
                                <div className="grid grid-cols-3 gap-2">
                                    {[
                                        { id: 'small', label: 'Pequeno' },
                                        { id: 'medium', label: 'Médio' },
                                        { id: 'large', label: 'Grande' }
                                    ].map(opt => (
                                        <button
                                            key={opt.id}
                                            onClick={() => setOverlayOptions(prev => ({ ...prev, size: opt.id }))}
                                            className={`py-3.5 rounded-2xl text-[11px] font-black uppercase tracking-wider transition-all border ${overlayOptions.size === opt.id ? 'bg-[#c0fd3f] text-black border-[#c0fd3f] shadow-[0_0_20px_rgba(192,253,63,0.3)]' : 'bg-white/5 text-gray-500 border-white/5 hover:bg-white/10'}`}
                                        >
                                            {opt.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Opacity Selection */}
                            <div className="space-y-3">
                                <div className="flex items-center gap-2 ml-1">
                                    <span className="material-symbols-outlined text-[14px] text-gray-500">opacity</span>
                                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Transparência</label>
                                </div>
                                <div className="grid grid-cols-3 gap-2">
                                    {[
                                        { id: '100', label: 'Sólido' },
                                        { id: 'semi', label: 'Suave' },
                                        { id: 'ghost', label: 'Fantasma' }
                                    ].map(opt => (
                                        <button
                                            key={opt.id}
                                            onClick={() => setOverlayOptions(prev => ({ ...prev, opacity: opt.id }))}
                                            className={`py-3.5 rounded-2xl text-[11px] font-black uppercase tracking-wider transition-all border ${overlayOptions.opacity === opt.id ? 'bg-[#c0fd3f] text-black border-[#c0fd3f] shadow-[0_0_20px_rgba(192,253,63,0.3)]' : 'bg-white/5 text-gray-500 border-white/5 hover:bg-white/10'}`}
                                        >
                                            {opt.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Test Button */}
                            <button
                                onClick={async () => {
                                    if (Capacitor.isNativePlatform()) {
                                        const status = await Permissions.checkPermissions();
                                        if (!status.overlay) {
                                            await openOverlaySettings();
                                            return;
                                        }
                                        await Permissions.startFloatingService();
                                    }
                                    setShowFakeOverlay(true);
                                }}
                                className="w-full bg-[#1c1c1e] hover:bg-white/5 border border-white/5 hover:border-[#c0fd3f]/30 p-4 rounded-[2rem] flex items-center justify-between group transition-all active:scale-[0.98] mt-2 shadow-lg"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-2xl bg-black border border-[#38F704]/20 flex items-center justify-center text-[#38F704] group-hover:scale-110 transition-all">
                                        <div className="w-[80%] h-[80%]">
                                            <KaduLogo />
                                        </div>
                                    </div>
                                    <div className="text-left">
                                        <h3 className="font-black text-sm text-white uppercase tracking-wider group-hover:text-[#c0fd3f] transition-colors">Ativar Botão</h3>
                                        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Este botão ficará ativo. Para desativar basta clicar no X</p>
                                    </div>
                                </div>
                                <span className="material-symbols-outlined text-gray-600 group-hover:text-[#c0fd3f] group-hover:translate-x-1 transition-all">play_arrow</span>
                            </button>
                        </div>
                    </PermissionItem>
                    <PermissionItem
                        id="location"
                        icon="location_on"
                        title="Localização"
                        description="Para mostrar postos de combustível próximos."
                        checked={permissions.location}
                        onChange={() => togglePermission('location')}
                        critical
                    />

                    <PermissionItem
                        id="battery"
                        icon="battery_saver"
                        title="Bateria"
                        description="Funcionamento em segundo plano."
                        checked={permissions.battery}
                        onChange={() => togglePermission('battery')}
                    />

                    <PermissionItem
                        id="notifications"
                        icon="notifications_active"
                        title="Notificações Push"
                        description="Alertas de ganhos e corridas."
                        checked={permissions.notifications}
                        onChange={() => togglePermission('notifications')}
                    />

                    <PermissionItem
                        id="microphone"
                        icon="mic"
                        title="Microfone"
                        description="Gravação de áudio para comandos."
                        checked={permissions.microphone}
                        onChange={() => togglePermission('microphone')}
                    />

                    <PermissionItem
                        id="camera"
                        icon="videocam"
                        title="Câmera"
                        description="Gravação de vídeo para segurança."
                        checked={permissions.camera}
                        onChange={() => togglePermission('camera')}
                    >
                        <div className="mx-2 p-6 bg-[#121214] rounded-[2rem] border border-white/5 space-y-6 animate-in slide-in-from-top-4 duration-500 shadow-2xl">
                            {/* Storage */}
                            <div className="space-y-3">
                                <div className="flex items-center gap-2 ml-1">
                                    <span className="material-symbols-outlined text-[14px] text-gray-500">sd_card</span>
                                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Armazenamento</label>
                                </div>
                                <div className="grid grid-cols-2 gap-2">
                                    {[
                                        { id: 'internal', label: 'Celular', icon: 'smartphone' },
                                        { id: 'sd', label: 'Cartão SD', icon: 'sd_card' }
                                    ].map(opt => (
                                        <button
                                            key={opt.id}
                                            onClick={() => setCameraOptions(prev => ({ ...prev, storage: opt.id }))}
                                            className={`flex items-center justify-center gap-2 py-3.5 rounded-2xl text-[11px] font-black uppercase tracking-wider transition-all border ${cameraOptions.storage === opt.id ? 'bg-[#c0fd3f] text-black border-[#c0fd3f] shadow-[0_0_20px_rgba(192,253,63,0.3)]' : 'bg-white/5 text-gray-500 border-white/5 hover:bg-white/10'}`}
                                        >
                                            <span className="material-symbols-outlined text-[16px]">{opt.icon}</span>
                                            {opt.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Quality */}
                            <div className="space-y-3">
                                <div className="flex items-center gap-2 ml-1">
                                    <span className="material-symbols-outlined text-[14px] text-gray-500">high_quality</span>
                                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Qualidade da Filmagem</label>
                                </div>
                                <div className="grid grid-cols-3 gap-2">
                                    {['720p', '1080p', '4K'].map(opt => (
                                        <button
                                            key={opt}
                                            onClick={() => setCameraOptions(prev => ({ ...prev, quality: opt }))}
                                            className={`py-3.5 rounded-2xl text-[11px] font-black uppercase tracking-wider transition-all border ${cameraOptions.quality === opt ? 'bg-[#c0fd3f] text-black border-[#c0fd3f] shadow-[0_0_20px_rgba(192,253,63,0.3)]' : 'bg-white/5 text-gray-500 border-white/5 hover:bg-white/10'}`}
                                        >
                                            {opt}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Auto Delete */}
                            <div className="space-y-3">
                                <div className="flex items-center gap-2 ml-1">
                                    <span className="material-symbols-outlined text-[14px] text-gray-500">auto_delete</span>
                                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Limpeza Automática</label>
                                </div>
                                <div className="grid grid-cols-4 gap-2">
                                    {[
                                        { id: '24h', label: '24h' },
                                        { id: '7d', label: '7d' },
                                        { id: '30d', label: '30d' },
                                        { id: 'never', label: 'Off' }
                                    ].map(opt => (
                                        <button
                                            key={opt.id}
                                            onClick={() => setCameraOptions(prev => ({ ...prev, autoDelete: opt.id }))}
                                            className={`py-3.5 rounded-2xl text-[10px] font-black uppercase tracking-wider transition-all border ${cameraOptions.autoDelete === opt.id ? 'bg-[#c0fd3f] text-black border-[#c0fd3f] shadow-[0_0_20px_rgba(192,253,63,0.3)]' : 'bg-white/5 text-gray-500 border-white/5 hover:bg-white/10'}`}
                                        >
                                            {opt.label}
                                        </button>
                                    ))}
                                </div>
                                <p className="text-[9px] text-gray-600 font-bold uppercase tracking-widest text-center mt-2">Arquivos serão deletados após este período</p>
                            </div>

                            {/* Lens Selection */}
                            <div className="space-y-3">
                                <div className="flex items-center gap-2 ml-1">
                                    <span className="material-symbols-outlined text-[14px] text-gray-500">flip_camera_ios</span>
                                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Lente da Câmera</label>
                                </div>
                                <div className="grid grid-cols-2 gap-2">
                                    {[
                                        { id: 'rear', label: 'Traseira', icon: 'camera_rear' },
                                        { id: 'front', label: 'Frontal', icon: 'camera_front' }
                                    ].map(opt => (
                                        <button
                                            key={opt.id}
                                            onClick={() => setCameraOptions(prev => ({ ...prev, lens: opt.id }))}
                                            className={`flex items-center justify-center gap-2 py-3.5 rounded-2xl text-[11px] font-black uppercase tracking-wider transition-all border ${cameraOptions.lens === opt.id ? 'bg-[#c0fd3f] text-black border-[#c0fd3f] shadow-[0_0_20px_rgba(192,253,63,0.3)]' : 'bg-white/5 text-gray-500 border-white/5 hover:bg-white/10'}`}
                                        >
                                            <span className="material-symbols-outlined text-[16px]">{opt.icon}</span>
                                            {opt.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Recording Limit */}
                            <div className="space-y-3">
                                <div className="flex items-center gap-2 ml-1">
                                    <span className="material-symbols-outlined text-[14px] text-gray-500">timer</span>
                                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Tempo Limite</label>
                                </div>
                                <div className="grid grid-cols-4 gap-2">
                                    {[
                                        { id: '10m', label: '10m' },
                                        { id: '30m', label: '30m' },
                                        { id: '1h', label: '1h' },
                                        { id: 'unlimited', label: 'INF' }
                                    ].map(opt => (
                                        <button
                                            key={opt.id}
                                            onClick={() => setCameraOptions(prev => ({ ...prev, limit: opt.id }))}
                                            className={`py-3.5 rounded-2xl text-[10px] font-black uppercase tracking-wider transition-all border ${cameraOptions.limit === opt.id ? 'bg-[#c0fd3f] text-black border-[#c0fd3f] shadow-[0_0_20px_rgba(192,253,63,0.3)]' : 'bg-white/5 text-gray-500 border-white/5 hover:bg-white/10'}`}
                                        >
                                            {opt.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Gallery Link */}
                            <button
                                onClick={() => setShowGallery(true)}
                                className="w-full bg-[#1c1c1e] hover:bg-white/5 border border-white/5 hover:border-[#c0fd3f]/30 p-4 rounded-[2rem] flex items-center justify-between group transition-all active:scale-[0.98] mt-2 shadow-lg"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-gray-400 group-hover:text-[#c0fd3f] group-hover:scale-110 transition-all">
                                        <span className="material-symbols-outlined">video_library</span>
                                    </div>
                                    <div className="text-left">
                                        <h3 className="font-black text-sm text-white uppercase tracking-wider group-hover:text-[#c0fd3f] transition-colors">Galeria de Vídeos</h3>
                                        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Ver gravações por dia</p>
                                    </div>
                                </div>
                                <span className="material-symbols-outlined text-gray-600 group-hover:text-[#c0fd3f] group-hover:translate-x-1 transition-all">arrow_forward_ios</span>
                            </button>
                        </div>
                    </PermissionItem>
                </div>

                {/* Footer Info */}
                <div className="px-10 py-10 text-center">
                    <p className="text-[10px] text-gray-600 font-black uppercase tracking-widest leading-relaxed">
                        Essas permissões são exigidas pelo Android para o funcionamento correto da leitura de tela.
                    </p>
                </div>
            </div>

            {/* Fake Overlay Preview for Development */}
            <AnimatePresence>
                {showFakeOverlay && (
                    <motion.div
                        drag
                        dragMomentum={false}
                        initial={{ opacity: 0, scale: 0.5, x: 200, y: 200 }}
                        animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                        exit={{ opacity: 0, scale: 0.5 }}
                        className="fixed z-[9999] pointer-events-auto"
                        style={{
                            right: '32px',
                            bottom: '120px',
                            touchAction: 'none'
                        }}
                    >
                        {/* Satellite Buttons (Menu Hub) */}
                        <AnimatePresence>
                            {overlayMenuOpen && (
                                <div className="absolute bottom-full left-1/2 -translate-x-1/2 pb-4 flex flex-col gap-3 items-center">
                                    {/* 1. Camera (Security/OCR) */}
                                    <motion.button
                                        initial={{ opacity: 0, y: 20, scale: 0 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 20, scale: 0 }}
                                        onClick={() => {
                                            const nextState = !isCameraActive;
                                            setIsCameraActive(nextState);
                                            setPermissions(prev => ({ ...prev, camera: nextState }));
                                        }}
                                        className={`w-12 h-12 rounded-full bg-black border ${isCameraActive ? 'border-[#38F704]' : 'border-[#38F704]/30'} flex items-center justify-center shadow-lg text-white group relative`}
                                        style={{ boxShadow: isCameraActive ? '0 0 15px rgba(56, 247, 4, 0.4)' : '' }}
                                    >
                                        <span className={`material-symbols-outlined ${isCameraActive ? 'text-[#38F704]' : 'text-gray-500'}`}>videocam</span>
                                        <span className="absolute right-full mr-3 px-2 py-1 bg-black/80 rounded text-[9px] font-black uppercase tracking-widest text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">Câmera</span>
                                    </motion.button>

                                    {/* 2. Semáforo (Cálculo) */}
                                    <motion.button
                                        initial={{ opacity: 0, y: 20, scale: 0 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 20, scale: 0 }}
                                        transition={{ delay: 0.05 }}
                                        onClick={() => setIsCalculatorActive(!isCalculatorActive)}
                                        className={`w-12 h-12 rounded-full bg-black border ${isCalculatorActive ? 'border-[#38F704]' : 'border-[#38F704]/30'} flex items-center justify-center shadow-lg text-white group relative`}
                                        style={{ boxShadow: isCalculatorActive ? '0 0 15px rgba(56, 247, 4, 0.4)' : '' }}
                                    >
                                        <span className={`material-symbols-outlined ${isCalculatorActive ? 'text-[#38F704]' : 'text-gray-500'}`}>traffic</span>
                                        <span className="absolute right-full mr-3 px-2 py-1 bg-black/80 rounded text-[9px] font-black uppercase tracking-widest text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">Semáforo</span>
                                    </motion.button>

                                    {/* 3. Corridas (Histórico) */}
                                    <motion.button
                                        initial={{ opacity: 0, y: 20, scale: 0 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 20, scale: 0 }}
                                        transition={{ delay: 0.1 }}
                                        onClick={() => navigate('/history')}
                                        className="w-12 h-12 rounded-full bg-black border border-[#38F704]/30 flex items-center justify-center shadow-lg text-white group relative"
                                    >
                                        <span className="material-symbols-outlined text-gray-500 group-hover:text-[#38F704]">history</span>
                                        <span className="absolute right-full mr-3 px-2 py-1 bg-black/80 rounded text-[9px] font-black uppercase tracking-widest text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">Corridas</span>
                                    </motion.button>

                                    {/* 4. Vídeos (Dashcam) */}
                                    <motion.button
                                        initial={{ opacity: 0, y: 20, scale: 0 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 20, scale: 0 }}
                                        transition={{ delay: 0.15 }}
                                        onClick={() => setShowGallery(true)}
                                        className="w-12 h-12 rounded-full bg-black border border-[#38F704]/30 flex items-center justify-center shadow-lg text-white group relative"
                                    >
                                        <span className="material-symbols-outlined text-gray-500 group-hover:text-[#38F704]">play_circle</span>
                                        <span className="absolute right-full mr-3 px-2 py-1 bg-black/80 rounded text-[9px] font-black uppercase tracking-widest text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">Vídeos</span>
                                    </motion.button>

                                    {/* Close Button X */}
                                    <motion.button
                                        initial={{ opacity: 0, scale: 0 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0 }}
                                        onClick={() => {
                                            setShowFakeOverlay(false);
                                            setOverlayMenuOpen(false);
                                        }}
                                        className="w-6 h-6 rounded-full bg-red-500 text-white flex items-center justify-center shadow-lg z-50 font-bold text-xs mt-2"
                                    >
                                        ✕
                                    </motion.button>
                                </div>
                            )}
                        </AnimatePresence>

                        {/* Main Floating Button (KADU) */}
                        <motion.button
                            whileHover={{ scale: 1.1, shadow: '0 0 25px rgba(56, 247, 4, 0.4)' }}
                            whileTap={{ scale: 0.9 }}
                            className={`rounded-full bg-black border border-[#38F704]/30 flex items-center justify-center shadow-2xl transition-all duration-300 ${overlayMenuOpen ? 'rotate-90' : ''}`}
                            style={{
                                width: overlayOptions.size === 'small' ? '48px' : overlayOptions.size === 'medium' ? '64px' : '80px',
                                height: overlayOptions.size === 'small' ? '48px' : overlayOptions.size === 'medium' ? '64px' : '80px',
                                opacity: overlayOptions.opacity === '100' ? 1 : overlayOptions.opacity === 'ghost' ? 0.5 : 0.8,
                            }}
                            onClick={() => setOverlayMenuOpen(!overlayMenuOpen)}
                        >
                            <div className="w-[80%] h-[80%]">
                                <KaduLogo />
                            </div>
                        </motion.button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};
