
import React from 'react';
import type { SavedTrip } from '../types';
import { ArrowLeftIcon, UberIcon, NinetyNineIcon, InDriveIcon, SearchIcon, ClockIcon, RouteIcon } from './icons';

interface TripHistoryProps {
  onBack: () => void;
  history: SavedTrip[];
  onClearHistory?: () => void;
}

interface PlatformLogoProps {
    platform: SavedTrip['platform'];
    color?: string;
}

const PlatformLogo: React.FC<PlatformLogoProps> = ({ platform, color }) => {
    let bgColorClass = 'bg-gray-800';
    let textColorClass = 'text-white';
    let borderClass = 'border-transparent';
    
    if (color) {
        bgColorClass = color;
    } else {
        switch (platform) {
            case 'Uber': 
                bgColorClass = 'bg-black';
                break;
            case '99': 
                bgColorClass = 'bg-[#F97316]'; // Orange
                break;
            case 'inDrive':
                bgColorClass = 'bg-white';
                borderClass = 'border-gray-100';
                break;
            default: 
                bgColorClass = 'bg-gray-800';
        }
    }

    return (
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-md ${bgColorClass} border ${borderClass}`}>
            {platform === 'Uber' && <span className="text-[8px] font-bold text-white tracking-wider">UBER</span>}
            {platform === '99' && <NinetyNineIcon className="w-5 h-5 text-white" />}
            {platform === 'inDrive' && <InDriveIcon className="w-6 h-4" />}
            {!['Uber', '99', 'inDrive'].includes(platform) && <span className="text-[8px] font-bold text-white">APP</span>}
        </div>
    );
};

const getVerdictStyle = (verdict: string) => {
    switch(verdict) {
        case 'Boa': return { 
            bg: 'bg-green-100', 
            text: 'text-green-600', 
            label: 'BOA',
            cardBg: 'bg-green-50',
            cardBorder: 'border-green-200',
            borderColor: 'border-green-500',
            leftBorder: 'border-l-green-500',
        };
        case 'Média': return { 
            bg: 'bg-yellow-100', 
            text: 'text-yellow-600', 
            label: 'MÉDIA',
            cardBg: 'bg-yellow-50',
            cardBorder: 'border-yellow-200',
            borderColor: 'border-yellow-500',
            leftBorder: 'border-l-yellow-500',
        };
        default: return { 
            bg: 'bg-red-100', 
            text: 'text-red-600', 
            label: 'RUIM',
            cardBg: 'bg-red-50',
            cardBorder: 'border-red-200',
            borderColor: 'border-red-500',
            leftBorder: 'border-l-red-500',
        };
    }
};

const HistoryCard: React.FC<{ trip: SavedTrip }> = ({ trip }) => {
    const date = new Date(trip.timestamp);
    const formattedDate = date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' });
    const formattedTime = date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

    const verdictStyle = getVerdictStyle(trip.verdict);
    const origin = trip.origin || 'Origem não detectada';
    const destination = trip.destination || 'Destino não detectado';

    // Calculations
    const earningsPerKm = trip.totalDistance > 0 ? trip.fare / trip.totalDistance : 0;
    const earningsPerHour = trip.tripTime > 0 ? (trip.fare / trip.tripTime) * 60 : 0;

    const handleOpenMap = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (trip.origin && trip.destination) {
            const url = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(trip.origin)}&destination=${encodeURIComponent(trip.destination)}&travelmode=driving`;
            window.open(url, '_blank');
        }
    };

    return (
        <div className={`p-5 rounded-[24px] shadow-card border border-l-[6px] transition-all hover:scale-[1.01] ${verdictStyle.cardBg} ${verdictStyle.cardBorder} ${verdictStyle.leftBorder}`}>
            <div className="flex justify-between items-start mb-4">
                <div className="flex gap-3">
                    <PlatformLogo platform={trip.platform} />
                    <div>
                        <div className="flex items-center gap-2">
                            <span className="font-bold text-brand-primary-text">{trip.platform}</span>
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${verdictStyle.bg} ${verdictStyle.text}`}>
                                {verdictStyle.label}
                            </span>
                        </div>
                        <p className="text-xs text-brand-secondary-text">{formattedDate} às {formattedTime}</p>
                    </div>
                </div>
                <div className="text-right">
                    <p className="text-xs text-brand-secondary-text mb-0.5">Lucro Líquido</p>
                    <p className={`text-lg font-bold ${verdictStyle.text}`}>
                        {trip.netProfit.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                    </p>
                </div>
            </div>

            {/* Address Route Section */}
            <div className="mb-4 relative pl-3">
                {/* Thick vertical line */}
                <div className="absolute left-[5px] top-2 bottom-6 w-1 bg-gray-300 rounded-full"></div>
                
                <div className="flex items-start gap-3 mb-3 relative">
                    <div className="w-3.5 h-3.5 rounded-full bg-brand-good border-[2.5px] border-white shadow-sm shrink-0 z-10 -ml-1.5 mt-1 ring-1 ring-gray-200"></div>
                    <p className="text-xs font-medium text-brand-primary-text line-clamp-1" title={origin}>{origin}</p>
                </div>
                
                <div className="flex items-start gap-3 relative">
                    <div className="w-3.5 h-3.5 rounded-sm bg-brand-accent border-[2.5px] border-white shadow-sm shrink-0 z-10 -ml-1.5 mt-1 ring-1 ring-gray-200"></div>
                    <p className="text-xs font-medium text-brand-primary-text line-clamp-1" title={destination}>{destination}</p>
                </div>

                <div className="mt-5 pl-1 flex items-end justify-between">
                    <div>
                        <p className="text-[10px] text-brand-secondary-text font-bold uppercase tracking-wider mb-0.5">Valor da Corrida</p>
                        <p className="text-lg font-bold text-brand-primary-text">
                            {trip.fare.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                        </p>
                    </div>

                    {(trip.origin && trip.destination) && (
                        <button 
                            onClick={handleOpenMap}
                            className={`flex items-center gap-2 text-[10px] font-bold px-4 py-2.5 rounded-full shadow-md mb-1 transition-colors bg-brand-accent text-white hover:bg-black`}
                        >
                            <RouteIcon className="w-3 h-3" />
                            Ver rota no mapa
                        </button>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-3 gap-2 bg-white/60 p-3 rounded-xl border border-white/50">
                <div className="flex flex-col items-center">
                    <span className="text-[10px] text-brand-secondary-text uppercase font-bold">R$/KM</span>
                    <span className={`font-bold ${verdictStyle.text}`}>{earningsPerKm.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
                </div>
                <div className="flex flex-col items-center border-l border-r border-gray-200/50">
                    <span className="text-[10px] text-brand-secondary-text uppercase font-bold">R$/HORA</span>
                    <span className={`font-bold ${verdictStyle.text}`}>{earningsPerHour.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
                </div>
                <div className="flex flex-col items-center">
                    <span className="text-[10px] text-brand-secondary-text uppercase font-bold">NOTA</span>
                    <span className={`font-bold ${verdictStyle.text}`}>{trip.passengerRating.toFixed(2)}</span>
                </div>
            </div>
        </div>
    );
};

export const TripHistory: React.FC<TripHistoryProps> = ({ onBack, history, onClearHistory }) => {
    return (
        <div className="bg-brand-bg min-h-screen text-brand-primary-text animate-fade-in font-sans">
            <div className="sticky top-0 z-30 bg-brand-bg/95 backdrop-blur-sm px-6 pt-6 pb-4 border-b border-gray-100/50">
                <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center gap-3">
                        <button onClick={onBack} className="p-3 bg-white rounded-full shadow-sm hover:bg-gray-50 transition-colors text-brand-primary-text">
                            <ArrowLeftIcon className="w-5 h-5" />
                        </button>
                        <h1 className="text-2xl font-bold tracking-tight">Histórico</h1>
                    </div>
                    <button className="p-3 bg-white rounded-full shadow-sm hover:bg-gray-50 transition-colors text-brand-secondary-text">
                        <SearchIcon className="w-5 h-5" />
                    </button>
                </div>
            </div>

            <div className="px-6 pb-24 pt-4 space-y-4">
                {history.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-[60vh] text-center opacity-60">
                        <ClockIcon className="w-16 h-16 text-gray-300 mb-4" />
                        <h3 className="text-lg font-bold text-brand-primary-text">Nenhuma corrida ainda</h3>
                        <p className="text-sm text-brand-secondary-text max-w-xs">
                            As corridas analisadas aparecerão automaticamente aqui.
                        </p>
                    </div>
                ) : (
                    <>
                        <div className="flex justify-between items-center px-2">
                            <span className="text-sm font-bold text-brand-secondary-text">{history.length} corridas analisadas</span>
                            {onClearHistory && (
                                <button onClick={onClearHistory} className="text-xs text-red-400 hover:text-red-500 font-bold">
                                    Limpar tudo
                                </button>
                            )}
                        </div>
                        {history.map((trip) => (
                            <HistoryCard key={trip.id} trip={trip} />
                        ))}
                    </>
                )}
            </div>
        </div>
    );
};
