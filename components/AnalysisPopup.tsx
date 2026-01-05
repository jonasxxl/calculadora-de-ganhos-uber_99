import React from 'react';
import type { TripAnalysis } from '../types';
import { UberIcon, NinetyNineIcon, InDriveIcon, LocationPinIcon } from './icons';

interface AnalysisPopupProps {
  analysis: TripAnalysis;
  onClose: () => void;
}

const Metric: React.FC<{ label: string; value: string; }> = ({ label, value }) => (
    <div className="flex flex-col items-center gap-1">
        <span className="text-xs text-brand-secondary-text">{label}</span>
        <div className="flex items-center gap-2">
            <div className="w-1 h-6 bg-brand-good rounded-full"></div>
            <span className="text-3xl font-bold text-brand-primary-text font-mono">{value}</span>
        </div>
    </div>
);

// Helper to format time from minutes to XhYm format
const formatDuration = (minutes: number): string => {
    if (isNaN(minutes) || minutes < 0) return '0h00m';
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return `${hours}h${remainingMinutes.toString().padStart(2, '0')}m`;
};

const PlatformLogo: React.FC<{ platform: TripAnalysis['platform'] }> = ({ platform }) => {
    switch (platform) {
        case 'Uber':
            return <UberIcon className="w-5 h-5" />;
        case '99':
            return <NinetyNineIcon className="w-6 h-6" />;
        case 'inDrive':
            return <InDriveIcon className="w-8 h-5" />;
        default:
            return null;
    }
};


export const AnalysisPopup: React.FC<AnalysisPopupProps> = ({ analysis, onClose }) => {
    // Avoid division by zero
    const earningsPerKm = analysis.totalDistance > 0 ? analysis.fare / analysis.totalDistance : 0;
    const earningsPerHour = analysis.tripTime > 0 ? analysis.fare / (analysis.tripTime / 60) : 0;

    const borderColor = analysis.profitZone ? analysis.profitZone.color : '#22C55E'; // brand-good

    return (
        <div 
            className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50 animate-fade-in"
            onClick={onClose}
            aria-modal="true"
            role="dialog"
        >
            <div 
                className="bg-brand-bg border-2 rounded-2xl shadow-2xl p-6 w-full max-w-sm transition-colors duration-500"
                style={{ borderColor: borderColor, boxShadow: `0 0 20px ${borderColor}30`}}
                onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
            >
                <div className="flex items-center justify-center gap-2 mb-4">
                    {analysis.profitZone && (
                        <LocationPinIcon className="w-5 h-5" style={{ color: analysis.profitZone.color }} />
                    )}
                    <h2 id="popup-title" className="text-xl font-bold text-brand-primary-text">
                        {analysis.profitZone ? analysis.profitZone.name : 'Corrida Lucrativa'}
                    </h2>
                </div>
                <div className="flex justify-around items-center">
                    <Metric label="R$/Km" value={earningsPerKm.toFixed(2).replace('.', ',')} />
                    <Metric label="R$/Hora" value={earningsPerHour.toFixed(2).replace('.', ',')} />
                    <Metric label="Nota" value={analysis.passengerRating.toFixed(2).replace('.', ',')} />
                </div>
                <div className="mt-6 flex items-center justify-center gap-3 text-brand-secondary-text text-sm">
                    <PlatformLogo platform={analysis.platform} />
                    <span className="font-mono">{formatDuration(analysis.tripTime)}</span>
                    <span className="text-slate-500">&bull;</span>
                    <span className="font-mono">{analysis.tripDistance.toFixed(2).replace('.', ',')}km</span>
                </div>
            </div>
        </div>
    );
};