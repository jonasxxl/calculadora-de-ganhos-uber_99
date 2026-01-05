
import React, { useState, useEffect } from 'react';
import type { ProfitZone } from '../types';
import { 
    ArrowLeftIcon, PlusIcon, MinusIcon,
    SolidCheckCircleIcon, TrashIcon, PencilIcon, MapIcon, LocationPinIcon
} from './icons';

interface ProfitZonesProps {
  onBack: () => void;
  zones: ProfitZone[];
  onUpdateZones: (zones: ProfitZone[]) => void;
}

const AVAILABLE_COLORS = [
    '#FFA051', '#22C55E', '#3B82F6', '#EF4444', 
    '#A855F7', '#EC4899', '#EAB308', '#6B7280',
];

interface ZoneFormPopupProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (data: { name: string; color: string }) => void;
    initialData?: { name: string; color: string };
}

const ZoneFormPopup: React.FC<ZoneFormPopupProps> = ({ isOpen, onClose, onSave, initialData }) => {
    const [name, setName] = useState('');
    const [color, setColor] = useState(AVAILABLE_COLORS[0]);

    useEffect(() => {
        if (isOpen) {
            setName(initialData?.name || '');
            setColor(initialData?.color || AVAILABLE_COLORS[0]);
        } else {
            // Reset on close/open new
            if (!initialData) {
                setName('');
                setColor(AVAILABLE_COLORS[0]);
            }
        }
    }, [isOpen, initialData]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-[60] flex items-center justify-center p-4 animate-fade-in" onClick={onClose}>
            <div className="bg-brand-card w-full max-w-sm rounded-[32px] p-6 shadow-2xl border border-brand-border relative overflow-hidden" onClick={e => e.stopPropagation()}>
                {/* Background Decor */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-accent/5 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>

                <h2 className="text-xl font-bold text-brand-primary-text mb-6 text-center relative z-10">
                    {initialData ? 'Editar Zona' : 'Nova Zona'}
                </h2>

                <div className="space-y-6 relative z-10">
                    <div>
                        <label className="text-xs font-bold text-brand-secondary-text uppercase tracking-wider mb-2 block">Nome da Área</label>
                        <div className="relative">
                            <input 
                                type="text" 
                                value={name}
                                onChange={e => setName(e.target.value)}
                                placeholder="Ex: Casa, Aeroporto..."
                                className="w-full bg-brand-bg border border-brand-border rounded-2xl pl-12 pr-4 py-4 text-brand-primary-text outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent transition-all placeholder-brand-secondary-text/50 font-semibold"
                                autoFocus
                            />
                            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-secondary-text">
                                <MapIcon className="w-5 h-5" />
                            </div>
                        </div>
                    </div>

                    <div>
                        <label className="text-xs font-bold text-brand-secondary-text uppercase tracking-wider mb-3 block">Cor do Marcador</label>
                        <div className="flex flex-wrap gap-3 justify-center bg-brand-bg/50 p-4 rounded-2xl border border-brand-border">
                            {AVAILABLE_COLORS.map(c => (
                                <button
                                    key={c}
                                    onClick={() => setColor(c)}
                                    className={`w-10 h-10 rounded-full transition-all duration-300 flex items-center justify-center relative group ${color === c ? 'scale-110 shadow-lg' : 'hover:scale-105'}`}
                                    style={{ backgroundColor: c }}
                                >
                                    {color === c && (
                                        <div className="bg-white/20 rounded-full p-1 backdrop-blur-sm animate-fade-in">
                                            <SolidCheckCircleIcon className="w-5 h-5 text-white drop-shadow-md" />
                                        </div>
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="flex gap-3 mt-8 relative z-10">
                    <button 
                        onClick={onClose}
                        className="flex-1 py-3.5 rounded-2xl bg-brand-bg text-brand-secondary-text font-bold hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors border border-brand-border"
                    >
                        Cancelar
                    </button>
                    <button 
                        onClick={() => {
                            if (name.trim()) {
                                onSave({ name, color });
                                onClose();
                            }
                        }}
                        disabled={!name.trim()}
                        className="flex-1 py-3.5 rounded-2xl bg-brand-accent text-brand-text-on-accent font-bold shadow-lg hover:shadow-brand-accent/30 hover:scale-[1.02] transition-all disabled:opacity-50 disabled:hover:scale-100"
                    >
                        Salvar
                    </button>
                </div>
            </div>
        </div>
    );
};

export const ProfitZones: React.FC<ProfitZonesProps> = ({ onBack, zones, onUpdateZones }) => {
    const [mapUrl, setMapUrl] = useState('');
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    
    useEffect(() => {
        const fetchLocationAndSetMap = () => {
             const defaultLocation = "Joinville, SC";
             if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(
                    (position) => {
                         const { latitude, longitude } = position.coords;
                         setMapUrl(`https://maps.google.com/maps?q=${latitude},${longitude}&t=m&z=14&ie=UTF8&iwloc=&output=embed`);
                    },
                    () => {
                        setMapUrl(`https://maps.google.com/maps?q=${encodeURIComponent(defaultLocation)}&t=m&z=14&ie=UTF8&iwloc=&output=embed`);
                    }
                );
            } else {
                setMapUrl(`https://maps.google.com/maps?q=${encodeURIComponent(defaultLocation)}&t=m&z=14&ie=UTF8&iwloc=&output=embed`);
            }
        };
        fetchLocationAndSetMap();
    }, []);

    const handleSaveZone = (data: { name: string; color: string }) => {
        const newZone: ProfitZone = { id: Date.now().toString(), name: data.name, color: data.color };
        onUpdateZones([...zones, newZone]);
    };
    
    const handleDeleteZone = (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        onUpdateZones(zones.filter(z => z.id !== id));
    };

    return (
        <div className="bg-brand-bg min-h-screen font-sans text-brand-primary-text animate-fade-in pb-20">
            
            {/* Header Sticky */}
            <div className="sticky top-0 z-30 bg-brand-bg/95 backdrop-blur-sm px-6 pt-6 pb-2 border-b border-brand-border/50">
                <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-3">
                        <button onClick={onBack} className="p-3 bg-brand-card rounded-full shadow-sm hover:bg-brand-bg transition-colors text-brand-primary-text border border-brand-border group">
                            <ArrowLeftIcon className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                        </button>
                        <div>
                            <h1 className="text-2xl font-bold tracking-tight text-brand-primary-text flex items-center gap-2">
                                Location Live
                                <span className="flex h-2.5 w-2.5 relative">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
                                </span>
                            </h1>
                            <p className="text-xs text-brand-secondary-text">Defina suas áreas para alertas</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="px-6 space-y-8 mt-4">
                {/* Map Card - Dark/Tactical Style */}
                <div className="relative w-full h-[380px] rounded-[40px] overflow-hidden shadow-[0_20px_50px_-12px_rgba(0,0,0,0.3)] isolate bg-[#111] z-0 border-[3px] border-brand-card ring-1 ring-brand-border/20 group">
                    
                    {/* Map Iframe with CSS Filter for Dark Mode Effect */}
                    <div className="absolute inset-0 z-0 transition-transform duration-700 group-hover:scale-105">
                        {mapUrl && (
                             <iframe
                                src={mapUrl}
                                width="100%"
                                height="100%"
                                style={{ 
                                    border: 0, 
                                    // Invert colors to create a Dark Map, Adjust Hue to correct colors (mostly), Reduce Saturation for "Pro" look
                                    filter: 'invert(90%) hue-rotate(180deg) contrast(1.1) grayscale(0.2) brightness(0.9)' 
                                }}
                                allowFullScreen={false}
                                loading="lazy"
                                title="Mapa"
                            ></iframe>
                        )}
                    </div>

                    {/* Vignette Overlay for Depth */}
                    <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_60px_rgba(0,0,0,0.6)] z-10"></div>

                    {/* Radar Scanner Animation */}
                    <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden opacity-30">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-transparent via-brand-accent/10 to-transparent rounded-full animate-spin [animation-duration:4s]"></div>
                    </div>

                    {/* Center Pulse (User Location) */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                        <div className="w-4 h-4 bg-brand-accent rounded-full shadow-[0_0_20px_rgba(255,176,32,0.8)] relative">
                            <div className="absolute inset-0 bg-brand-accent rounded-full animate-ping opacity-75"></div>
                        </div>
                    </div>

                    {/* Floating Controls */}
                    <div className="absolute bottom-6 right-6 flex flex-col gap-3 z-30">
                        <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl p-1.5 shadow-lg flex flex-col gap-1">
                            <button className="p-2.5 text-white hover:bg-white/10 rounded-xl transition-colors">
                                <PlusIcon className="w-5 h-5" />
                            </button>
                            <div className="h-px bg-white/10 mx-2"></div>
                            <button className="p-2.5 text-white hover:bg-white/10 rounded-xl transition-colors">
                                <MinusIcon className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                    
                    {/* Status Badge */}
                    <div className="absolute top-6 left-6 z-30">
                        <div className="bg-black/60 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full flex items-center gap-2 shadow-lg">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                            <span className="text-[10px] font-black text-white uppercase tracking-widest">GPS Ativo</span>
                        </div>
                    </div>
                </div>

                {/* Zones List Section */}
                <div>
                    <div className="flex justify-between items-end mb-5 px-2">
                        <h2 className="text-xl font-bold text-brand-primary-text">Áreas Marcadas</h2>
                        <button 
                            onClick={() => setIsPopupOpen(true)}
                            className="text-sm font-bold text-brand-text-on-accent bg-brand-accent px-5 py-2.5 rounded-full shadow-lg hover:bg-brand-accent-hover hover:scale-105 transition-all flex items-center gap-2 group"
                        >
                            <PlusIcon className="w-4 h-4 group-hover:rotate-90 transition-transform" />
                            Adicionar
                        </button>
                    </div>
                    
                    <div className="space-y-3">
                        {zones.length === 0 ? (
                            <div className="text-center py-10 px-6 text-brand-secondary-text bg-brand-card rounded-[32px] border-2 border-brand-border border-dashed flex flex-col items-center">
                                <div className="w-16 h-16 bg-brand-bg rounded-full flex items-center justify-center mb-3">
                                    <MapIcon className="w-8 h-8 opacity-50" />
                                </div>
                                <p className="text-sm font-medium">Nenhuma zona configurada.</p>
                                <p className="text-xs mt-1 opacity-70">Adicione locais como "Casa" ou "Trabalho" para receber alertas de lucro.</p>
                            </div>
                        ) : (
                            zones.map(zone => (
                                <div 
                                    key={zone.id} 
                                    className="bg-brand-card p-4 rounded-[24px] shadow-sm hover:shadow-md flex items-center justify-between group transition-all border border-brand-border cursor-default"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-inner transition-transform group-hover:scale-110" style={{ backgroundColor: zone.color + '15' }}>
                                            <LocationPinIcon className="w-6 h-6" style={{ color: zone.color }} />
                                        </div>
                                        <div>
                                            <span className="font-bold text-brand-primary-text block text-base">{zone.name}</span>
                                            <div className="flex items-center gap-1.5 mt-1">
                                                <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                                                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-secondary-text">
                                                    Monitorando
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                                        <button 
                                            onClick={(e) => handleDeleteZone(zone.id, e)}
                                            className="p-3 text-brand-secondary-text hover:text-red-500 bg-brand-bg hover:bg-red-500/10 rounded-xl transition-all"
                                            aria-label="Excluir zona"
                                        >
                                            <TrashIcon className="w-5 h-5" />
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>

            <ZoneFormPopup 
                isOpen={isPopupOpen}
                onClose={() => setIsPopupOpen(false)}
                onSave={handleSaveZone}
            />
        </div>
    );
};
